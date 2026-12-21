import JsonLd from "@/components/geo/JsonLd";

import { GEO_CONFIG } from "@/lib/geo/config";

import {
  generateWebPageSchema
} from "@/lib/geo/webPageSchema";

const title = "Contact Us | MedTrix Healthcare";

const description =
  "Contact MedTrix Healthcare for pharmaceutical and healthcare communication inquiries and product demonstrations. Our offices are located in Bridgewater, New Jersey, and Bengaluru, India.";

const url = `${GEO_CONFIG.siteUrl}/contact/`;

export const metadata = {

  title,

  description,

  alternates: {
    canonical: url
  },

  openGraph: {
    title,
    description,
    url,
    siteName: "MedTrix",
    type: "website"
  },

  twitter: {
    card: "summary_large_image",
    title,
    description
  }

};

export default function Layout({ children }) {

  const schema = generateWebPageSchema({

    type: "ContactPage",

    name: "Contact Us",

    path: "/contact/",

    description,

    mainEntity: {

      "@type": "Organization",

      "@id": GEO_CONFIG.organizationId,

      name: GEO_CONFIG.siteName,

      location: [

        {
          "@type": "Place",

          name: "MedTrix USA Office",

          address: {

            "@type": "PostalAddress",

            streetAddress:
              "100 Somerset Corporate Blvd, 2nd Floor, Suite 137",

            addressLocality: "Bridgewater",

            addressRegion: "NJ",

            postalCode: "08807",

            addressCountry: "US"

          }
        },

        {
          "@type": "Place",

          name: "MedTrix India Office",

          address: {

            "@type": "PostalAddress",

            streetAddress:
              "1st Floor, 574/A, 1st Main, Sector 6, HSR Layout",

            addressLocality: "Bengaluru",

            addressRegion: "KA",

            postalCode: "560102",

            addressCountry: "IN"

          }
        }

      ]

    }

  });

  return (

    <>

      <JsonLd data={schema} />

      {children}

    </>

  );
}