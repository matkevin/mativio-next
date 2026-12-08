# CLAUDE.md — mativio-next

A **separate rebuild** of the Mativio website (family-owned homes for rent in North Bengaluru) in **Next.js 16 + Tailwind CSS 4 + shadcn/ui (base-nova, Base UI)**, using 21st.dev components where they fit. The live site stays in `matkevin/mativio-website` (static HTML on Netlify) and is **not** touched from here.

Read `AGENTS.md` (Next.js 16 has breaking changes; its docs are in `node_modules/next/dist/docs/`), then `docs/21st-component-map.md`.

## Rules (carried over from the live site)

1. **Owner approves everything.** Work on `review/*` branches and open PRs. Never merge without the owner's explicit OK.
2. **Keep the brand.** MK mark as the "M" of MATIVIO; Cormorant Garamond headings, DM Sans body; ivory/navy/gold; light (default) and dark themes; "Land · Living · Legacy" only with the brand (header and footer). 21st.dev components give structure; **always restyle them with our tokens** (`app/globals.css`).
3. **Humanised copy.** First person, family voice. Say **"Request a viewing"**, never "Book": times are preferences until the family confirms.
4. **Never invent property facts.** Data lives in `lib/data.ts` (ported from the live site). Unknown values show "TBC"; rent `null` shows "Price on request". No distances.
5. **Honest photos.** All current photos are representative placeholders. Label them ("Representative image"). Use `PHOTO_CONFIRMED` for real photos, and `PHOTO_WHOLE` for renders shown whole.
6. **Accessibility: WCAG 2.2 AA.** One H1 per page, labelled fields, 44 px targets, dialogs trap and return focus (use shadcn `dialog`/`sheet`), reduced motion respected.
7. **No secrets.** The Supabase publishable key is fine in `lib/data.ts`. Never the secret/service_role key, the Resend key or tokens.
8. **Test mode.** `robots: noindex` in `app/layout.tsx` until the owner says launch.
9. **21st.dev:** free tier = **2 code downloads a day** (search is free). Follow the schedule in `docs/21st-component-map.md`. Prefer free official shadcn components (`npx shadcn@latest add …`). Every adapted component keeps a header comment with its 21st.dev URL.

## Build

- `npm run dev` · `npm run build` (static export to `out/`) · `npm run lint`
- Tailwind runs through the Turbopack loader configured in `next.config.ts`. Keep that rule when editing the config.
- `components/ui/**` is vendored shadcn and excluded from lint. Refresh it with `npx shadcn add`.
