import { GEO_CONFIG } from "./config";

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",

    "@type": "WebSite",

    "@id": GEO_CONFIG.websiteId,

    name: GEO_CONFIG.siteName,

    alternateName: "MedTrix",

    url: `${GEO_CONFIG.siteUrl}/`,

    description: GEO_CONFIG.description,

    inLanguage: GEO_CONFIG.language,

    publisher: {
      "@id": GEO_CONFIG.organizationId
    }
  };
}