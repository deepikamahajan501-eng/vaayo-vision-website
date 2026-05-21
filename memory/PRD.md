# PRD - Vaayo Vision Consulting Website

## Original Problem Statement
Build a world-class, ultra-premium, fully mobile-responsive multi-page website for Vaayo Vision Consulting — a professional project management and strategy consulting firm based in Canada, founded by Amit Thakur, PMP, P.Eng, M.Sc.

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Framer Motion + Shadcn UI
- **Backend**: FastAPI + MongoDB (Motor async)
- **Theme**: Dark navy (#0A0F2C) + Gold (#C9A84C) + White
- **Fonts**: Playfair Display (headings), Inter (body)

## User Personas
- **Potential Clients**: Business leaders seeking PM/consulting services
- **Job Seekers**: Professionals checking Amit's credentials
- **Industry Peers**: Fellow PMs exploring collaboration

## Core Requirements (Static)
- 5 pages: Home, About, Services, Why Choose Us, Contact
- Canvas-based particle animation hero
- Sticky navbar with scroll effect + mobile hamburger menu
- Animated stats counters, glassmorphism cards, scroll animations
- Contact form storing submissions in MongoDB
- Floating WhatsApp button
- 100% mobile responsive

## What's Been Implemented (Dec 2025)
- All 5 pages fully built with premium design
- Backend POST/GET /api/contact endpoints
- Canvas particle animation with mouse parallax
- Sticky navbar with glassmorphism scroll effect + Sheet mobile menu
- Animated counters, ScrollReveal, testimonials carousel
- Founder bio, credentials (8 certifications), career timeline (8 entries)
- 5 service sections with alternating layouts and stock images
- 4-step approach timeline, trusted by marquee
- Footer with 4 columns and social icons
- WhatsApp floating button (wa.me/14319992648)
- Full mobile responsiveness

## Test Results
- Backend: 100% (5/5 tests pass)
- Frontend: 90% (all features working, stats animation timing verified)

## Prioritized Backlog
### P0 (Critical - None remaining)
### P1 (High)
- Add Resend email integration for contact form (user will provide API key)
- Replace founder placeholder image with actual photo
- Add actual social media URLs
### P2 (Medium)
- SEO meta tags and Open Graph tags
- Google Analytics integration
- Blog/articles page
- Case studies section with detailed project outcomes
- Loading states/skeleton screens
### P3 (Nice-to-have)
- Multi-language support (English/French for Canada)
- Dark/light mode toggle
- Client portal for project updates

## Next Tasks
1. Integrate Resend email when API key is provided
2. Swap placeholder images with actual photos
3. Add real social media URLs
4. Add SEO meta tags
