# R.K. Woodwork Co. — Premium Cabinetry Landing Page (PRD)

## Original Problem Statement
"I want to create a beautiful, very very high quality animation, rich in experience, high converting new website for the following business. The given website is for overall business and selling product, but we want high converting website for cabinet making services or custom furniture queries. People should be encouraged to leave their mobile number and email. Should be awesome looking, and experience should be ultra premium. This is their website, https://www.rkwoodwork.com.au"

## Architecture
- Frontend: React 19 + Tailwind + shadcn/ui + framer-motion + Lenis smooth scroll
- Backend: FastAPI + Motor (MongoDB)
- AI: Claude Sonnet 4.5 via Emergent universal key (emergentintegrations)
- Lead persistence: MongoDB `leads` collection; notification stubs for Resend (email) + Twilio (SMS) — env-driven, currently disabled

## User Personas
- High-intent homeowner (Greater Melbourne / VIC) commissioning a kitchen, wardrobe, or restoration
- Heritage homeowner researching antique restoration / French polishing
- Architect/designer scoping a referral atelier

## Core Requirements (static)
- Capture name + phone + email at 4 distinct touchpoints (hero, floating pill, AI Studio, final CTA)
- Ultra-premium dark walnut + brass editorial aesthetic, animation-rich, no AI-slop generics
- AI Design Studio: brief → 3 style directions + materials + finishes + AUD price band
- Admin lead inbox

## Implemented (2025-12)
- Cinematic hero with parallax + inline lead capture form
- Marquee trust strip
- Asymmetric services bento grid (7 services)
- Vertical process timeline with sticky imagery
- AI Design Studio (Claude Sonnet 4.5) with lead capture gate + animated result card
- Masonry portfolio with lightbox
- Auto-advancing testimonials
- shadcn Accordion FAQ
- Final CTA with project type select + message
- Floating callback pill (appears after 600px scroll) with modal
- Admin route `/admin/leads` with password-gated table
- Backend endpoints: `GET /api/`, `POST /api/leads`, `GET /api/leads` (admin), `POST /api/ai/design-ideas`
- All endpoints + UI verified end-to-end (testing iteration_1.json: 100% backend, 100% frontend)

## Backlog / Next
### P1
- Wire real Resend API key for instant lead email to business inbox
- Wire real Twilio for SMS to business mobile
- Add per-IP rate limiting to `/api/leads` to prevent spam
- Add reCAPTCHA / honeypot field on all forms

### P2
- Replace static admin password with magic-link or session JWT
- Add CMS-light section so client can edit copy without redeploy
- Wire portfolio gallery to a real DB-backed CMS
- Add Google Analytics 4 / Plausible for conversion tracking on each form submission
- A/B test hero headline variants

### P3
- Booking integration (Cal.com or Google Calendar) for in-home consult slots
- WhatsApp Business chat handoff
- SEO: structured data (LocalBusiness, FAQPage), sitemap.xml, og-images
