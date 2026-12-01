# FORGE FITNESS — Commercial Gym Website Concept (ARIDRO Demo 01)

A production-quality, dark-athletic gym website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

Designed by **ARIDRO** as **Demo Website 01** to showcase a customizable commercial web presence to Indian gym owners and fitness studios.

> **Demo Content Notice:** Brand details (`FORGE FITNESS`), trainer profiles, membership prices (`₹999`, `₹1,499`, `₹2,499`), testimonials, phone numbers, email, address, and opening hours are clearly marked placeholders intended for easy client customization.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Typography:** `Barlow Condensed` (headings) + `Plus Jakarta Sans` (body) via `next/font/google`
- **Motion:** Framer Motion (with automatic `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Images:** `next/image` with local optimized photography in `public/images/`

---

## Project Structure

```text
src/
  app/
    globals.css       # Theme tokens, typography utilities, smooth scroll
    icon.tsx          # Dynamic geometric favicon (32x32 PNG)
    layout.tsx        # Root layout, Google Fonts, SEO & Open Graph metadata
    page.tsx          # Main landing page entry
    robots.ts         # Robots.txt route
    sitemap.ts        # Sitemap.xml route
  components/
    About.tsx
    Contact.tsx       # Validated enquiry form + prefilled WhatsApp generator
    Footer.tsx
    ForgeLanding.tsx  # Page state orchestrator (syncs selected plan/program to Contact)
    Gallery.tsx       # Responsive gallery grid + interactive lightbox
    Hero.tsx
    Membership.tsx    # Editable demo pricing cards + feature comparison table
    MotionPrimitives.tsx
    Navbar.tsx        # Fixed desktop/mobile navigation + accessible drawer
    Programs.tsx      # 6 program cards + interactive "Learn More" detail modal
    Testimonials.tsx  # Clearly labelled sample/demo quote cards
    Trainers.tsx      # 3 clearly labelled fictional demo trainer profiles
  config/
    site.ts           # Central business configuration (brand, contact, hours, gallery, SEO)
  data/
    plans.ts          # Membership plans & comparison matrix
    programs.ts       # 6 training programs & modal details
    testimonials.ts   # Sample demo quotes & disclaimer
    trainers.ts       # Fictional demo trainer profiles
public/
  images/             # Local photography assets (hero, about, programs, trainers, gallery)
```

---

## Customizing for a Gym Client

1. **Brand, Contact, WhatsApp, Hours & Gallery:** Edit `src/config/site.ts`.
   - Update `brand.name`, `brand.tagline`, `brand.cityPlaceholder`
   - Update `contact.phoneDisplay`, `contact.whatsappNumber`, `contact.email`, `contact.addressLines`, `contact.openingHours`
   - Set `demo.isDemo: false` once live for a paying client
2. **Colors & Typography:** Edit `src/app/globals.css` (`#090909`, `#151515`, `#FF6B24`).
3. **Programs:** Edit `src/data/programs.ts`.
4. **Trainers:** Replace fictional profiles in `src/data/trainers.ts`.
5. **Membership Pricing:** Edit INR prices, tiers, and comparison rows in `src/data/plans.ts`.
6. **Testimonials:** Replace placeholder quotes in `src/data/testimonials.ts` with verified member reviews.
7. **Images:** Replace files inside `public/images/` (or update paths in `site.ts`, `programs.ts`, `trainers.ts`).

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure environment variables
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Verification & Build Commands

```bash
# Run ESLint
npm run lint

# Run TypeScript type check
npx tsc --noEmit

# Build for production
npm run build

# Start production server locally
npm run start
```

---

## Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | `https://forge-fitness-demo.vercel.app` | Canonical base URL used in Open Graph metadata, `sitemap.xml`, and `robots.txt`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | `919800000000` | Target WhatsApp number (digits only with country code, no `+`) for `https://wa.me/` enquiry links. |

---

## Deploying to Vercel

1. Push this project to a GitHub, GitLab, or Bitbucket repository (or deploy directly with the Vercel CLI).
2. In the [Vercel Dashboard](https://vercel.com/new), import the repository.
3. Keep the default framework preset (**Next.js**):
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (managed automatically by Vercel)
4. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` → your live Vercel or custom domain (e.g. `https://forgefitness.in`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` → client's WhatsApp Business number (e.g. `9198XXXXXXXX`)
5. Click **Deploy**.
