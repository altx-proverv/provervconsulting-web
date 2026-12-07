# ProVerv Consulting — provervconsulting.com

Single-page site for ProVerv Consulting's US business operations practice.

- Next.js 16 (App Router) + TypeScript + Tailwind 4, fonts self-hosted via Fontsource
- Content lives in `src/content/site.ts` (copy, ten categories, FAQ)
- Booking link: `site.calendly` in `src/content/site.ts`. Lead form → `POST /api/lead` → Supabase `discovery_leads` + Resend alert and prep email → Calendly inline embed
- Daily cron `/api/cron/reminders` sends one reminder to qualified leads who didn't book within 24 hours
- Schema: `supabase/migrations/001_discovery_leads.sql`
- Environment variables: see `.env.example`. With neither Supabase nor Resend configured, the form refuses submissions so no lead is lost.

```
npm install
npm run dev
```
