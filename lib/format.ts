import { ASSETS, HOMES, LOCALITIES, PHOTO_META, STATUS, type Home, type PhotoRef, type Status } from "./data";

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const tbc = (v: string | number | null | undefined) => (v == null || v === "" ? "TBC" : String(v));
export const rentText = (h: Home) => (h.rent == null ? "Price on request" : `${h.fromPrice ? "From " : ""}${inr(h.rent)} / month`);
export const photoName = (p: PhotoRef) => (typeof p === "string" ? p : p.f);
/** Supabase-hosted photo (jpg or a smaller webp copy). */
export const photoUrl = (n: string, ext: "jpg" | "webp" = "jpg") => `${ASSETS}/photos/${n}.${ext}`;
/** The same photo bundled with the site, used if Supabase can't be reached. */
export const photoLocal = (n: string) => `/assets/photos/${n}.jpg`;
export const photosOf = (h: Home) =>
  h.photos.map((p, i) => {
    const o = typeof p === "string" ? { f: p } : p;
    const m = PHOTO_META[o.f] ?? [];
    return { name: o.f, src: photoUrl(o.f), title: o.title ?? m[0] ?? `Photo ${i + 1}`, category: o.cat ?? m[1] ?? "Photos" };
  });
export const statusLabel = (s: Status) => STATUS[s].label;
export const localityOf = (h: Home) => LOCALITIES.find((l) => l.name === h.name);
export const homesIn = (name: string) => HOMES.filter((h) => h.name === name);

/** Relevance: available now → soon → renovation → construction → occupied; then featured, then newest. */
const RANK: Record<Status, number> = { now: 0, soon: 1, reno: 2, build: 3, let: 9 };
export const byRelevance = (a: Home, b: Home) =>
  RANK[a.status] - RANK[b.status] || Number(!!b.featured) - Number(!!a.featured) || recency(b) - recency(a);
/** Newest first: a listed date (YYYY-MM-DD) wins; otherwise the numeric "added" order. */
const recency = (h: Home) => (h.listed ? Date.parse(h.listed) / 864e5 : 0) + Number(h.added ?? 0);

/** Primary action by status: requests, never bookings, until the owner confirms. */
export const primaryAction = (h: Home) =>
  h.status === "now"
    ? { label: "Request a viewing", href: `/request?home=${h.id}` }
    : { label: h.status === "let" ? "Notify me" : "Register interest", href: `/homes/${h.id}#notify` };
