import { claimCallAlert, releaseCallAlert } from "@/lib/calls";
import { emailAlertsConfigured, sendCallAlert, type CallNotice } from "@/lib/notify";

export async function sendMissedCallAlertOnce(
  call: CallNotice,
  options: { allowWithoutDatabase: boolean; parentCallSid?: string },
): Promise<boolean> {
  if (!emailAlertsConfigured()) return false;

  const claim = await claimCallAlert(call.callSid, options.parentCallSid ?? "");
  if (claim === "duplicate") return false;
  if (claim === "unavailable" && !options.allowWithoutDatabase) return false;

  const emailed = await sendCallAlert({ ...call, voicemail: true });
  if (!emailed && claim === "claimed") {
    await releaseCallAlert(call.callSid, options.parentCallSid ?? "");
  }
  return emailed;
}
