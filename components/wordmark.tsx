import { cn } from "@/lib/utils";

/** The MK mark as the "M" of MATIVIO. `folded` collapses "ATIVIO" to the exact letter width (grid 1fr → 0fr). */
export function Wordmark({ folded = false, className }: { folded?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center font-heading text-[clamp(26px,2.4vw,34px)] tracking-[.12em] text-foreground", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/logo.png" alt="" className={cn("h-[1.25em] w-auto transition-all duration-700", folded && "h-[1.1em]")} />
      <span aria-hidden className={cn("grid transition-[grid-template-columns,opacity] duration-700 ease-[cubic-bezier(.4,0,.2,1)]", folded ? "grid-cols-[0fr] opacity-0" : "grid-cols-[1fr] opacity-100")}>
        <span className="overflow-hidden whitespace-nowrap">ATIVIO</span>
      </span>
    </span>
  );
}
