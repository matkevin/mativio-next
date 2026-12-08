import type { MetadataRoute } from "next";
import { HOMES, LOCALITIES, SITE } from "@/lib/data";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/properties/", "/localities/", ...HOMES.map((h) => `/homes/${h.id}/`), ...LOCALITIES.map((l) => `/localities/${l.id}/`)].map((p) => ({ url: SITE + p }));
}
