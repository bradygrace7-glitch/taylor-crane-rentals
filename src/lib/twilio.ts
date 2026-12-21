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
