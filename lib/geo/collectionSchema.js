import { GEO_CONFIG } from "./config";

export function generateCollectionSchema(collection) {

  const url = new URL(
    collection.path,
    GEO_CONFIG.siteUrl
  ).href;

  return {

    "@context": "https://schema.org",

    "@type": "CollectionPage",

    "@id": `${url}#collection`,

    name: collection.name,

    description: collection.description,

    url,

    isPartOf: {
      "@id": GEO_CONFIG.websiteId
    },

    publisher: {
      "@type": "Organization",
      "@id": GEO_CONFIG.organizationId,
      name: GEO_CONFIG.siteName
    },

    mainEntity: {

      "@type": "ItemList",

      name: collection.name,

      numberOfItems: collection.items.length,

      itemListElement: collection.items.map(
        (item, index) => ({

          "@type": "ListItem",

          position: index + 1,

          item: {

            "@type": item.type || "CreativeWork",

            name: item.name,

            url: new URL(
              item.path,
              GEO_CONFIG.siteUrl
            ).href

          }

        })
      )
    }
  };
}