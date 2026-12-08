"use client";
// Header: folding wordmark, nav, theme switch, "Request a viewing"; phone menu in a Sheet.
// Reference: 21st.dev "Navbar with Theme Toggle" (shadcnui-blocks) https://21st.dev/@shadcnui-blocks/components/navbar-02 (download scheduled)
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { Wordmark } from "@/components/wordmark";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/localities", label: "Localities" },
  { href: "/#story", label: "Our Story" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [folded, setFolded] = useState(false);
  const path = usePathname();
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setFolded((f) => (window.scrollY > 80 ? true : window.scrollY < 16 ? false : f))); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const current = (href: string) => (href === "/" ? path === "/" : !href.includes("#") && path.startsWith(href));

  return (
    <header className={cn("sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500", folded && "bg-background/85 shadow-[0_1px_0_var(--border)] backdrop-blur-md")}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2">Skip to content</a>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-[clamp(16px,4vw,80px)] lg:h-[84px]">
        <Link href="/" aria-label="Mativio home" className="flex items-center">
          <Wordmark folded={folded} />
          <span aria-hidden className={cn("ml-5 hidden border-l border-brand pl-5 text-xs tracking-[.3em] text-brand transition-opacity duration-500 min-[1366px]:inline", folded && "opacity-0")}>LAND · LIVING · LEGACY</span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href) ? "page" : undefined} className="relative py-2 text-[15px] hover:text-brand aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:-bottom-0.5 aria-[current=page]:after:h-px aria-[current=page]:after:bg-brand">{n.label}</Link>
          ))}
        </nav>
        <ThemeToggle className="ml-auto hidden lg:ml-0 lg:flex" />
        <Link href="/request" className="btn-gold hidden h-11 items-center gap-2 rounded-full px-5 text-[15px] font-medium shadow-[0_8px_20px_rgba(169,135,79,.28)] lg:inline-flex">Request a viewing</Link>
        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <ThemeToggle compact />
          <Sheet>
            <SheetTrigger render={<button type="button" aria-label="Open menu" className="grid size-11 place-items-center rounded-full hover:bg-accent" />}>
              <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full border-0 bg-navy p-6 text-ivory sm:max-w-none">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Wordmark className="text-ivory" />
              <nav aria-label="Mobile" className="mt-6 flex flex-col">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href} className="border-b border-white/10 py-4 text-lg">{n.label}</Link>
                ))}
                <Link href="/request" className="flex items-center gap-3 border-b border-white/10 py-4 text-lg"><CalendarDays className="size-5" />Request a viewing</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
