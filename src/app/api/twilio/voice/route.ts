import { databaseConfigured, logInboundCall } from "@/lib/calls";
import {
  callbackUrl,
  DIAL_TIMEOUT_SECONDS,
  escapeXml,
  forbiddenTwilioResponse,
  isE164,
  param,
  readTwilioParams,
  twilioRequestAllowed,
  twimlResponse,
} from "@/lib/twilio";

const UNAVAILABLE =
  "Our dispatch line is temporarily unavailable. Please submit a quote request at taylorcranerentals.com.";

export async function POST(request: Request) {
  const params = await readTwilioParams(request);
  if (!twilioRequestAllowed(request, params)) return forbiddenTwilioResponse();

  const callSid = param(params, "CallSid");
  const fromNumber = param(params, "From");
  const toNumber = param(params, "To");
  const callStatus = param(params, "CallStatus") || "ringing";
  const forwardPhone = process.env.LEAD_FORWARD_PHONE?.trim() ?? "";
  const canForward = isE164(forwardPhone);

  if (forwardPhone && !canForward) {
    console.error("LEAD_FORWARD_PHONE must be an E.164 number such as +14695712135");
  }

  if (databaseConfigured()) {
    await logInboundCall({
      callSid,
      fromNumber,
      toNumber,
      forwardedTo: canForward ? forwardPhone : "",
      status: callStatus,
    });
  }

  if (!canForward) {
    return twimlResponse(`<Say voice="alice">${escapeXml(UNAVAILABLE)}</Say>`);
  }

  const recordingCallback = escapeXml(callbackUrl(request, "/api/twilio/recording"));
  const statusCallback = escapeXml(callbackUrl(request, "/api/twilio/status"));
  const whisperUrl = escapeXml(callbackUrl(request, "/api/twilio/whisper"));
  const dialTo = escapeXml(forwardPhone);

  return twimlResponse(
    `<Dial record="record-from-answer-dual" recordingStatusCallback="${recordingCallback}" action="${statusCallback}" timeout="${DIAL_TIMEOUT_SECONDS}"><Number url="${whisperUrl}">${dialTo}</Number></Dial>`,
  );
}
