"use client";
// Sun/moon pill, as on the current site. Reference: 21st.dev "Theme Toggle" (Campsite) https://21st.dev/@campsite/components/theme-toggle
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className, compact = false }: { className?: string; compact?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  // true only in the browser, so the server render and first client render match
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";
  const item = "grid size-9 place-items-center rounded-full transition-colors";
  if (compact)
    return (
      <button type="button" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setTheme(dark ? "light" : "dark")}
        className={cn("grid size-11 place-items-center rounded-full border bg-card/80 text-brand shadow-sm", className)}>
        {dark ? <Moon className="size-5" /> : <Sun className="size-5" />}
      </button>
    );
  return (
    <div role="group" aria-label="Colour theme" className={cn("flex items-center gap-1 rounded-full border bg-card/80 p-1", className)}>
      <button type="button" aria-label="Light theme" aria-pressed={!dark} onClick={() => setTheme("light")} className={cn(item, !dark ? "btn-gold text-white" : "text-muted-foreground hover:text-foreground")}>
        <Sun className="size-4" />
      </button>
      <button type="button" aria-label="Dark theme" aria-pressed={dark} onClick={() => setTheme("dark")} className={cn(item, dark ? "btn-gold text-navy" : "text-muted-foreground hover:text-foreground")}>
        <Moon className="size-4" />
      </button>
    </div>
  );
}
