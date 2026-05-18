# MyGradHub

A mobile-first web app for celebrating graduates. Families create a shareable graduation page; vendors (photographers, florists, caterers, etc.) are listed in a directory where users can discover, bookmark, and contact them.

**Live:** https://mygradhub-next.vercel.app

---

## Stack

- **Framework:** Next.js 15 (App Router)
- **Auth + Database + Storage:** Supabase
- **Deployment:** Vercel
- **Email:** Resend (optional — gracefully skipped if `RESEND_API_KEY` is not set)

## Architecture

Clean architecture with layers that depend inward:

```
domain/          — entities and interfaces (no framework dependencies)
application/     — use cases (e.g. SubmitInquiryUseCase)
infrastructure/  — Supabase repositories, email service
app/             — Next.js pages, Server Actions (thin wiring only)
components/      — UI components (features/ and ui/)
```

## Features

- **Grad pages** — each user creates a public graduation page at `/grad/[slug]` with name, school, year, city, personal note, and photo gallery. Pages can be public or passcode-protected.
- **Vendor directory** — browsable at `/vendors` with category chips, city filter, and search. No login required.
- **Vendor profiles** — contact info, portfolio photos, and an inquiry form (no login required to submit).
- **Bookmarks** — logged-in users save vendors and add private notes.
- **Admin panel** — at `/admin/vendors` and `/admin/inquiries`. Accessible only to the email set in `ADMIN_EMAIL`.

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=        # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # Supabase anon key
SUPABASE_SERVICE_ROLE_KEY=       # Supabase service role key (server-only)
ADMIN_EMAIL=                     # Email address with admin access
NEXT_PUBLIC_APP_URL=             # Public URL (e.g. https://mygradhub-next.vercel.app)
RESEND_API_KEY=                  # Optional — email notifications for new inquiries
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database

Migrations are in `supabase/migrations/`. Apply with:

```bash
supabase db push
```

Row Level Security is enabled on all tables. The service role key (used server-side only) bypasses RLS for admin operations. Regular users are subject to all policies.

## Deployment

```bash
vercel --prod
```

The project deploys directly via Vercel CLI. No GitHub integration is configured.
