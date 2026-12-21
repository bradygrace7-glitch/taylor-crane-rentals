# Taylor Crane Rentals

Local lead-generation website for [taylorcranerentals.com](https://taylorcranerentals.com). Commercial and industrial crane rental quotes for Taylor, Texas and the Williamson County / Samsung fab corridor.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Quote intake at `POST /api/leads`
- Postgres when `DATABASE_URL` is set; PGlite locally
- Instant lead and call emails through the Resend REST API
- Twilio Voice tracking, whisper, recording, and call logging

## Environment variables

Set these in Vercel (and locally in `.env.local`) as needed:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string. Quote leads go in `leads`; inbound Twilio calls go in `calls`. |
| `RESEND_API_KEY` | Resend API key used to send instant lead and call-summary emails. |
| `LEAD_NOTIFY_EMAILS` | Comma-separated recipient list for lead and missed-call alerts. |
| `LEAD_FROM_EMAIL` | Optional From address. Defaults to `Taylor Crane Rentals <onboarding@resend.dev>`. |
| `LEAD_FORWARD_PHONE` | E.164 dispatch number Twilio dials, for example `+14695712135`. If unset, callers hear that dispatch is unavailable and are asked to submit a quote online. |
| `NEXT_PUBLIC_PHONE_DISPLAY` | Public tracking number shown on the site, for example `(512) 555-0194`. |
| `NEXT_PUBLIC_PHONE_HREF` | `tel:` link for the public tracking number, for example `tel:+15125550194`. |
| `LEAD_WEBHOOK_URL` | Optional HTTPS webhook that receives validated quote requests as JSON. |
| `TWILIO_AUTH_TOKEN` | Optional. When set, Twilio webhook signatures are verified on `/api/twilio/*`. |

`RESEND_API_KEY` and `LEAD_NOTIFY_EMAILS` must both be set before email alerts are sent. If Postgres storage fails, `/api/leads` still attempts email and webhook delivery so the lead is not lost. The route returns HTTP 500 only when storage and delivery both fail.

## Phone number

Swap a CallRail or Twilio tracking number without code changes:

```
NEXT_PUBLIC_PHONE_DISPLAY=(512) 555-0194
NEXT_PUBLIC_PHONE_HREF=tel:+15125550194
```

## Lead webhook

Set `LEAD_WEBHOOK_URL` to forward validated quote requests. If it is unset, leads are still stored when the database is available, emailed when Resend is configured, and the form still returns success when at least one of those paths works.

## Twilio Voice webhooks

Point the Twilio number Voice URL to:

```
https://taylorcranerentals.com/api/twilio/voice
```

The voice route dials `LEAD_FORWARD_PHONE`, plays a whisper to the person who answers, records the bridged call, and posts recording and status callbacks to:

- `POST /api/twilio/whisper`
- `POST /api/twilio/recording`
- `POST /api/twilio/status`

`POST /api/twilio/status` emails a concise answered/missed call summary when Resend is configured.

## Scripts

```
npm run dev
npm run build
npm start
```

`npm run build` runs `scripts/migrate.mjs`, which applies every `migrations/*.sql` file in sorted order.