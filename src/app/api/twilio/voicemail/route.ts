import { databaseConfigured, updateCallLog } from "@/lib/calls";
import { sendMissedCallAlertOnce } from "@/lib/missed-call";
import {
  escapeXml,
  forbiddenTwilioResponse,
  param,
  parseDuration,
  readTwilioParams,
  twilioRequestAllowed,
  twimlResponse,
  VOICEMAIL_THANKS,
} from "@/lib/twilio";

export async function POST(request: Request) {
  const params = await readTwilioParams(request);
  if (!twilioRequestAllowed(request, params)) return forbiddenTwilioResponse();

  const callSid = param(params, "CallSid");
  const parentCallSid = param(params, "ParentCallSid");
  const fromNumber = param(params, "From");
  const toNumber = param(params, "To");
  const recordingUrl = param(params, "RecordingUrl");
  const recordingSid = param(params, "RecordingSid");
  const durationSeconds = parseDuration(params);
  const audibleSeconds = durationSeconds != null && durationSeconds > 0 ? durationSeconds : null;
  const messageLeft = recordingUrl !== "" || audibleSeconds != null;
  const forwardedTo = process.env.LEAD_FORWARD_PHONE?.trim() ?? "";

  const stored = await updateCallLog({
    callSid,
    parentCallSid,
    fromNumber,
    toNumber,
    status: messageLeft ? "voicemail" : "",
    durationSeconds: audibleSeconds,
    recordingUrl,
    recordingSid,
  });

  // When Postgres is up and a message exists without a URL yet, the recording
  // callback sends the single alert once Twilio has the file. Otherwise send now.
  const waitForRecording = messageLeft && recordingUrl === "" && databaseConfigured();
  let emailed = false;
  if (!waitForRecording) {
    emailed = await sendMissedCallAlertOnce(
      {
        fromNumber,
        toNumber,
        forwardedTo,
        status: messageLeft ? "voicemail" : param(params, "DialCallStatus") || "no-answer",
        durationSeconds: audibleSeconds,
        recordingUrl,
        callSid,
      },
      { allowWithoutDatabase: true, parentCallSid },
    );
  }

  console.info("twilio voicemail callback", {
    callSid,
    messageLeft,
    stored,
    emailed,
  });

  return twimlResponse(`<Say voice="alice">${escapeXml(VOICEMAIL_THANKS)}</Say>`);
}
