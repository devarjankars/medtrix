import OneTeam from "@/components/OneTeam";

import JsonLd from "@/components/geo/JsonLd";

import { GEO_CONFIG } from "@/lib/geo/config";

import {
  generateWebPageSchema
} from "@/lib/geo/webPageSchema";

const title = "About Us | MedTrix Healthcare";

const description =
  "Meet the people behind MedTrix Healthcare.";

const url =
  `${GEO_CONFIG.siteUrl}/about/`;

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

export default function AboutUs() {

  const schema = generateWebPageSchema({

    type: "AboutPage",

    name: "About Us",

    path: "/about/",

    description,

    mainEntity: {

      "@type": "Organization",

      "@id": GEO_CONFIG.organizationId

    }

  });

  return (

    <main className="min-h-screen bg-black">

      <JsonLd data={schema} />

      <div className="mx-auto w-[90%] py-12 md:w-[80%] md:py-16">

        <div className="mb-5">

          <div
            className="relative mb-4 mt-4 inline-block max-w-fit rounded-full p-[1px]"
            style={{
              background:
                "linear-gradient(to right, rgba(225,37,27,0.5), transparent 43%), linear-gradient(to left, rgba(225,37,27,0.5), transparent 33%)",
            }}
          >

            <span className="inline-block rounded-full bg-[#0c0606] px-5 py-2 text-[16px] font-bold uppercase text-white">

              One Team

            </span>

          </div>

        </div>

        <OneTeam showCommitment={false} />

      </div>

    </main>

  );
}