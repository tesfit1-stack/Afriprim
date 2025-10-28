# AfriPrim Solutions — Next.js (i18n + Analytics + Contact)

## What’s included
- EN–PT language toggle with simple i18n context
- Google Analytics (set `NEXT_PUBLIC_GA_ID`)
- Contact form posts to `/api/contact`:
  - Uses **Resend** if `RESEND_API_KEY` is set (sends email to `CONTACT_TO_EMAIL`)
  - Otherwise returns OK with note (no external email sent)

## Local run
```bash
npm install
npm run dev
# http://localhost:3000
```

## Environment variables (.env.local)
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Contact form email settings (Resend)
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=info@afriprims.com
CONTACT_FROM_EMAIL=no-reply@afriprims.com
```
