"use client";
// Adapted from 21st.dev "Gallery Grid with Lightbox" (UI TripleD) —
// https://21st.dev/@moumensoliman/components/gallery-grid-block-shadcnui (id 10596).
// Manek changes: listing photos and categories; lightbox rebuilt on shadcn Dialog (Esc closes, focus trapped and
// returned), arrow keys, captions, "Representative image" note, whole-photo mode, reduced motion.
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PHOTO_CONFIRMED, PHOTO_WHOLE } from "@/lib/data";
import { photoLocal, photoUrl } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Photo } from "@/components/photo";

export type GalleryPhoto = { name: string; src: string; title: string; category: string };

export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const categories = useMemo(() => ["All", ...new Set(photos.map((p) => p.category))], [photos]);
  const shown = filter === "All" ? photos : photos.filter((p) => p.category === filter);
  const cur = open == null ? null : photos[open];
  const step = (d: number) => setOpen((i) => (i == null ? i : (i + d + photos.length) % photos.length));
  const representative = photos.some((p) => !PHOTO_CONFIRMED.includes(p.name));

  return (
    <section aria-label="Photos">
      {categories.length > 2 && (
        <div role="group" aria-label="Filter photos" className="mb-5 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
              className={cn("h-11 rounded-full border px-4 text-sm", filter === c ? "border-secondary bg-secondary text-secondary-foreground" : "bg-card hover:bg-accent")}>{c}</button>
          ))}
        </div>
      )}
      <motion.ul layout={!reduce} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.li key={p.src} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.94 }} transition={{ duration: 0.25, delay: reduce ? 0 : i * 0.04 }}>
              <button type="button" onClick={() => setOpen(photos.indexOf(p))} aria-label={`Open ${p.title}`} aria-haspopup="dialog"
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-muted text-left">
                <Photo name={p.name} alt={p.title} loading="lazy" className={cn("h-full w-full transition-transform duration-500 group-hover:scale-[1.05]", PHOTO_WHOLE.includes(p.name) ? "object-contain" : "object-cover")} />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/60 to-transparent p-3 text-white">
                  <span><b className="block text-sm">{p.title}</b><span className="text-xs opacity-90">{p.category}</span></span>
                  <ZoomIn className="size-5 opacity-80" />
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {representative && <p className="mt-3 text-xs text-muted-foreground">Representative images · real photos coming soon</p>}

      <Dialog open={open != null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent showCloseButton className="max-w-[min(92vw,1100px)] gap-3 bg-card p-3 sm:max-w-[min(92vw,1100px)] sm:p-4"
          onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
          {cur && (
            <>
              <div className="relative overflow-hidden rounded-xl bg-muted">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img key={cur.src} src={photoUrl(cur.name, "webp")} alt={cur.title}
                    onError={(e) => { const i = e.currentTarget; if (!i.src.endsWith(".jpg")) i.src = photoLocal(cur.name); }} className="max-h-[74vh] w-full object-contain"
                    initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.2 }} />
                </AnimatePresence>
                {photos.length > 1 && (
                  <>
                    <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow"><ChevronLeft /></button>
                    <button type="button" aria-label="Next photo" onClick={() => step(1)} className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow"><ChevronRight /></button>
                  </>
                )}
              </div>
              <div className="flex items-baseline justify-between gap-3 px-1">
                <DialogTitle className="font-sans text-base font-semibold">{cur.title}</DialogTitle>
                <DialogDescription>{cur.category} · {(open ?? 0) + 1} / {photos.length}</DialogDescription>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
