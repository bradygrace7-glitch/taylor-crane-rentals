const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "Taylor Crane Rentals <onboarding@resend.dev>";

export type LeadNotice = {
  name: string;
  company: string;
  phone: string;
  email: string;
  jobCity: string;
  service: string;
  tonnage: string;
  liftDate: string;
  details: string;
  sourcePage: string;
  howFound: string;
  aiQuery: string;
};

export type CallNotice = {
  fromNumber: string;
  toNumber: string;
  forwardedTo: string;
  status: string;
  durationSeconds: number | null;
  recordingUrl: string;
  callSid: string;
  /** Missed-call fallback voicemail, as opposed to a bridged call summary. */
  voicemail?: boolean;
};

function notifyRecipients(): string[] {
  return (process.env.LEAD_NOTIFY_EMAILS ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter((value) => value.includes("@") && value.length <= 120);
}

export function emailAlertsConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim()) && notifyRecipients().length > 0;
}

function fromAddress(): string {
  return process.env.LEAD_FROM_EMAIL?.trim() || DEFAULT_FROM;
}

export function chicagoTimestamp(date = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  }).format(date);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function display(value: string): string {
  return value.trim() || "—";
}

function telHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : "";
}

function sourceUrl(sourcePage: string): string {
  const value = sourcePage.trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith("/")) return `https://taylorcranerentals.com${value}`;
  return value;
}

async function sendResendEmail(payload: {
  subject: string;
  html: string;
  text: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const to = notifyRecipients();
  if (!apiKey || to.length === 0) return false;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress(),
        to,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
      }),
      signal: controller.signal,
    });
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.error("Resend email failed", {
        status: response.status,
        body: body.slice(0, 500),
        subject: payload.subject,
      });
      return false;
    }
    return true;
  } catch (error) {
    console.error("Resend email request failed", error);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function leadRows(lead: LeadNotice, timestamp: string): Array<[string, string, string?]> {
  const phoneHref = telHref(lead.phone);
  const page = sourceUrl(lead.sourcePage);
  return [
    ["Name", lead.name],
    ["Phone", lead.phone, phoneHref],
    ["Email", lead.email, lead.email ? `mailto:${lead.email}` : undefined],
    ["Company", lead.company],
    ["Job city", lead.jobCity],
    ["Service", lead.service],
    ["Crane class", lead.tonnage],
    ["Preferred date", lead.liftDate],
    ["Lift details", lead.details],
    ["How did you find us?", lead.howFound],
    ["What did you search or ask?", lead.aiQuery],
    ["Source page", page || lead.sourcePage, page || undefined],
    ["Timestamp", timestamp],
  ];
}

export async function sendLeadAlert(lead: LeadNotice): Promise<boolean> {
  if (!emailAlertsConfigured()) return false;

  const timestamp = chicagoTimestamp();
  const city = lead.jobCity || "Taylor Area";
  const service = lead.service || lead.tonnage || "Crane Rental";
  const subject = `New Crane Quote Lead: ${lead.name} — ${city} (${service})`;
  const rows = leadRows(lead, timestamp);

  const text = [
    "New crane quote lead",
    "",
    ...rows.map(([label, value]) => `${label}: ${display(value)}`),
  ].join("\n");

  const htmlRows = rows
    .map(([label, value, href]) => {
      const shown = escapeHtml(display(value)).replace(/\n/g, "<br>");
      const cell = href
        ? `<a href="${escapeHtml(href)}">${shown}</a>`
        : shown;
      return `<tr><th align="left" style="padding:6px 12px 6px 0;vertical-align:top;color:#444;">${escapeHtml(label)}</th><td style="padding:6px 0;vertical-align:top;">${cell}</td></tr>`;
    })
    .join("");

  const html = `<!doctype html>
<html>
  <body style="font-family:Arial,sans-serif;line-height:1.45;color:#1a1a1a;">
    <h1 style="font-size:20px;margin:0 0 12px;">New crane quote lead</h1>
    <table style="border-collapse:collapse;">${htmlRows}</table>
  </body>
</html>`;

  return sendResendEmail({ subject, html, text });
}

function callOutcome(status: string): "answered" | "missed" {
  const normalized = status.trim().toLowerCase();
  if (normalized === "completed" || normalized === "answered" || normalized === "in-progress") {
    return "answered";
  }
  return "missed";
}

function recordingPlaybackUrl(url: string): string {
  const value = url.trim();
  if (!value) return "";
  try {
    const parsed = new URL(value);
    if (/\.(mp3|wav)$/i.test(parsed.pathname)) return value;
    parsed.pathname = `${parsed.pathname}.mp3`;
    return parsed.toString();
  } catch {
    return /\.(mp3|wav)$/i.test(value) ? value : `${value}.mp3`;
  }
}

export async function sendCallAlert(call: CallNotice): Promise<boolean> {
  if (!emailAlertsConfigured()) return false;

  const timestamp = chicagoTimestamp();
  const voicemail = call.voicemail === true;
  const leftMessage = voicemail && Boolean(call.recordingUrl.trim());
  const outcome = voicemail ? "missed" : callOutcome(call.status);
  const duration =
    call.durationSeconds == null ? "—" : `${call.durationSeconds} second${call.durationSeconds === 1 ? "" : "s"}`;
  const caller = call.fromNumber || "unknown caller";
  const recordingUrl = voicemail ? recordingPlaybackUrl(call.recordingUrl) : call.recordingUrl;
  const subject = voicemail
    ? leftMessage
      ? `Missed call voicemail from ${caller}`
      : `Missed call from ${caller} — no voicemail left`
    : outcome === "answered"
      ? `Answered call from ${caller} (${duration})`
      : `Missed call from ${caller}`;
  const outcomeLabel = voicemail
    ? leftMessage
      ? "Missed call / voicemail"
      : "Missed call — no voicemail left"
    : outcome === "answered"
      ? "Answered"
      : "Missed / no-answer";

  const rows: Array<[string, string, string?]> = [
    ["Caller", caller, telHref(caller) || undefined],
    ["Tracking number", call.toNumber],
    ["Forwarded to", call.forwardedTo, telHref(call.forwardedTo) || undefined],
    ["Outcome", outcomeLabel],
    ["Status", call.status || "unknown"],
    ["Duration", duration],
    ["Call SID", call.callSid],
    [voicemail ? "Voicemail" : "Recording", recordingUrl, recordingUrl || undefined],
    ["Timestamp", timestamp],
  ];

  const htmlRows = rows
    .map(([label, value, href]) => {
      const shown = escapeHtml(display(value));
      const cell = href ? `<a href="${escapeHtml(href)}">${shown}</a>` : shown;
      return `<tr><th align="left" style="padding:6px 12px 6px 0;vertical-align:top;color:#444;">${escapeHtml(label)}</th><td style="padding:6px 0;vertical-align:top;">${cell}</td></tr>`;
    })
    .join("");

  const intro = voicemail
    ? leftMessage
      ? "Missed call. The forwarding phone did not answer, and the caller left a voicemail."
      : "Missed call. The forwarding phone did not answer, and the caller did not leave a voicemail."
    : "";

  const text = [
    "Taylor Crane Rentals call log",
    ...(intro ? ["", intro] : []),
    "",
    ...rows.map(([label, value]) => `${label}: ${display(value)}`),
  ].join("\n");

  const html = `<!doctype html>
<html>
  <body style="font-family:Arial,sans-serif;line-height:1.45;color:#1a1a1a;">
    <h1 style="font-size:20px;margin:0 0 12px;">${escapeHtml(subject)}</h1>
    ${intro ? `<p style="margin:0 0 12px;">${escapeHtml(intro)}</p>` : ""}
    <table style="border-collapse:collapse;">${htmlRows}</table>
  </body>
</html>`;

  return sendResendEmail({ subject, html, text });
}
