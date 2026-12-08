"use client";
// shadcn/ui Carousel (Embla; 21st.dev https://21st.dev/@shadcn/components/carousel): 3 / 2 / ~1.2 cards per view.
import type { ReactNode } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export function ListingCarousel({ label, children }: { label: string; children: ReactNode[] }) {
  return (
    <Carousel opts={{ align: "start" }} aria-label={label} className="mx-auto w-full">
      <CarouselContent className="-ml-4 pb-2">
        {children.map((c, i) => (
          <CarouselItem key={i} className="basis-[82%] pl-4 sm:basis-1/2 lg:basis-1/3">{c}</CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-4 hidden size-12 border-brand bg-card text-brand sm:flex" />
      <CarouselNext className="-right-4 hidden size-12 border-brand bg-card text-brand sm:flex" />
    </Carousel>
  );
}
