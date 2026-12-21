import {
  forbiddenTwilioResponse,
  readTwilioParams,
  twilioRequestAllowed,
  twimlResponse,
} from "@/lib/twilio";

export async function POST(request: Request) {
  const params = await readTwilioParams(request);
  if (!twilioRequestAllowed(request, params)) return forbiddenTwilioResponse();
  return twimlResponse(`<Say voice="alice">Lead from Taylor Crane Rentals.</Say>`);
}
