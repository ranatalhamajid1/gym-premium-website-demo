# MUSCLE DYNAMIC GYM — Flagship Strength & Performance Website

A commissioned, 3D-inspired brand website for **MUSCLE DYNAMIC GYM**, engineered with an architectural industrial aesthetic (dark obsidian graphite, brushed steel hairlines, electric forge orange), bespoke editorial photography, a zero-dependency interactive 3D hero canvas, and full WhatsApp click-to-chat conversion integration.

---

## Key Features

- **Custom Brand Identity (`MUSCLE DYNAMIC GYM`):** Interlocking architectural `MD` monogram, SVG favicon, brutalist condensed display typography (`Barlow Condensed` + `Space Grotesk` + `JetBrains Mono`), and high-contrast dark industrial palette.
- **Interactive 3D Hero Engine:** Zero-dependency perspective 3D forged-steel kinetic plate sculpture & floating chalk/ember field (`Hero3DCanvas.tsx`) with smooth pointer parallax, scroll depth, viewport auto-pause (`IntersectionObserver`), DPR capping (`<= 1.5`), and full `prefers-reduced-motion` support.
- **Distinct Section Compositions:**
  - **Hero:** Monumental 3D kinetic canvas + editorial headline + 3D-tilt foreground barbell showcase + dual CTAs.
  - **Training Programs:** Interactive 6-discipline 3D spotlight dossier paired with an asymmetrical editorial mosaic covering *Strength & Conditioning*, *Bodybuilding*, *Personal Training*, *Functional Fitness*, *HIIT & Performance*, and *Weight Loss & Transformation*.
  - **Philosophy:** Interactive brutalist manifesto spread + layered 3D architectural photo stack.
  - **Coaching Roster:** Editorial sportswear campaign portrait lookbook with individual 1-on-1 WhatsApp booking CTAs.
  - **Membership Tiers:** 3-tier architectural steel ledger (*Essential*, *Performance*, *Elite*) with clearly labeled editable placeholder rates.
  - **Facility Gallery:** Flush 12-column architectural photo essay with keyboard-accessible full-screen Lightbox (`Escape`, `ArrowLeft`/`ArrowRight`, focus restoration).
  - **Weekly Schedule:** Accessible WAI-ARIA day tabs (`Mon`–`Sun`) + discipline filters + one-click WhatsApp slot reservation.
  - **Contact & Location:** Club hours, editable location & directions block, and live **Interactive WhatsApp Enquiry Composer**.
- **Centralized Client Configuration (`src/config/site.ts`):** Every client-editable value (brand name, WhatsApp number, email, address, hours, social links, pricing, coaches, and weekly schedule) lives in one TypeScript file.
- **Performance & SEO:** Optimized local WebP photography (28–106 KB), explicit `width`/`height` dimensions for zero CLS, `og-image.jpg` (1200×630), `robots.txt`, `sitemap.xml`, semantic HTML5 landmarks, and accurate Schema.org `HealthClub` JSON-LD.

---

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode)
- **Bundler:** Vite 6
- **Styling:** Modern CSS Custom Properties (`src/styles/tokens.css`, `src/styles/global.css`)
- **Icons:** `lucide-react` + bespoke SVG brand/WhatsApp icons
- **3D / Motion:** Custom zero-dependency 3D projection `<canvas>` + GPU-composited CSS 3D pointer tilt (`useTilt3D.ts`)

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── og-image.jpg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   ├── images/          # Optimized WebP editorial photography
│   │   └── media.ts         # Typed media manifest with natural dimensions
│   ├── components/
│   │   ├── BrandLogo.tsx
│   │   ├── FloatingWhatsApp.tsx
│   │   ├── Hero3DCanvas.tsx
│   │   ├── Navbar.tsx
│   │   └── WhatsAppButton.tsx
│   ├── config/
│   │   └── site.ts          # Single source of truth for all client content
│   ├── hooks/
│   │   ├── useScrollReveal.ts
│   │   └── useTilt3D.ts
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ProgramsSection.tsx
│   │   ├── PhilosophySection.tsx
│   │   ├── CoachesSection.tsx
│   │   ├── MembershipSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── ScheduleSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── FooterSection.tsx
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   ├── utils/
│   │   └── whatsapp.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── netlify.toml
└── package.json
```

---

## Quick Start (Local Development)

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Run TypeScript check and production build
npm run build

# Preview production dist/ bundle locally
npm run preview
```

---

## Customizing Client Business Details

Open [`src/config/site.ts`](src/config/site.ts) and replace the clearly marked demo placeholders:

1. **`contact.whatsappNumber`**: Official WhatsApp number in international digits without `+` or spaces (e.g., `923001234567`).
2. **`contact.addressLine1` / `addressLine2` / `googleMapsDirectionsUrl`**: Verified club street address and Google Maps share URL.
3. **`contact.email` & `contact.hours`**: Official club email and opening hours.
4. **`membership.plans`**: Official monthly rates, billing terms, and tier inclusions.
5. **`coaches.profiles`**: Real MUSCLE DYNAMIC GYM coaches, bios, and portraits.
6. **`schedule.days`**: Official weekly group session timings.

---

## Deployment (Netlify)

This repository includes a production-ready [`netlify.toml`](netlify.toml):

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22`
- **Security & cache headers:** Configured for static assets and SPA fallback routing.
