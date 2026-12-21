import { updateCallLog } from "@/lib/calls";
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

  const stored = await updateCallLog({
    callSid: param(params, "CallSid"),
    parentCallSid: param(params, "ParentCallSid"),
    fromNumber: param(params, "From"),
    toNumber: param(params, "To"),
    status: param(params, "CallStatus"),
    durationSeconds: parseDuration(params),
    recordingUrl: param(params, "RecordingUrl"),
    recordingSid: param(params, "RecordingSid"),
  });

  console.info("twilio recording callback", {
    callSid: param(params, "CallSid"),
    recordingSid: param(params, "RecordingSid"),
    stored,
  });

  return new Response(null, { status: 204 });
}
