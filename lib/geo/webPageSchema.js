import { GEO_CONFIG } from "./config";

export function generateWebPageSchema(page) {

  const url = new URL(
    page.path,
    GEO_CONFIG.siteUrl
  ).href;

  const schema = {

    "@context": "https://schema.org",

    "@type": page.type || "WebPage",

    "@id": `${url}#webpage`,

    name: page.name,

    description: page.description,

    url,

    inLanguage: "en",

    isPartOf: {
      "@id": GEO_CONFIG.websiteId
    },

    publisher: {
      "@id": GEO_CONFIG.organizationId
    }

  };

  if (page.mainEntity) {
    schema.mainEntity = page.mainEntity;
  }

  return schema;
}