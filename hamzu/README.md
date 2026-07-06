# Hamzu

A one-page site for the Hamzu fragrance house, built with Next.js (App Router),
Tailwind CSS, and a Supabase-backed waitlist form. Ready to push to GitHub and
deploy on Vercel.

## What's inside

- `app/page.tsx` — assembles the page: hero, brand story, collection, the
  interactive "notes pyramid," waitlist form, footer.
- `app/api/waitlist/route.ts` — server route that validates an email and
  inserts it into a Supabase table.
- `lib/supabaseClient.ts` — server-only Supabase client using the service
  role key (never exposed to the browser).
- `supabase/schema.sql` — the SQL to create the `waitlist` table.
- `components/` — Hero, Story, Collection, NotesPyramid, Waitlist, Footer.

## 1. Run it locally

You'll need Node.js 18.18+ installed.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Set up Supabase

1. Create a project at supabase.com (free tier is fine).
2. Open **SQL Editor** → paste the contents of `supabase/schema.sql` → run it.
   This creates a `waitlist` table with Row Level Security on, and no public
   policies — the app only writes to it via the service role key on the
   server, so the table isn't readable or writable directly from the browser.
3. Open **Project Settings → API** and copy:
   - **Project URL** → this is `SUPABASE_URL`
   - **service_role key** (not the anon key) → this is `SUPABASE_SERVICE_ROLE_KEY`
4. Copy `.env.example` to `.env.local` and fill in both values:

```bash
cp .env.example .env.local
```

Restart `npm run dev` after editing `.env.local`.

## 3. Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. Go to vercel.com → **Add New Project** → import that repository.
3. Vercel auto-detects Next.js, no build settings to change.
4. Before the first deploy (or in Project Settings → Environment Variables
   afterward), add:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Deploy. Every push to your main branch will redeploy automatically.

## Customizing

- **Copy and fragrance names**: edit the `fragrances` array in
  `components/Collection.tsx` and the note layers in
  `components/NotesPyramid.tsx`.
- **Colors**: all brand colors are tokens in `tailwind.config.ts`
  (`ink`, `parchment`, `brass`, `sage`) — change them once there and they
  propagate everywhere.
- **Fonts**: swap `Fraunces` or `Inter` in `app/layout.tsx` for any other
  Google Font.
- **Viewing signups**: in Supabase, go to **Table Editor → waitlist** to see
  everyone who joined.

## Notes on the design

The palette (deep emerald, parchment, aged brass) and the interactive "notes
pyramid" section are built around how fragrance actually works: top notes
fade in minutes, heart notes carry the middle of the wear, base notes linger
for hours — a real sequence, not a decorative one.
