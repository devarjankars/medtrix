import { GEO_CONFIG } from "@/lib/geo/config";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/"
    },

    sitemap: `${GEO_CONFIG.siteUrl}/sitemap.xml`
  };
}