# Taylor Crane Rentals

Local lead-generation website for [taylorcranerentals.com](https://taylorcranerentals.com). Commercial and industrial crane rental quotes for Taylor, Texas and the Williamson County / Samsung fab corridor.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Quote intake at `POST /api/leads`
- Postgres when `DATABASE_URL` is set; PGlite locally

## Phone number

Swap a CallRail tracking number without code changes:

```
NEXT_PUBLIC_PHONE_DISPLAY=(512) 555-0194
NEXT_PUBLIC_PHONE_HREF=tel:+15125550194
```

## Optional lead webhook

Set `LEAD_WEBHOOK_URL` to forward validated quote requests. If it is unset, leads are still stored when the database is available and the form still returns success.

## Scripts

```
npm run dev
npm run build
npm start
```
