import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bath, Car, ExternalLink, KeyRound, MapPin, Ruler } from "lucide-react";
import { PhotoGallery } from "@/components/photo-gallery";
import { StatusBadge } from "@/components/status-badge";
import { HOMES, SITE } from "@/lib/data";
import { localityOf, photoName, photosOf, photoUrl, primaryAction, rentText, statusLabel, tbc } from "@/lib/format";
import { MiniIcon, amenityIcon } from "@/components/highlight-icons";
import { NotifyForm } from "@/components/notify-form";

export const dynamicParams = false;
export function generateStaticParams() { return HOMES.map((h) => ({ id: h.id })); }

export async function generateMetadata({ params }: PageProps<"/homes/[id]">): Promise<Metadata> {
  const { id } = await params;
  const h = HOMES.find((x) => x.id === id);
  if (!h) return {};
  const title = `${h.title} · ${h.bhk} for rent · ${h.rent == null ? "Price on request" : `₹${h.rent.toLocaleString("en-IN")}/month`}`;
  const description = `${statusLabel(h.status)}. ${h.seo || h.about}`.slice(0, 300);
  return { title, description, alternates: { canonical: `/homes/${h.id}/` }, openGraph: { title, description, images: [photoUrl(h.card[0])], url: `/homes/${h.id}/` } };
}

export default async function HomeDetail({ params }: PageProps<"/homes/[id]">) {
  const { id } = await params;
  const h = HOMES.find((x) => x.id === id);
  if (!h) notFound();
  const loc = localityOf(h);
  const action = primaryAction(h);
  const photos = photosOf(h);
  const jsonld = {
    "@context": "https://schema.org", "@type": "RealEstateListing", name: h.title, url: `${SITE}/homes/${h.id}/`, description: h.about,
    image: photos.map((p) => p.src),
    offers: { "@type": "Offer", priceCurrency: "INR", ...(h.rent != null ? { price: h.rent, priceSpecification: { "@type": "UnitPriceSpecification", price: h.rent, priceCurrency: "INR", unitCode: "MON" } } : {}),
      availability: { now: "https://schema.org/InStock", soon: "https://schema.org/PreOrder", reno: "https://schema.org/PreOrder", build: "https://schema.org/PreOrder", let: "https://schema.org/OutOfStock" }[h.status] },
    mainEntity: { "@type": h.type === "Hostel" ? "Accommodation" : "Apartment", name: h.title, address: { "@type": "PostalAddress", streetAddress: h.addr || h.area, addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" }, amenityFeature: h.amen.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })) },
  };
  return (
    <article className="py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld).replace(/</g, "\\u003c") }} />
      <Link href="/properties" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Back to properties</Link>
      <header className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[clamp(36px,4.4vw,64px)]">{h.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-muted-foreground"><MapPin className="size-4" />{h.addr || h.area}</p>
          <StatusBadge status={h.status} className="mt-3" />
        </div>
        <p className="text-3xl font-semibold text-brand">{rentText(h)}</p>
      </header>
      <dl className="mt-6 grid grid-cols-2 gap-4 rounded-3xl border bg-card p-5 sm:grid-cols-4">
        {[[Ruler, h.bhk, "Size"], [Bath, tbc(h.baths), "Bathrooms*"], [Car, tbc(h.parking), "Parking"], [KeyRound, "Direct", "Owner rental"]].map(([I, v, k], i) => {
          const Icon = I as typeof Ruler;
          return <div key={i} className="flex flex-col items-center gap-1 text-center"><Icon className="size-5 text-brand" strokeWidth={1.5} /><dd className="font-semibold">{v as string}</dd><dt className="text-xs text-muted-foreground">{k as string}</dt></div>;
        })}
      </dl>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-3xl">About this home</h2>
          <p className="mt-3 leading-relaxed">{h.about}</p>
          {h.status !== "now" && <div className="mt-8"><NotifyForm home={h} /></div>}
          <h2 className="mt-8 text-3xl">Photos</h2>
          <div className="mt-4"><PhotoGallery photos={photos} /></div>
        </div>
        <aside className="h-fit rounded-3xl border bg-card p-6 lg:sticky lg:top-28">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
            {[["Monthly rent", h.rent == null ? "Price on request" : `₹${h.rent.toLocaleString("en-IN")}`], ["Security deposit", h.deposit], ["Availability", statusLabel(h.status)], ["Property type", h.type], ["Units", h.units], ["Furnishing", tbc(h.furn)], ["Parking", tbc(h.parking)], ["Rental", "Direct from the owner"]].filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="contents"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
          {h.amen.length > 0 && (
            <>
              <h3 className="mt-6 font-sans text-sm font-semibold">Highlights</h3>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5">
                {h.amen.map((a) => <li key={a} className="flex items-center gap-2.5 text-sm"><MiniIcon icon={amenityIcon(a)} size="sm" />{a}</li>)}
              </ul>
            </>
          )}
          <div className="mt-6 grid gap-2">
            <Link href={action.href} className="btn-gold inline-flex h-12 items-center justify-center rounded-full font-medium">{action.label}</Link>
            {h.map && <a href={h.map} target="_blank" rel="noopener" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-brand font-medium">Open in Google Maps <ExternalLink className="size-4" /></a>}
            {loc && <Link href={`/localities/${loc.id}`} className="py-2 text-center text-sm text-brand">About {loc.name}</Link>}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">*Details marked TBC are being confirmed.</p>
        </aside>
      </div>
      <span hidden>{photoName(h.card[0])}</span>
    </article>
  );
}
