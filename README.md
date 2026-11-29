# Tree Service & Arborist — Next.js Website Template

Next.js 15 (App Router) • JavaScript only • Tailwind CSS v4 • MongoDB (Mongoose) • Cloudinary • lucide-react

## Setup
1. `npm install`
2. `cp .env.example .env.local` and fill in the values (see below)
3. `npm run dev` → http://localhost:3000 — admin panel: `/admin`
4. Deploy on Vercel with the same env vars. In MongoDB Atlas allow Vercel's IPs (Network Access → `0.0.0.0/0` is the simplest for serverless).

## Environment variables
| Key | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `ADMIN_PASSWORD` | Password for `/admin` |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Recent Work photo uploads |
| `CLOUDINARY_FOLDER` | Optional, default `tree-service/works` |
| `NEXT_PUBLIC_SITE_URL` | Optional, your live domain (SEO/sitemap) |

## Admin panel (`/admin`)
- **Quote Requests** — client-side search, filter (status / service / urgency), sort, status change, delete.
- **Customer Reviews** — search, filter (status / rating / source), sort, approve / hide / delete. Shows Verified badge + private email.
- **Request Review** (on a *Completed* quote) — creates a one-time link (valid 30 days) and copies a ready-to-send message to the clipboard. Send it via whatever channel you used with the customer (SMS, WhatsApp, email). Reviews submitted through it get a **Verified Customer** badge.
- **Recent Work** — add / edit / delete before & after projects. Photos upload straight from the browser to Cloudinary (signed upload), then appear on `/` and `/gallery`.
  Until the first project is added, the site shows the placeholder items from `siteConfig.gallery`.

## Reviews
- `/reviews` — all approved reviews (summary, filters, sort). Anyone can write a review, **no account needed**; email is optional and never shown.
- `/review/<token>` — private one-time link for verified reviews. Only a hash of the token is stored.
- Home page: reviews carousel (6 per page on desktop) and recent-work carousel (3 visible on desktop, 1 on mobile), both swipeable, with buttons and auto-play.
- Text of the review message and the verification disclosure: `src/config/reviewConfig.js`.
- Moderation is for spam/abuse only — do not hide reviews because they are critical (FTC rule / EU Omnibus).

## Reusing for a new client
- Edit **`src/config/siteConfig.js`** (name, phone, city, services, FAQs, areas, hours, stats).
- Put hero / service photos in `public/images/` and set the paths in `siteConfig`.
- Contact-page map is generated from `city` + `state`; override with `mapEmbedUrl` if needed.
- Brand colors: `src/app/globals.css` (`@theme`).

## Structure
```
src/app/(site)/      public pages + layout (navbar, footer, mobile bar)
src/app/admin/       login, quotes/, reviews/, works/, actions.js (all protected)
src/components/      public UI    src/components/admin/   admin UI
src/lib/             mongodb.js, auth.js, cloudinary.js, data.js, adminData.js, ui.js
src/models/          Quote.js, Review.js, Work.js
```

## Known limitations
- Admin auth = one shared password + httpOnly cookie (8h). Fine for a single owner.
- Public forms have honeypot + server validation but **no rate limiting** — add Upstash Ratelimit / Vercel WAF for production.
- No email notification on new quotes yet (add Resend/Nodemailer in `submitQuote`).
