import JsonLd from "@/components/geo/JsonLd";

import {
  generateServiceSchema
} from "@/lib/geo/serviceSchema";

import {
  strategyConsulting
} from "@/Data/geo/strategyConsulting";

export const metadata = {
  title: "Pharmaceutical Strategy & Launch Consulting | MedTrix",

  description:
    "MedTrix provides pharmaceutical strategy consulting, product launch planning, Agency of Record partnerships, omnichannel strategy and brand lifecycle management.",

  keywords:
    "pharma launch strategy, commercial consulting, brand strategy, omnichannel strategy, lifecycle management, launch excellence, pharmaceutical consulting, medical commercial alignment, market readiness, commercial planning, brand planning, go-to-market strategy, product launch planning, customer engagement strategy, pharmaceutical commercialization, lifecycle strategy",

  alternates: {
    canonical:
      "https://www.medtrixhealthcare.com/services/Strategy-Consulting/",
  },

  openGraph: {
    title: "Pharmaceutical Strategy & Launch Consulting | MedTrix",
    description:
      "MedTrix provides pharmaceutical strategy consulting, product launch planning, Agency of Record partnerships, omnichannel strategy and brand lifecycle management.",
    url: "https://www.medtrixhealthcare.com/services/Strategy-Consulting/",
    siteName: "MedTrix",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Pharmaceutical Strategy & Launch Consulting | MedTrix",
    description:
      "MedTrix provides pharmaceutical strategy consulting, product launch planning, Agency of Record partnerships, omnichannel strategy and brand lifecycle management.",
  },
};

export default function Layout({ children }) {

  const schema = generateServiceSchema(
    strategyConsulting
  );

  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}