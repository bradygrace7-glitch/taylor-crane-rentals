import { updateCallLog } from "@/lib/calls";
import { sendMissedCallAlertOnce } from "@/lib/missed-call";
import {
  forbiddenTwilioResponse,
  param,
  parseDuration,
  readTwilioParams,
  twilioRequestAllowed,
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
  const voicemail = new URL(request.url).searchParams.get("voicemail") === "1";
  const recordingStatus = param(params, "RecordingStatus").toLowerCase();
  const audibleSeconds = durationSeconds != null && durationSeconds > 0 ? durationSeconds : null;

  const stored = await updateCallLog({
    callSid,
    parentCallSid,
    fromNumber,
    toNumber,
    status: voicemail ? (recordingUrl ? "voicemail" : "") : param(params, "CallStatus"),
    durationSeconds: voicemail ? audibleSeconds : durationSeconds,
    recordingUrl,
    recordingSid,
  });

  let emailed = false;
  const recordingReady = recordingStatus === "" || recordingStatus === "completed";
  if (voicemail && recordingUrl && recordingReady) {
    emailed = await sendMissedCallAlertOnce(
      {
        fromNumber,
        toNumber,
        forwardedTo: process.env.LEAD_FORWARD_PHONE?.trim() ?? "",
        status: "voicemail",
        durationSeconds: audibleSeconds,
        recordingUrl,
        callSid,
      },
      { allowWithoutDatabase: false, parentCallSid },
    );
  }

  console.info("twilio recording callback", {
    callSid,
    recordingSid,
    voicemail,
    stored,
    emailed,
  });

  return new Response(null, { status: 204 });
}
