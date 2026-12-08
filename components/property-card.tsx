// Adapted from 21st.dev "Property Preview Card" (shadcnspace) — https://21st.dev/@shadcnspace/components/card-02 (id 28203).
// Mativio changes: real listing data, status badge + furnishing, ₹ rent / "Price on request", Bathrooms·Parking·Owner rental facts,
// status-based action, softer hover (4% zoom, no darkening), equal-height cards, whole-photo mode for renders (PHOTO_WHOLE).
import Link from "next/link";
import { Bath, Car, KeyRound, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { PHOTO_WHOLE, type Home } from "@/lib/data";
import { photoUrl, primaryAction, tbc } from "@/lib/format";
import { cn } from "@/lib/utils";

export function PropertyCard({ home, compact = false }: { home: Home; compact?: boolean }) {
  const [light, dark] = home.card;
  const whole = PHOTO_WHOLE.includes(light);
  const action = primaryAction(home);
  return (
    <Card className="group relative flex h-full flex-col gap-0 overflow-hidden rounded-3xl border bg-card py-0 shadow-[0_14px_34px_rgba(93,70,35,.10)] transition-transform duration-300 hover:-translate-y-1">
      <Link href={`/homes/${home.id}`} aria-label={home.title} className={cn("relative block overflow-hidden", compact ? "aspect-[16/9]" : "aspect-[16/10]", whole && "bg-muted")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoUrl(light)} alt={home.title} loading="lazy" className={cn("h-full w-full transition-transform duration-500 group-hover:scale-[1.04] dark:hidden", whole ? "object-contain" : "object-cover")} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoUrl(dark)} alt="" loading="lazy" className={cn("hidden h-full w-full transition-transform duration-500 group-hover:scale-[1.04] dark:block", whole ? "object-contain" : "object-cover")} />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <StatusBadge status={home.status} />
          <span className="text-xs text-muted-foreground">{tbc(home.furn)}</span>
        </div>
        <h3 className="font-sans text-lg font-semibold leading-snug tracking-[-.005em]">
          <Link href={`/homes/${home.id}`} className="hover:text-brand">{home.title}</Link>
        </h3>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4" />{home.area}</p>
        <p className="mt-1 text-2xl font-semibold">
          {home.rent == null ? <span className="text-lg">Price on request</span> : <>{home.fromPrice && <small className="text-sm font-normal">From </small>}₹{home.rent.toLocaleString("en-IN")}<small className="ml-1 text-sm font-normal text-muted-foreground">/ month</small></>}
        </p>
        <dl className="mt-auto grid grid-cols-3 border-t pt-4 text-center">
          {[[Bath, tbc(home.baths), "Bathrooms*"], [Car, tbc(home.parking), "Parking"], [KeyRound, "Direct", "Owner rental"]].map(([Icon, v, k], i) => {
            const I = Icon as typeof Bath;
            return (
              <div key={i} className={cn("flex flex-col items-center gap-1", i < 2 && "border-e")}>
                <I className="size-5 text-brand" strokeWidth={1.5} />
                <dd className="text-sm font-semibold">{v as string}</dd>
                <dt className="text-xs text-muted-foreground">{k as string}</dt>
              </div>
            );
          })}
        </dl>
        {!compact && (
          <div className="mt-3 grid gap-2">
            <Link href={`/homes/${home.id}`} className="inline-flex h-12 items-center justify-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground">View property details</Link>
            <Link href={action.href} className="inline-flex h-12 items-center justify-center rounded-full border border-brand text-sm font-medium hover:bg-accent">{action.label}</Link>
          </div>
        )}
      </div>
    </Card>
  );
}
