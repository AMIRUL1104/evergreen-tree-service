# Tree Service & Arborist — Next.js Website Template

Next.js (App Router) • JavaScript only • Tailwind CSS v4 • MongoDB (Mongoose) • lucide-react

## Setup
1. `npm install`
2. `cp .env.example .env.local` → fill `MONGODB_URI` and `ADMIN_PASSWORD`
3. `npm run dev` → http://localhost:3000 (admin: `/admin`)
4. Deploy on Vercel: add the same env vars in Project Settings. In MongoDB Atlas, allow Vercel's IPs (Network Access → `0.0.0.0/0` is the simplest for serverless).

## Reusing for a new client
- Edit **`src/config/siteConfig.js`** (name, phone, city, services, FAQs, areas, hours, gallery).
- Put photos in `public/images/gallery/` and set `before` / `after` paths in `siteConfig.gallery` (`null` shows a placeholder).
- Brand colors live in `src/app/globals.css` (`@theme`).
- Set `NEXT_PUBLIC_SITE_URL` to the client's domain (sitemap, SEO). Optionally set `mapEmbedUrl`.

## Structure
```
src/
  app/            page.js, services/, gallery/, contact/, admin/, actions.js, layout.js
  components/     UI sections. Only these are "use client":
                  Navbar, QuoteForm, ReviewModal, BeforeAfter, GalleryFilter, AdminLogin
  config/         siteConfig.js
  lib/            mongodb.js (cached connection), auth.js, data.js, ui.js
  models/         Quote.js, Review.js
```

## Known limitations (read before selling to a client)
- Admin auth is a single shared password + httpOnly cookie (8h). Fine for one owner; no per-user accounts, no lockout beyond a small delay.
- Public forms have a honeypot + server validation but **no rate limiting**. Add Upstash Ratelimit or Vercel WAF rules for production.
- Quotes/reviews are stored only in MongoDB — no email notification yet. Add Resend/Nodemailer inside `submitQuote` if the client needs alerts.
