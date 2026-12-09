// Mini line icons (lucide, the set already used across the site) for neighbourhood guide sections and home highlights.
import { Bath, BedDouble, Bike, Building2, Bus, Car, Cctv, Check, Droplets, Fence, GraduationCap, KeyRound, ShoppingBag, Sparkles, Stethoscope, Toilet, Trees, UtensilsCrossed, Zap, type LucideIcon } from "lucide-react";
import type { GuideSection } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Icon for a GUIDE section key (from the live site's data). */
export const GUIDE_ICON: Record<string, LucideIcon> = { cap: GraduationCap, plus: Stethoscope, bus: Bus, cart: ShoppingBag, sprout: Trees, bldg: Building2 };

/** Icon for an amenity / highlight label. Order matters: the first match wins. */
const AMENITY: [RegExp, LucideIcon][] = [
  [/bike/i, Bike], [/parking/i, Car], [/bath/i, Bath], [/toilet|\bwc\b/i, Toilet], [/balcon/i, Fence], [/power/i, Zap],
  [/water/i, Droplets], [/cctv/i, Cctv], [/dining|meal|food/i, UtensilsCrossed], [/rooms?\b|bhk|\bhk\b/i, BedDouble],
  [/new building/i, Sparkles], [/whole unit|leased/i, KeyRound],
];
export const amenityIcon = (label: string): LucideIcon => AMENITY.find(([re]) => re.test(label))?.[1] ?? Check;

/** Round tinted mini icon, decorative (the text beside it carries the meaning). */
export function MiniIcon({ icon: Icon, className, size = "md" }: { icon: LucideIcon; className?: string; size?: "sm" | "md" }) {
  return (
    <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-full bg-brand/10 text-brand", size === "sm" ? "size-7" : "size-10", className)}>
      <Icon className={size === "sm" ? "size-3.5" : "size-[18px]"} strokeWidth={1.75} />
    </span>
  );
}

/** "What's nearby" row for a locality card: one mini icon + short label per guide section. */
export function NearbyIcons({ sections, className }: { sections: GuideSection[]; className?: string }) {
  if (!sections.length) return null;
  return (
    <ul aria-label="What's nearby" className={cn("flex flex-wrap gap-x-3 gap-y-2", className)}>
      {sections.map(([key, title]) => (
        <li key={title} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MiniIcon icon={GUIDE_ICON[key] ?? Check} size="sm" />{title.split(" and ")[0]}
        </li>
      ))}
    </ul>
  );
}
