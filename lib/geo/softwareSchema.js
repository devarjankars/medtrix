import { GEO_CONFIG } from "./config";

export function generateSoftwareSchema(application) {

  const url = new URL(
    application.path,
    GEO_CONFIG.siteUrl
  ).href;

  return {

    "@context": "https://schema.org",

    "@type": "SoftwareApplication",

    "@id": `${url}#softwareapplication`,

    name: application.name,

    description: application.description,

    url,

    applicationCategory:
      application.applicationCategory,

    applicationSubCategory:
      application.applicationSubCategory,

    publisher: {
      "@type": "Organization",
      "@id": GEO_CONFIG.organizationId,
      name: GEO_CONFIG.siteName,
      url: `${GEO_CONFIG.siteUrl}/`
    },

    audience: {
      "@type": "BusinessAudience",
      audienceType: application.audience
    },

    featureList: application.features
  };
}