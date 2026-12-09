import type { Metadata } from "next";
import { Suspense } from "react";
import { AlertForm, AlertFormFromUrl } from "@/components/alert-form";
import { PropertyCard } from "@/components/property-card";
import { HOMES } from "@/lib/data";
import { byRelevance } from "@/lib/format";

export const metadata: Metadata = { title: "Our properties", description: "Family-owned homes for rent in Devasandra, Coffee Board Layout and Kempapura, Hebbal, Bengaluru." };

export default function PropertiesPage() {
  const homes = [...HOMES].sort(byRelevance);
  return (
    <section className="py-8">
      <h1 className="text-[clamp(40px,4.4vw,64px)]">Our properties</h1>
      <p className="mt-2 text-muted-foreground">Browse our residential homes in Bengaluru. {homes.length} properties.</p>
      {/* Search, availability chips (21st "Role Filter Chips"), filters (shadcn Drawer on phones) and sort come next. */}
      <div className="mt-8 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {homes.map((h) => <PropertyCard key={h.id} home={h} />)}
      </div>
      <Suspense fallback={<AlertForm />}><AlertFormFromUrl /></Suspense>
    </section>
  );
}
