# Manek × 21st.dev — component map

Rebuild of the Manek website (currently static HTML/CSS/JS in `matkevin/mativio-website`) as a separate **Next.js + Tailwind + shadcn/ui** project, using 21st.dev components where they fit. Mapped on 8 Dec 2026.

**Ground rules**
- **Keep the brand.** MK mark, Cormorant Garamond headings, DM Sans body, ivory/navy/gold palette, light and dark themes, humanised copy, "Request a viewing". 21st.dev gives structure and behaviour; **Manek's tokens replace each component's colours and fonts** (21st has no matching theme).
- **Keep the standards.** WCAG 2.2 AA, reduced motion, no invented property facts, "Representative image" labels, Supabase insert-only enquiries.
- **Quota.** 21st.dev free tier allows **2 code downloads a day** (searching is free). **Official shadcn/ui components install free** with `npx shadcn@latest add <name>` and don't use the quota, so they're preferred wherever they do the job.
- **Credit.** Every adapted component keeps a header comment with its 21st.dev URL.

## Map

| # | Manek part | 21st.dev pick (link · id) | Source · usage | Free shadcn base | Plan |
|---|---|---|---|---|---|
| 1 | Header: wordmark that folds on scroll, nav, light/dark switch, "Request a viewing" | [Navbar with Theme Toggle](https://21st.dev/@shadcnui-blocks/components/navbar-02) · 28290 | shadcnui-blocks · 19 installs | `navigation-menu`, `button` | Download (day 2); add the M + ATIVIO fold and tagline in-house |
| 2 | Theme switch (sun/moon pill) | [Theme Toggle](https://21st.dev/@campsite/components/theme-toggle) · 554 | Campsite · 99 installs | `next-themes` + `toggle-group` | Build on the free base; 554 for motion reference |
| 3 | Mobile menu (full-screen navy dialog) | [Drawer – mobile menu](https://21st.dev/@coss.com/components/drawer) · 11444 | coss · 83 installs | `sheet` (free) | Build on `sheet`; 11444 as reference |
| 4 | Home hero: copy, captioned photo, two CTAs | [Editorial Image Hero](https://21st.dev/@felipemenezes098/components/hero-07) · 19077 (alt: [Split Hero](https://21st.dev/@felipemenezes098/components/hero-08) · 19078) | flexnative · 148 installs | — | Download (day 3); keep the caption, lighter fade, leaves |
| 5 | Available now feature card | [Property Preview Card](https://21st.dev/@shadcnspace/components/card-02) · 28203 | shadcnspace · 15 installs | `card`, `badge` | ✅ **Built**: `components/available-card.tsx` |
| 6 | Property card (Properties grid / locality lists) | same · 28203 | — | `card`, `badge`, `button` | ✅ **Built**: `components/property-card.tsx` |
| 7 | Home "Our properties" + locality carousels | [Carousel](https://21st.dev/@shadcn/components/carousel) · 813 | **shadcn/ui** · 1,976 installs | `carousel` (Embla), free | ✅ **Built**: `components/listing-carousel.tsx` (counter to add) |
| 8 | Neighbourhood cards | [Icon Link Card](https://21st.dev/@cnippet-dev/components/v-card-14) · 25350 | cnippet · 3 installs | `card` | Build on `card` (simple); 25350 as reference |
| 9 | Our story split block | [Split Content Section](https://21st.dev/@felipemenezes098/components/content-06) · 28310 | flexnative · 11 installs | — | Download (day 5) or build (simple) |
| 10 | Footer (navy, centred, tagline) | [Footer 7](https://21st.dev/@shadcnblockscom/components/footer-7) · 2223 (alt: [Simple Centered Footer](https://21st.dev/@ln-dev7/components/footer-16) · 26899) | Shadcnblocks · 776 installs | — | Download (day 6) |
| 11 | Properties: availability chips with counts | [Role Filter Chips](https://21st.dev/@cnippet-dev/components/v-toggle-10) · 22213 | cnippet · 43 installs | `toggle-group` | Download (day 4) |
| 12 | Properties: search, selects, sort, grid/list | — | — | `input`, `select`, `toggle-group` | Free shadcn |
| 13 | Mobile filter sheet (half/full snap, drag to close) | [Drawer](https://21st.dev/@wensity/components/drawer) · 31360 (alt: [coss snap points](https://21st.dev/@coss.com/components/drawer) · 11443) | wensity · 128 installs | `drawer` (Vaul, snap points), free | Free `drawer` covers it; 31360 is the current site's reference |
| 14 | Property photos tab: category chips + lightbox | [Gallery Grid with Lightbox](https://21st.dev/@moumensoliman/components/gallery-grid-block-shadcnui) · 10596 | UI TripleD · 108 installs | `dialog` | ✅ **Built**: `components/photo-gallery.tsx` (lightbox on `dialog`: Esc, focus trap and return, arrow keys) |
| 15 | Property hero gallery slider | [Thumbnail image viewer](https://21st.dev/@ibrandify/components/thumbnail-image-viewer) · 37501 | ibrandify · 16 installs | `carousel` | Build on `carousel`; 37501 later if needed |
| 16 | Property tabs (Overview, Photos, 360°, Video, Neighbourhood) | — | — | `tabs` | Free shadcn |
| 17 | Key facts row (size, bathrooms, parking, owner rental) | [Stats Card](https://21st.dev/@ravikatiyar162/components/stats-card-1) · 8321 | individual · 41 installs | — | Build (simple) |
| 18 | Request a viewing: preferred day + time | [Time Slot Picker](https://21st.dev/@klyv-ui/components/time-slot-picker) · 43217 | klyv-ui · 17 installs | — | **Built** (Dec 9) from the live site's port of it, no download needed: `components/time-slot-picker.tsx` |
| 19 | Phone with country code | [Phone Input](https://21st.dev/@preetsuthar17/components/phone-input) · 5193 (alt: [hirael](https://21st.dev/@mohammadshehadeh/components/phone-input) · 26886) | HextaUI · 62 installs | `select` + `input` | Download (day 4); keep India 10-digit rules |
| 20 | Forms (labels, inline errors, review step) | — | — | `form` (react-hook-form + zod), `radio-group`, `textarea` | Free shadcn |
| 21 | Empty states (no available homes, no matches) | [Empty State](https://21st.dev/@serafimcloud/components/empty-state) · 1435 | individual · 844 installs | — | Download (day 6) |
| 22 | Scroll reveal | [Reveal](https://21st.dev/@klyv-ui/components/reveal) · 44216 | klyv-ui · 3 installs | — | Download (day 7); the current site's reveal is inspired by it |
| 23 | Toast ("Link copied") | — | — | `sonner`, free | Free shadcn |
| 24 | Sticky phone "Request a viewing" bar (only while the page button is off screen) | none suitable | — | — | Build in-house (port current logic) |
| 25 | Parallax, botanical leaves, whole-photo fill | none suitable | — | — | Build in-house (port current logic) |
| 26 | Crawlable `/homes/[id]` and `/localities/[id]`, schema.org data, sitemap, `/available` redirects, QR codes | n/a | — | Next.js routes, `generateMetadata`, `sitemap.ts` | Built-in Next.js (replaces the build script) |
| 27 | Enquiries → Supabase (insert-only), Resend alerts | n/a | — | `@supabase/supabase-js` | Port as-is (same Mumbai project) |

## Download schedule (2 a day)

| Day | Components |
|---|---|
| 1 (8 Dec) | ✅ Property Preview Card (28203) · ✅ Gallery Grid with Lightbox (10596) |
| 2 | Time Slot Picker (43217) · Navbar with Theme Toggle (28290) |
| 3 | Editorial Image Hero (19077) · Drawer, wensity (31360) |
| 4 | Role Filter Chips (22213) · Phone Input (5193) |
| 5 | Split Content Section (28310) · Icon Link Card (25350) |
| 6 | Empty State (1435) · Footer 7 (2223) |
| 7 | Reveal (44216) · Thumbnail image viewer (37501) |

Everything else uses free official shadcn/ui components or is built in-house. The site is usable after days 2–3; later downloads refine sections already built in the same style.
