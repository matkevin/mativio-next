import type { Metadata } from "next";
import { Suspense } from "react";
import { ViewingForm } from "@/components/viewing-form";

export const metadata: Metadata = { title: "Request a viewing", description: "Request a viewing of one of our family’s homes in North Bengaluru, or ask us a question." };

// The form reads ?home= and today's date, so it renders in the browser; the fallback is what the static page holds.
export default function RequestPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-xl py-8"><h1 className="mt-14 text-[clamp(36px,4vw,52px)]">Request a viewing</h1><p className="mt-2 text-muted-foreground">Loading the form…</p></div>}>
      <ViewingForm />
    </Suspense>
  );
}
