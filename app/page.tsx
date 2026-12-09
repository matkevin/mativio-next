import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { AvailableCard } from "@/components/available-card";
import { ListingCarousel } from "@/components/listing-carousel";
import { PropertyCard } from "@/components/property-card";
import { GUIDE, HOMES, LOCALITIES } from "@/lib/data";
import { byRelevance } from "@/lib/format";
import { Photo } from "@/components/photo";
import { NearbyIcons } from "@/components/highlight-icons";

export default function HomePage() {
  const now = HOMES.filter((h) => h.status === "now").sort(byRelevance);
  const others = HOMES.filter((h) => h.status !== "now").sort(byRelevance);
  return (
    <>
      {/* Hero */}
      <section className="grid items-center gap-8 pb-10 pt-6 md:grid-cols-[.85fr_1.15fr] md:gap-12 lg:pt-10">
        <div>
          <h1 className="max-w-[12ch] text-[clamp(44px,6vw,88px)]">Homes for rent in North Bengaluru</h1>
          <p className="mt-5 max-w-[36ch] text-[clamp(17px,1.5vw,21px)] leading-relaxed">We’re a Bengaluru family renting out homes we own. See what’s available and arrange a viewing directly with us.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
            <a href="#available" className="btn-gold inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 font-medium shadow-[0_8px_20px_rgba(169,135,79,.28)]">See available homes <ArrowRight className="size-4" /></a>
            <a href="#story" className="self-center border-b border-brand py-2 font-medium">Meet the owners</a>
          </div>
        </div>
        <figure className="relative -mx-[clamp(16px,4vw,80px)] md:mx-0">
          <Photo name="hero_light" priority alt="Representative image of a residential building among trees" className="aspect-[5/4] w-full object-cover [mask-image:linear-gradient(180deg,transparent,#000_8%,#000_92%,transparent)] md:aspect-[4/3] md:rounded-[28px] md:[mask-image:none]" style={{ objectPosition: "center 62%" }} />
          <figcaption className="absolute bottom-4 right-4 rounded-full border bg-card/90 px-3 py-1 text-xs shadow">Representative image · real photos coming soon</figcaption>
        </figure>
      </section>

      {/* Available now */}
      <section id="available" aria-labelledby="availH" className="scroll-mt-24 py-12">
        <h2 id="availH" className="section-title mb-8">Available now</h2>
        {now.length ? (
          <div className="grid gap-6">{now.map((h) => <AvailableCard key={h.id} home={h} />)}</div>
        ) : (
          <div className="rounded-3xl border border-dashed p-10 text-center">
            <p className="font-semibold">Nothing is available to rent right now.</p>
            <p className="mt-2 text-muted-foreground">Our homes are all let or still being built. Tell us what you’re looking for and we’ll message you when a home that fits becomes available.</p>
          </div>
        )}
      </section>

      {/* Our properties */}
      {others.length > 0 && (
        <section aria-labelledby="ourH" className="py-12">
          <h2 id="ourH" className="section-title mb-3">Our properties</h2>
          <p className="mb-8 text-center text-muted-foreground">Homes that are occupied or still being built. Register interest and we’ll tell you when one opens up.</p>
          <ListingCarousel label="Our properties">{others.map((h) => <PropertyCard key={h.id} home={h} compact />)}</ListingCarousel>
          <p className="mt-6 text-center"><Link href="/properties" className="inline-flex items-center gap-2 font-medium text-brand">View all properties <ArrowRight className="size-4" /></Link></p>
        </section>
      )}

      {/* Neighbourhoods — Icon Link Card pattern (21st.dev https://21st.dev/@cnippet-dev/components/v-card-14) */}
      <section aria-labelledby="nbhH" className="py-12">
        <h2 id="nbhH" className="section-title mb-3">Neighbourhoods</h2>
        <p className="mb-8 text-center text-muted-foreground">Explore Devasandra near New BEL Road, Coffee Board Layout, and Kempapura in Hebbal.</p>
        <div className="grid gap-5 lg:grid-cols-3">
          {LOCALITIES.map((l) => (
            <Link key={l.id} href={`/localities/${l.id}`} className="flex flex-col gap-3 rounded-3xl border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1">
              <span className="grid size-11 place-items-center rounded-full bg-brand/10 text-brand"><MapPin className="size-5" /></span>
              <h3 className="text-[28px]">{l.name}</h3>
              <p className="text-muted-foreground">{l.fact}</p>
              <NearbyIcons sections={GUIDE[l.id] ?? []} className="pt-1" />
              <span className="mt-auto inline-flex items-center gap-2 pt-1 text-sm font-medium text-brand">Explore {l.name} <ArrowRight className="size-4" /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Our story — Split Content Section pattern (21st.dev https://21st.dev/@felipemenezes098/components/content-06) */}
      <section id="story" aria-labelledby="storyH" className="grid scroll-mt-24 items-center gap-8 py-12 md:grid-cols-2">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 id="storyH" className="mt-3 text-[clamp(32px,3.4vw,48px)]">Owned and looked after by our family</h2>
          <p className="mt-4 max-w-[52ch] leading-relaxed">We own the properties listed here and look after them ourselves. When you ask about a home or request a viewing, you’ll speak directly with our family.</p>
        </div>
        <figure className="relative overflow-hidden rounded-[28px]">
          <Photo name="story_l" alt="Representative image of a residential building" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="absolute bottom-4 right-4 rounded-full border bg-card/90 px-3 py-1 text-xs shadow">Representative image</figcaption>
        </figure>
      </section>
    </>
  );
}
