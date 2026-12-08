import { STATUS, type Status } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Status colours from the current site (all pass WCAG AA in both themes). */
const TONE: Record<Status, string> = {
  now: "bg-[#4a5a3f] text-[#f2eee5] dark:bg-[#3f5143] dark:text-[#e9f0e4]",
  soon: "bg-[#f1dcb4] text-[#5b4318] dark:bg-[#d9bd8a] dark:text-[#2b2112]",
  let: "bg-[#e3e0da] text-[#4d4f52] dark:bg-[#3a4658] dark:text-[#dfe4ea]",
  build: "bg-[#f3e3c4] text-[#6a4a12] dark:bg-[#7a5a24] dark:text-[#fbefd8]",
  reno: "bg-[#e6dcf0] text-[#4b2d6b] dark:bg-[#5a4670] dark:text-[#f1e9fa]",
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap", TONE[status], className)}>{STATUS[status].label}</span>;
}
