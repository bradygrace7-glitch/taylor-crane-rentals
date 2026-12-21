import { updateCallLog } from "@/lib/calls";
import { emailAlertsConfigured, sendCallAlert } from "@/lib/notify";
import {
  forbiddenTwilioResponse,
  param,
  parseDuration,
  readTwilioParams,
  twilioRequestAllowed,
  twimlResponse,
} from "@/lib/twilio";

export async function POST(request: Request) {
  const params = await readTwilioParams(request);
  if (!twilioRequestAllowed(request, params)) return forbiddenTwilioResponse();

  const callSid = param(params, "CallSid");
  const status = param(params, "DialCallStatus") || param(params, "CallStatus") || "unknown";
  const durationSeconds = parseDuration(params);
  const fromNumber = param(params, "From");
  const toNumber = param(params, "To");
  const recordingUrl = param(params, "RecordingUrl");
  const recordingSid = param(params, "RecordingSid");
  const forwardedTo = process.env.LEAD_FORWARD_PHONE?.trim() ?? "";

  const stored = await updateCallLog({
    callSid,
    parentCallSid: param(params, "ParentCallSid"),
    fromNumber,
    toNumber,
    status,
    durationSeconds,
    recordingUrl,
    recordingSid,
  });

  let emailed = false;
  if (emailAlertsConfigured()) {
    emailed = await sendCallAlert({
      fromNumber,
      toNumber,
      forwardedTo,
      status,
      durationSeconds,
      recordingUrl,
      callSid,
    });
  }

  console.info("twilio status callback", {
    callSid,
    status,
    durationSeconds,
    stored,
    emailed,
  });

  return twimlResponse("");
}
