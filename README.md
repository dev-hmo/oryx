# ORYX Hospitality & Cruise Ship Training Center

A bilingual (English / Myanmar) school website for **ORYX Hospitality & Cruise Ship Training Center**, Asia Plaza, Kyauktada Township, Yangon. The site is a full multi-page experience with course admissions, faculty profiles, campus information, student stories, news, and a working inquiry pipeline backed by MongoDB.

Built with Next.js App Router, Tailwind CSS v4, TanStack Query, Zustand and Mongoose. Deployable to Vercel.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, programme highlights, why ORYX, campus teaser, CTA |
| `/about` | About the centre, mission, approach, honest "what we don't claim" notes |
| `/courses` | Course listing with category/level info |
| `/courses/[slug]` | Course detail: outcomes, modules, duration, fees (indicative), inquiry form |
| `/instructors` | Faculty profiles with verified credentials and clearly marked pending profiles |
| `/campus` | Campus & facilities, location and map |
| `/student-stories` | Student story placeholders (no invented testimonials) |
| `/news` | News & events placeholders |
| `/contact` | Contact details, map, inquiry form |
| `/admission` | Admission steps and full inquiry form |
| `/admin/*` | Admin panel (login protected), including `/admin/inquiries` |

`/sitemap.xml`, `/robots.txt` and a branded 404 are generated automatically.

## Tech stack

- Next.js 16 (App Router, Turbopack)
- React 19 + TypeScript
- Tailwind CSS v4
- TanStack Query (admin data fetching)
- Zustand (admin auth/theme/activity state)
- Mongoose + MongoDB (users, roles, inquiries)
- Zod (validation)
- Framer Motion (admin UI only)
- Lucide icons

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in real values
npm run dev
```

Open <http://localhost:3000>.

### Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string. A standard `mongodb://host1,host2,host3/...` URI works best; some networks block SRV lookups. |
| `JWT_SECRET` | Yes | Long random string used to sign admin sessions. |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site URL for metadata, Open Graph and sitemap. Defaults to the Vercel placeholder. |

Generate a secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### Seed the admin database (first run only)

```bash
node seed-roles.js
node seed-users.js
```

This creates the `super_admin`, `editor` and `viewer` roles and the default admin accounts. Change the default passwords after the first login.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build (type-checks and prerenders pages) |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |

## Content & localization

All public copy is data-driven so it can be edited without touching layout code:

- `src/content/site.ts` — contact details, navigation, address, map links
- `src/content/courses.ts` — course catalogue (bilingual)
- `src/content/instructors.ts` — faculty profiles (bilingual)
- `src/lib/i18n/dictionary.ts` — UI strings (English + Myanmar)
- `src/lib/i18n/provider.tsx` — language switcher, persisted in `localStorage`

Public pages are server components that export per-page metadata and render a
`"use client"` view from `src/components/views/`. This keeps SEO metadata static
while allowing client-side language switching.

## Inquiry pipeline

- `POST /api/inquiries` — public submission, validated with Zod, honeypot + in-memory rate limiting.
- `GET /api/inquiries` — admin only (paginated/filterable by status).
- `PATCH /api/inquiries/[id]` — update status (`new` → `contacted` → `closed`).
- `DELETE /api/inquiries/[id]` — super admin only.

Inquiries are stored in the `inquiries` collection. Successful submissions are
real writes — no fake success states. The admin inbox lives at `/admin/inquiries`.

> Rate limiting is per server instance and resets on redeploy. For high-traffic
> production use, move the limit to a shared store (Upstash Redis, MongoDB, etc.).

## Unverified content

The brief requires that no graduates, job-placement rates, accreditation,
testimonials, fees or facilities be invented. Accordingly:

- Fees and schedules are labelled **indicative** and should be confirmed by the centre.
- Student stories and some news entries are marked as placeholders.
- Instructor profiles without confirmed details are labelled **pending**.

Replace these with official information in `src/content/*` when available.

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the repo at <https://vercel.com/new>. The framework preset is detected automatically.
3. Add environment variables in **Project → Settings → Environment Variables**:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_SITE_URL` (your production domain)
4. In MongoDB Atlas, add Vercel's egress IPs (or `0.0.0.0/0` for a quick start) to **Network Access**.
5. Deploy. Then run the seed scripts once against the production database, or create an admin user through the running app if seeding is unavailable.
6. After the first deploy, open `/admin/login` and change the default passwords.

Build command: `npm run build` · Output: standard Next.js (no static export needed).

## Notes

- `.env.local` is git-ignored. Never commit real credentials.
- Public pages are light-theme only; the admin panel keeps its own optional dark mode.
- The old in-memory demo API (`src/lib/api.ts`) is still used only by legacy admin screens. The public site reads from `src/content/*`.
