import Link from "next/link";
import { CONTACT } from "@/lib/data";
import { Wordmark } from "@/components/wordmark";
import { PRIVACY_URL } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-24 rounded-t-[32px] bg-navy text-ivory">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-[clamp(16px,4vw,80px)] py-12 text-center md:grid-cols-[auto_1fr_auto] md:items-center md:text-left">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <Wordmark className="text-ivory" />
          <span className="text-xs tracking-[.3em] text-gold">LAND · LIVING · LEGACY</span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <Link href="/properties" className="py-2 hover:text-gold">Properties</Link>
          <Link href="/localities" className="py-2 hover:text-gold">Localities</Link>
          <Link href="/request" className="py-2 hover:text-gold">Request a viewing</Link>
          <a href={PRIVACY_URL} className="py-2 hover:text-gold">Privacy</a>
          <a href="https://mativio-website.netlify.app/#terms" className="py-2 hover:text-gold">Terms</a>
        </nav>
        <p className="text-sm text-ivory/80">
          {CONTACT.phone || CONTACT.email ? [CONTACT.phone, CONTACT.email].filter(Boolean).join(" · ") : "Phone and email to be added"}<br />© {new Date().getFullYear()} Manek · {CONTACT.address || "Bengaluru"}
        </p>
      </div>
    </footer>
  );
}
