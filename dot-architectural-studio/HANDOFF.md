# DOT Architectural Studio — Handoff (Phase 1 → Phase 2)

## Framework note (important context)
This project runs on **TanStack Start v1 (React 19 + Vite + Tailwind v4)** — NOT the Next.js scaffold from the upload. Phase 1 ported the Next.js Home page + shell into TanStack Start with 1:1 visual fidelity. Do not try to re-introduce `next/image`, `next/link`, `next/font`, or the `app/` router.

## Phase 1 — DONE
- **Deps installed:** `framer-motion@12`, `lenis@1.3`, `lucide-react@0.468`.
- **Design system** (`src/styles.css`, Tailwind v4 `@theme`): brand tokens `ink/ivory/brass/graphite/mist`, fonts `Bricolage Grotesque / Inter / IBM Plex Mono`, `--container-studio: 1600px`, `--tracking-widest2: 0.35em`, `--ease-studio`, utilities `glass`, `glass-strong`, `reg-corners`, prefers-reduced-motion guard.
- **Fonts** loaded via `<link>` in `__root.tsx` head (Google Fonts).
- **Root shell** (`src/routes/__root.tsx`): SEO meta + OG/Twitter + `ArchitectureFirm` JSON-LD, `LoadingScreen`, `SmoothScrollProvider` (Lenis, dynamic-imported, SSR-safe, reduced-motion aware), `Navbar`, `Footer`. Brand-styled 404 + error boundary.
- **Layout components** (`src/components/layout/`): `Navbar.tsx`, `Footer.tsx`, `LoadingScreen.tsx`, `SmoothScrollProvider.tsx`.
- **UI:** `src/components/ui/MagneticButton.tsx`.
- **Home sections** (`src/components/home/`): `Hero`, `AboutTeaser`, `Services`, `FeaturedProjects`, `Stats`, `Testimonials`, `CTASection`, `ScrollIndicator`.
- **Data:** `src/lib/data.ts` (services, projects, stats, testimonials).
- **Route:** `src/routes/index.tsx` (Home composition).
- Typecheck clean. Visual QA passed (Playwright screenshot at 1280×1800). No console errors.

Navigation links to unbuilt routes (`/about`, `/services`, `/portfolio`, `/projects`, `/blog`, `/contact`) intentionally use plain `<a>` and 404 until built.

## Conventions to keep (do NOT break)
- Never write hardcoded color classes (`text-white`, `bg-black`). Use tokens: `bg-ink`, `text-ivory`, `text-brass`, `border-graphite-line`, etc.
- Fonts via classes `font-display`, `font-body`, `font-mono`.
- Section spacing: `px-4 sm:px-6 md:px-10 py-28 md:py-40`, container `max-w-studio`.
- Motion easing everywhere: `[0.16, 1, 0.3, 1]` (matches `--ease-studio`).
- Corner marks on hero/imagery: `reg-corners` utility.
- Images: `<img loading="lazy" className="h-full w-full object-cover">` inside `relative overflow-hidden` parent. No `next/image`.
- Links: plain `<a href>` until the target route exists; then swap to `@tanstack/react-router` `Link to`.
- Every new route needs `Route.head()` with its own `title`, `description`, `og:title`, `og:description`. Do NOT add `og:image` on `__root.tsx`.

## Phase 2 — NEXT (start here in the new chat)

### Prompt to paste in the new chat
> ادامه بده از فایل `HANDOFF.md`. مرحله ۲: صفحه‌های **About** و **Services** را با همان کیفیت مرحله ۱ (Zaha Hadid-level، سینمایی، دقیق) بساز. هیچ فایل موجودی را بازنویسی نکن مگر برای افزودن داده جدید به `src/lib/data.ts`. در پایان مرحله فایل `HANDOFF.md` را برای مرحله ۳ به‌روزرسانی کن.

### About page (`src/routes/about.tsx`)
Sections in order (all reg-corners / brand tokens / Lenis-friendly):
1. Manifesto hero — large display title, mono kicker, quiet subhead.
2. Studio philosophy — 2-col: aged black-and-white image + long-form essay.
3. Timeline — vertical rail (2011 → 2026) with milestones (award dates, offices, notable projects).
4. Principals — 3–4 partners with portrait, name, role, short bio, credentials.
5. Awards & press — mono list with year, title, publisher/jury.
6. Offices — city list (Marbella HQ, Dubai, Milan, Kyoto) with address + hours mono block.
7. Reuse `CTASection`.

### Services page (`src/routes/services.tsx`)
1. Hero with mono kicker "Services" + display title.
2. Full 6-service list from `data.ts` rendered as large numbered blocks (id `01…06`) with 2-col: number+title / description+deliverables list.
3. Process — 4 stages (Discovery, Concept, Development, Delivery) as horizontal stepper on desktop / vertical on mobile.
4. Capabilities matrix — table of typologies × service (Residential, Commercial, Interior, Landscape, Renovation, Urban).
5. Engagement models — 3 glass cards (Studio Retainer, Project-based, Advisory).
6. Reuse `CTASection`.

Add to `src/lib/data.ts` in Phase 2:
- `timeline: { year, title, description }[]`
- `principals: { name, role, bio, image, credentials[] }[]`
- `awards: { year, title, publisher }[]`
- `offices: { city, address, phone, hours }[]`
- `processSteps: { id, title, description, deliverables[] }[]`
- `serviceDetails: extend each service with { deliverables[], typologies[], leadTimeWeeks }`

## Phase 3 — Portfolio + Project Detail
- `src/routes/portfolio.tsx` — filter chips (All/Residential/Commercial/Interior/Landscape/Hospitality), masonry grid, staggered reveal.
- `src/routes/projects.$id.tsx` — cinematic project page (full-bleed hero, program table, gallery, materials palette, credits, next-project link).

## Phase 4 — Journal + Contact
- `src/routes/blog.tsx` + `src/routes/blog.$slug.tsx` (editorial typography).
- `src/routes/contact.tsx` — brand-styled form. When adding, enable **Lovable Cloud** and create `inquiries` table + `submit_inquiry` server function.

## Phase 5 — Polish
- `src/routes/sitemap[.]xml.ts` + `public/robots.txt`.
- Per-route hero images via `imagegen` (brand-consistent, replace Unsplash).
- Playwright pass on every route + a11y audit.

## Files inventory (Phase 1)
```
src/
  styles.css                              (design system)
  routes/
    __root.tsx                            (shell + SEO + JSON-LD)
    index.tsx                             (Home)
  lib/data.ts                             (content)
  components/
    layout/{Navbar,Footer,LoadingScreen,SmoothScrollProvider}.tsx
    ui/MagneticButton.tsx
    home/{Hero,AboutTeaser,Services,FeaturedProjects,Stats,Testimonials,CTASection,ScrollIndicator}.tsx
```
