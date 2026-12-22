import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE_URL } from "@/lib/site";

export type TwilioParams = Record<string, string>;

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function twimlResponse(body: string, status = 200): Response {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<Response>${body}</Response>`;
  return new Response(xml, {
    status,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export function publicOrigin(request: Request): string {
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (forwardedHost) {
    return `${forwardedProto || "https"}://${forwardedHost}`;
  }
  try {
    const origin = new URL(request.url).origin;
    if (origin && origin !== "null") return origin;
  } catch {
    // Fall through to the production site URL.
  }
  return SITE_URL;
}

export function callbackUrl(request: Request, path: string): string {
  return `${publicOrigin(request)}${path}`;
}

export async function readTwilioParams(request: Request): Promise<TwilioParams> {
  const params: TwilioParams = {};
  try {
    const form = await request.formData();
    for (const [key, value] of form.entries()) {
      if (typeof value === "string") params[key] = value;
    }
  } catch (error) {
    console.error("Twilio form parse failed", error);
  }
  return params;
}

export function param(params: TwilioParams, key: string): string {
  return (params[key] ?? "").trim();
}

export function parseDuration(params: TwilioParams): number | null {
  const raw = param(params, "DialCallDuration") || param(params, "CallDuration") || param(params, "RecordingDuration");
  if (!raw) return null;
  const value = Number.parseInt(raw, 10);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

export function isE164(phone: string): boolean {
  return /^\+[1-9]\d{7,14}$/.test(phone);
}

/** Ring long enough for a person, and hang up before a cell carrier voicemail (~25–30s). Twilio adds about 5s to this value. */
export const DIAL_TIMEOUT_SECONDS = 18;

const MISSED_DIAL_STATUSES = new Set(["no-answer", "busy", "failed", "canceled"]);

export function isMissedDialStatus(status: string): boolean {
  return MISSED_DIAL_STATUSES.has(status.trim().toLowerCase());
}

export const VOICEMAIL_GREETING =
  "Thanks for calling Taylor Crane Rentals. Our dispatch team is out on a job site right now. Please leave your name, callback number, and a quick note on your lift after the beep, or request a quote anytime at taylorcranerentals.com, and we'll get right back to you.";

export const VOICEMAIL_THANKS = "Thanks. We'll call you right back.";

export const VOICEMAIL_MAX_LENGTH_SECONDS = 120;

/**
 * The parent call is still in Twilio's control when Dial's action URL is fetched
 * after a timeout. A hung-up caller is reported as completed or canceled, and
 * will not hear a new prompt.
 */
export function callerAvailableForVoicemail(params: TwilioParams): boolean {
  const callStatus = param(params, "CallStatus").toLowerCase();
  return (
    callStatus === "" ||
    callStatus === "queued" ||
    callStatus === "ringing" ||
    callStatus === "in-progress"
  );
}

export function voicemailTwiml(actionUrl: string, recordingStatusCallback: string): string {
  const prompt = escapeXml(VOICEMAIL_GREETING);
  const action = escapeXml(actionUrl);
  const recordingCallback = escapeXml(recordingStatusCallback);
  return `<Say voice="alice">${prompt}</Say><Record action="${action}" method="POST" maxLength="${VOICEMAIL_MAX_LENGTH_SECONDS}" playBeep="true" timeout="5" finishOnKey="#" trim="trim-silence" recordingStatusCallback="${recordingCallback}" recordingStatusCallbackMethod="POST" recordingStatusCallbackEvent="completed"/>`;
}

function signedUrl(request: Request): string {
  const origin = publicOrigin(request);
  try {
    const url = new URL(request.url);
    return `${origin}${url.pathname}${url.search}`;
  } catch {
    return `${origin}${new URL(request.url, SITE_URL).pathname}`;
  }
}

function expectedSignature(authToken: string, url: string, params: TwilioParams): string {
  const data =
    url +
    Object.keys(params)
      .sort()
      .map((key) => `${key}${params[key]}`)
      .join("");
  return createHmac("sha1", authToken).update(data, "utf8").digest("base64");
}

function signaturesMatch(expected: string, actual: string): boolean {
  const left = Buffer.from(expected);
  const right = Buffer.from(actual);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function twilioRequestAllowed(request: Request, params: TwilioParams): boolean {
  const authToken = process.env.TWILIO_AUTH_TOKEN?.trim() ?? "";
  if (!authToken) return true;
  const signature = request.headers.get("x-twilio-signature")?.trim() ?? "";
  if (!signature) {
    console.error("Twilio signature missing");
    return false;
  }
  const valid = signaturesMatch(expectedSignature(authToken, signedUrl(request), params), signature);
  if (!valid) console.error("Twilio signature invalid", { url: signedUrl(request) });
  return valid;
}

export function forbiddenTwilioResponse(): Response {
  return new Response("Forbidden", { status: 403 });
}
