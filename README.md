# Mativio — Next.js rebuild (preview)

A separate rebuild of [mativio-website](https://github.com/matkevin/mativio-website), the family-owned homes-for-rent site in North Bengaluru, in **Next.js 16, Tailwind CSS 4 and shadcn/ui**, with components mapped from **21st.dev**. The live site is unaffected.

- **Component map and download schedule:** [`docs/21st-component-map.md`](docs/21st-component-map.md)
- **Working rules:** [`CLAUDE.md`](CLAUDE.md)

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export in out/
```

## What's here (milestone 1)

| Page | Notes |
|---|---|
| `/` | Humanised home page: hero with a captioned representative image, **Available now**, Our properties carousel, Neighbourhoods with one verified detail each, Our story |
| `/properties` | All homes as equal-height property cards (search and filters next) |
| `/homes/[id]` | A static page per home: facts, about, amenities, gallery with lightbox, schema.org `RealEstateListing`, per-page metadata |
| `/localities`, `/localities/[id]` | Locality pages with the verified neighbourhood guide and homes |
| `/request` | Placeholder linking to the live site's request form (the real form is milestone 2) |
| `/sitemap.xml` | Generated |

**21st.dev components adapted so far:** [Property Preview Card](https://21st.dev/@shadcnspace/components/card-02) → `components/property-card.tsx`, `components/available-card.tsx`; [Gallery Grid with Lightbox](https://21st.dev/@moumensoliman/components/gallery-grid-block-shadcnui) → `components/photo-gallery.tsx`. **Free shadcn/ui:** carousel, sheet, dialog, and more.

## Next milestones

2. Request-a-viewing form: 21st "Time Slot Picker" + "Phone Input", review step, Supabase insert (Mumbai project), confirmation.
3. Properties search, availability chips with counts, filters (Drawer on phones), sort, grid/list.
4. Header from 21st "Navbar", Editorial hero, footer, empty states, reveal, parallax, sticky phone CTA.
5. Story, Contact, Privacy and Terms pages; QR codes; `/available` links; hosting and preview deploys.
