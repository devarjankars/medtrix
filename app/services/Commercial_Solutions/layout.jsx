import JsonLd from "@/components/geo/JsonLd";

import {
  generateServiceSchema
} from "@/lib/geo/serviceSchema";

import {
  commercialSolutions
} from "@/Data/geo/commercialSolutions";

export const metadata = {
  title: "Pharmaceutical Content Production & Omnichannel Solutions | MedTrix",
  description: "MedTrix delivers pharmaceutical content production, Veeva content development, modular content, HCP websites, medical animations and omnichannel engagement solutions.",
  keywords: "pharmaceutical commercial solutions, omnichannel engagement, Veeva content development, modular content, HCP engagement solutions, eDetailer development, HCP email campaigns, banner development, RTE development, website development, medical video production, congress engagement, omnichannel production, pharmaceutical marketing operations, digital engagement solutions, scientific content production",
  alternates: { canonical: "https://www.medtrixhealthcare.com/services/Commercial_Solutions" },
  openGraph: {
  title: "Pharmaceutical Content Production & Omnichannel Solutions | MedTrix",
  description: "MedTrix delivers pharmaceutical content production, Veeva content development, modular content, HCP websites, medical animations and omnichannel engagement solutions.",
  url: "https://www.medtrixhealthcare.com/services/Commercial_Solutions/",
  siteName: "MedTrix",
  type: "website",
},

twitter: {
  card: "summary",
  title: "Pharmaceutical Content Production & Omnichannel Solutions | MedTrix",
  description: "MedTrix delivers pharmaceutical content production, Veeva content development, modular content, HCP websites, medical animations and omnichannel engagement solutions.",
},
};

export default function Layout({ children }) {

  const schema = generateServiceSchema(
    commercialSolutions
  );

  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}