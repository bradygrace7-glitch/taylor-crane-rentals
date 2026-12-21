import { updateCallLog } from "@/lib/calls";
import { sendMissedCallAlertOnce } from "@/lib/missed-call";
import { emailAlertsConfigured, sendCallAlert } from "@/lib/notify";
import {
  callbackUrl,
  callerAvailableForVoicemail,
  forbiddenTwilioResponse,
  isMissedDialStatus,
  param,
  parseDuration,
  readTwilioParams,
  twilioRequestAllowed,
  twimlResponse,
  voicemailTwiml,
} from "@/lib/twilio";

export async function POST(request: Request) {
  const params = await readTwilioParams(request);
  if (!twilioRequestAllowed(request, params)) return forbiddenTwilioResponse();

  const callSid = param(params, "CallSid");
  const dialStatus = param(params, "DialCallStatus");
  const callStatus = param(params, "CallStatus");
  const status = dialStatus || callStatus || "unknown";
  const durationSeconds = parseDuration(params);
  const fromNumber = param(params, "From");
  const toNumber = param(params, "To");
  const recordingUrl = param(params, "RecordingUrl");
  const recordingSid = param(params, "RecordingSid");
  const forwardedTo = process.env.LEAD_FORWARD_PHONE?.trim() ?? "";
  const parentCallSid = param(params, "ParentCallSid");
  const missed = isMissedDialStatus(dialStatus);

  const stored = await updateCallLog({
    callSid,
    parentCallSid,
    fromNumber,
    toNumber,
    status,
    durationSeconds,
    recordingUrl,
    recordingSid,
  });

  if (missed) {
    let emailed = false;
    // A hung-up caller never reaches <Record>, so alert here. A live caller
    // gets one alert from the voicemail recording callback instead.
    if (!callerAvailableForVoicemail(params)) {
      emailed = await sendMissedCallAlertOnce(
        {
          fromNumber,
          toNumber,
          forwardedTo,
          status: dialStatus,
          durationSeconds,
          recordingUrl: "",
          callSid,
        },
        { allowWithoutDatabase: true, parentCallSid },
      );
    }

    console.info("twilio status callback", {
      callSid,
      status,
      callStatus,
      durationSeconds,
      stored,
      emailed,
      voicemail: true,
    });

    return twimlResponse(
      voicemailTwiml(
        callbackUrl(request, "/api/twilio/voicemail"),
        callbackUrl(request, "/api/twilio/recording?voicemail=1"),
      ),
    );
  }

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
