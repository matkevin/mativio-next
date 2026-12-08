"use client";
import { ThemeProvider as NextThemes } from "next-themes";
import type { ComponentProps } from "react";

/** Light by default; the visitor's choice is remembered on their device only (as on the current site). */
export function ThemeProvider(props: ComponentProps<typeof NextThemes>) {
  return <NextThemes attribute="class" defaultTheme="light" enableSystem={false} storageKey="mativio-theme" disableTransitionOnChange {...props} />;
}
