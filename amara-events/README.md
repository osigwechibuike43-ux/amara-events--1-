# Amara Events

A premium, modern Nigerian event-planning website — luxury weddings,
traditional ceremonies, corporate events and private celebrations —
built with React, TypeScript, Vite, Tailwind CSS, Framer Motion,
React Router and Supabase. Every piece of content is stored in
Supabase and manageable through a built-in admin dashboard.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

`.env` is already filled in with your **event-booking** Supabase project's
URL and public (anon) key — no setup required.

Deploying to Netlify or Vercel? `public/_redirects` and `vercel.json` are
already included so client-side routes (`/privacy-policy`, `/admin`, etc.)
resolve correctly instead of 404ing.

## Admin Dashboard

Visit **`/admin/login`** to sign in.

```
Email:    admin@amaraevents.ng
Password: AmaraAdmin2026!
```

**Change this password after your first login** — you can update it
directly from the Supabase dashboard's Authentication tab, or wire up
a "change password" flow later using `supabase.auth.updateUser()`.

From the dashboard you can manage, with full create/edit/delete:

- **Inquiries** — every contact-form submission, with a status pipeline
  (New → Contacted → Booked → Closed)
- **Services**, **Recent Celebrations** (portfolio), **Wedding Showcase
  Styles**, **Testimonials**, **Journal** posts, **Process** steps,
  **Stats**, **Culture** entries, **Venues**
- **Legal Pages** — edit the Privacy Policy and Terms of Service text
  directly; the "Last Updated" date on the public pages updates
  automatically whenever you save
- **Settings** — contact email/phone and social links used across the
  site (header, footer, contact section)

Admin access is scoped to a dedicated `amara_profiles` allowlist table,
so it's fully isolated from Aurelia Events' own admin accounts even
though both share the same underlying Supabase project.

## What's in the database

Every table lives in the shared **event-booking** Supabase project,
prefixed `amara_` so nothing collides with Aurelia Events' `aurelia_*`
tables or the project's original booking-app tables:

| Table | Purpose |
|---|---|
| `amara_profiles` | Admin allowlist (who can sign into `/admin`) |
| `amara_services` | The 6 service categories |
| `amara_events` | Portfolio / "Recent Celebrations" |
| `amara_wedding_styles` | The 6 tiles in the Wedding Showcase rail |
| `amara_testimonials` | Client quotes |
| `amara_journal_posts` | Journal articles |
| `amara_process_steps` | The 5-step "How We Work" timeline |
| `amara_stats` | Homepage stat counters |
| `amara_culture_entries` | Igbo / Yoruba / Hausa-Fulani traditions |
| `amara_venues` | Venues shown in Contact + the booking form |
| `amara_settings` | Contact email/phone/socials (singleton row) |
| `amara_legal_pages` | Privacy Policy & Terms of Service content |
| `amara_inquiries` | Contact-form submissions (booking enquiries) |

All content tables have row-level security: anyone can **read** published
rows, but only an authenticated user listed in `amara_profiles` can
**write**. `amara_inquiries` is the other way around — anyone can submit
one, only admins can read or update them.

## Public site structure

- `/` — the full one-page site (intro, hero, about, services, portfolio,
  wedding showcase, culture, process, stats, testimonials, journal,
  contact)
- `/privacy-policy`, `/terms-of-service` — original content written for
  Amara Events specifically (not copied from the reference site), each
  showing a live "Last Updated" date pulled from the database
- `/admin/*` — the dashboard described above

The Contact form's "Preferred Venue" dropdown and the "Where We Host"
list in the Contact section both pull live from `amara_venues` — add or
remove a venue in the admin and both update immediately.

## Legal pages — please read

The Privacy Policy and Terms of Service are genuinely usable starting
content — written specifically for Amara Events' data flows (the
contact form, Supabase storage, no payments collected on-site) and
referencing the Nigeria Data Protection Act 2023 — but **they are not a
substitute for review by a Nigerian lawyer**, especially before you
finalize real payment, deposit, or cancellation terms, which are
deliberately left general here (pointing to "your signed service
agreement") rather than guessing numbers that don't match your actual
policies.

## Swapping in real assets

The background video and photography are placeholders under a proper
free-commercial license (Mixkit / Pexels), referenced via `image_url`
columns in the database (editable from the admin) and
`src/data/media.ts` for the video and design tokens. Editorial copy for
every section now lives in the database — edit it from `/admin`, not
in code.

## Design tokens

Colours, type and spacing live in `tailwind.config.js`:

- **ivory** `#F7F2EA` · **cream** `#EEE3D2` · **charcoal** `#2A2420` ·
  **black** `#100D0B` · **gold** `#B8925A` (used sparingly, as accent only)
- Display serif: **Fraunces** · Body/UI sans: **Manrope**
