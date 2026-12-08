import type { Metadata } from "next";
export const metadata: Metadata = { title: "Request a viewing" };
// The full request form (21st.dev "Time Slot Picker" + "Phone Input", Supabase insert, review step) is the next milestone.
export default function RequestPage() {
  return (
    <section className="mx-auto max-w-xl py-16 text-center">
      <h1 className="text-[clamp(36px,4vw,56px)]">Request a viewing</h1>
      <p className="mt-4 text-muted-foreground">This new version’s request form is still being built. Please use the current site to request a viewing — it reaches our family the same way.</p>
      <a href="https://mativio-website.netlify.app/#book" className="btn-gold mt-8 inline-flex h-12 items-center rounded-full px-8 font-medium">Request a viewing on the current site</a>
    </section>
  );
}
