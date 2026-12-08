// Wide "Available now" variant of the property card (same 21st.dev base as property-card.tsx).
import Link from "next/link";
import { CalendarDays, Home as HomeIcon, MapPin } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { PHOTO_CONFIRMED, type Home } from "@/lib/data";
import { photoName, photoUrl, rentText, tbc } from "@/lib/format";

export function AvailableCard({ home }: { home: Home }) {
  const real = [home.card[0], ...home.photos.map(photoName)].find((n) => PHOTO_CONFIRMED.includes(n));
  return (
    <article className="grid overflow-hidden rounded-3xl border bg-card shadow-[0_14px_34px_rgba(93,70,35,.10)] md:grid-cols-[1.1fr_1fr]">
      <Link href={`/homes/${home.id}`} aria-label={home.title} className="relative block min-h-[260px] bg-muted md:min-h-[340px]">
        {real ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoUrl(real)} alt={home.title} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <span className="absolute inset-0 grid place-content-center justify-items-center gap-2 border-b border-dashed p-8 text-center text-muted-foreground md:border-b-0 md:border-e">
            <HomeIcon className="size-10 text-brand" strokeWidth={1.2} />
            <b className="font-heading text-2xl font-medium text-foreground">Photos of this home are coming soon</b>
            <span className="max-w-[30ch] text-sm">Ask us for recent photos, or request a viewing.</span>
          </span>
        )}
      </Link>
      <div className="flex flex-col items-start gap-3 p-6 sm:p-8">
        <StatusBadge status={home.status} />
        <h3 className="text-[clamp(28px,2.6vw,34px)]"><Link href={`/homes/${home.id}`}>{home.title}</Link></h3>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4" />{home.area}</p>
        <p className="text-2xl font-semibold">{rentText(home)}</p>
        <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-3 border-t pt-4">
          {[["Size", home.bhk], ["Furnishing", tbc(home.furn)], ["Parking", tbc(home.parking)], ...(home.units ? [["Units", home.units]] : [])].map(([k, v]) => (
            <div key={k}><dt className="text-xs text-muted-foreground">{k}</dt><dd className="font-semibold">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-2 flex w-full flex-wrap gap-3">
          <Link href={`/request?home=${home.id}`} className="btn-gold inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 font-medium sm:flex-none"><CalendarDays className="size-4" />Request a viewing</Link>
          <Link href={`/homes/${home.id}`} className="inline-flex h-12 flex-1 items-center justify-center rounded-full border border-brand px-6 font-medium hover:bg-accent sm:flex-none">View details</Link>
        </div>
      </div>
    </article>
  );
}
