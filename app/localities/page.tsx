import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { GUIDE, LOCALITIES } from "@/lib/data";
import { NearbyIcons } from "@/components/highlight-icons";

export const metadata: Metadata = { title: "Localities", description: "Devasandra near New BEL Road, Coffee Board Layout and Kempapura in Hebbal, North Bengaluru." };

export default function Localities() {
  return (
    <section className="py-8">
      <h1 className="text-[clamp(40px,4.4vw,64px)]">Localities</h1>
      <p className="mt-2 text-muted-foreground">Explore Devasandra near New BEL Road, Coffee Board Layout, and Kempapura in Hebbal.</p>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {LOCALITIES.map((l) => (
          <Link key={l.id} href={`/localities/${l.id}`} className="flex flex-col gap-3 rounded-3xl border bg-card p-6 shadow-sm hover:-translate-y-1 transition-transform">
            <span className="grid size-11 place-items-center rounded-full bg-brand/10 text-brand"><MapPin className="size-5" /></span>
            <h2 className="text-[28px]">{l.name}</h2>
            <p className="text-muted-foreground">{l.tagline}</p>
            <p className="text-sm">{l.fact}</p>
            <NearbyIcons sections={GUIDE[l.id] ?? []} />
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-brand">Explore {l.name} <ArrowRight className="size-4" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
