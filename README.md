# Aditya Ujawane, portfolio

My personal site, built with Next.js and deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

## Editing

- All copy, links and image paths live in `content/portfolio.ts`.
- The resume served by the Resume button is `public/resume.pdf`.

## Contact form

The form posts to `app/api/contact/route.ts`, which sends email through Resend. Set these environment variables in Vercel (or in `.env.local` for local testing):

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`, the inbox that receives messages
- `CONTACT_FROM` (optional), a sender on a domain verified in Resend
