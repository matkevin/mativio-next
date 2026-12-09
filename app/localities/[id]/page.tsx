import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bell, MapPin } from "lucide-react";
import { PropertyCard } from "@/components/property-card";
import { GUIDE, LOCALITIES } from "@/lib/data";
import { byRelevance, homesIn } from "@/lib/format";
import { GUIDE_ICON, MiniIcon } from "@/components/highlight-icons";

export const dynamicParams = false;
export function generateStaticParams() { return LOCALITIES.map((l) => ({ id: l.id })); }

export async function generateMetadata({ params }: PageProps<"/localities/[id]">): Promise<Metadata> {
  const { id } = await params;
  const l = LOCALITIES.find((x) => x.id === id);
  return l ? { title: `Homes for rent in ${l.name}, Bengaluru`, description: (l.seo || l.about).slice(0, 300), alternates: { canonical: `/localities/${l.id}/` } } : {};
}

export default async function LocalityPage({ params }: PageProps<"/localities/[id]">) {
  const { id } = await params;
  const l = LOCALITIES.find((x) => x.id === id);
  if (!l) notFound();
  const homes = homesIn(l.name).sort(byRelevance);
  return (
    <article className="py-6">
      <Link href="/localities" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />All localities</Link>
      <p className="eyebrow mt-4">{l.tagline}</p>
      <h1 className="mt-2 text-[clamp(40px,4.4vw,64px)]">{l.name}</h1>
      <p className="mt-2 text-muted-foreground">{l.area}</p>
      <p className="mt-4 max-w-[70ch] text-lg leading-relaxed">{l.about}</p>
      <h2 className="mt-10 text-3xl">Explore the neighbourhood</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(GUIDE[l.id] ?? []).map(([key, title, items]) => (
          <div key={title} className="rounded-3xl border bg-card p-5">
            <h3 className="flex items-center gap-3 font-sans text-base font-semibold"><MiniIcon icon={GUIDE_ICON[key] ?? MapPin} />{title}</h3>
            <ul className="mt-3 grid gap-1.5 text-sm text-muted-foreground">{items.map((i) => <li key={i} className="flex gap-2"><span aria-hidden className="mt-[.55em] size-1 shrink-0 rounded-full bg-brand/60" />{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <h2 className="mt-10 text-3xl">Homes in {l.name}</h2>
      <div className="mt-4 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">{homes.map((h) => <PropertyCard key={h.id} home={h} />)}</div>
      <Link href={`/properties/?alert=${encodeURIComponent(l.name)}#alerts`} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full border border-brand px-6 font-medium"><Bell className="size-4" />Get alerts for {l.name}</Link>
    </article>
  );
}
