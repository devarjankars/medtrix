import { GEO_CONFIG } from "./config";

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",

    "@type": "Organization",

    "@id": GEO_CONFIG.organizationId,

    name: GEO_CONFIG.siteName,

    url: `${GEO_CONFIG.siteUrl}/`,

    description: GEO_CONFIG.description,

    knowsAbout: [
      "Medical Communications",
      "Medical Affairs",
      "Scientific Communications",
      "Healthcare Professional Engagement",
      "Pharmaceutical Commercial Solutions",
      "Digital Innovation",
      "Pharmaceutical Brand Strategy",
      "Omnichannel Engagement",
      "AI-assisted Content Production",
      "Medical Legal and Regulatory Review",
      "Healthcare Technology"
    ],

    sameAs: [
      "https://www.linkedin.com/company/medtrix-healthcare/"
    ]
  };
}