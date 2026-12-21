import { GEO_CONFIG } from "./config";

export function generateServiceSchema(service) {

  const url = new URL(
    service.path,
    GEO_CONFIG.siteUrl
  ).href;

  const schema = {

    "@context": "https://schema.org",

    "@type": "Service",

    "@id": `${url}#service`,

    name: service.name,

    serviceType: service.serviceType,

    description: service.description,

    url,

    provider: {
      "@type": "Organization",
      "@id": GEO_CONFIG.organizationId,
      name: GEO_CONFIG.siteName,
      url: `${GEO_CONFIG.siteUrl}/`
    },

    audience: {
      "@type": "BusinessAudience",
      audienceType: service.audience
    }
  };

  // =====================================================
  // SERVICE CATALOG - IF AVAILABLE
  // =====================================================

  if (service.sections?.length) {

    schema.hasOfferCatalog = {

      "@type": "OfferCatalog",

      name: service.name,

      itemListElement: service.sections.map(
        (section) => ({

          "@type": "OfferCatalog",

          name: section.label,

          description: section.description,

          itemListElement: section.items.map(
            (item) => ({

              "@type": "Offer",

              itemOffered: {

                "@type": "Service",

                name: item.title,

                serviceType: item.title,

                description: item.points.join("; "),

                provider: {
                  "@id": GEO_CONFIG.organizationId
                }
              }
            })
          )
        })
      )
    };
  }

  // =====================================================
  // RELATED CASE STUDIES - IF AVAILABLE
  // =====================================================

  if (service.caseStudies?.length) {

    schema.subjectOf = service.caseStudies.map(
      (project) => ({

        "@type": "CreativeWork",

        name: project.name,

        url: new URL(
          project.path,
          GEO_CONFIG.siteUrl
        ).href

      })
    );
  }

  return schema;
}