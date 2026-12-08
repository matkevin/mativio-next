import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Toaster } from "@/components/ui/sonner";
import { SITE } from "@/lib/data";
import "./globals.css";

const heading = Cormorant_Garamond({ variable: "--font-heading", subsets: ["latin"], weight: ["500", "600"], display: "swap" });
const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Mativio — Homes for rent in North Bengaluru", template: "%s · Mativio" },
  description: "We’re a Bengaluru family renting out homes we own in Devasandra, Coffee Board Layout and Kempapura, Hebbal. See what’s available and arrange a viewing directly with us.",
  icons: { icon: "/assets/logo.png" },
  // TEST MODE: keep out of search engines until launch.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${heading.variable} ${sans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <SiteHeader />
          <main id="main" className="mx-auto w-full max-w-[1440px] flex-1 px-[clamp(16px,4vw,80px)]">{children}</main>
          <SiteFooter />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
