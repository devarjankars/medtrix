import JsonLd from "@/components/geo/JsonLd";

import {
  generateSoftwareSchema
} from "@/lib/geo/softwareSchema";

import {
  mlrCatalyst
} from "@/Data/geo/mlrCatalyst";

export const metadata = {
  title: "MLR Catalyst | AI-Powered MLR Review Software | MedTrix",

  description:
    "MLR Catalyst by MedTrix supports pharmaceutical MLR review with AI-assisted claim validation, reference verification and human-guided content review.",

  alternates: {
    canonical:
      "https://www.medtrixhealthcare.com/MLR-Catalyst/",
  },

  openGraph: {
    title: "MLR Catalyst | AI-Powered MLR Review Software | MedTrix",
    description:
      "MLR Catalyst by MedTrix supports pharmaceutical MLR review with AI-assisted claim validation, reference verification and human-guided content review.",
    url: "https://www.medtrixhealthcare.com/MLR-Catalyst/",
    siteName: "MedTrix",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "MLR Catalyst | AI-Powered MLR Review Software | MedTrix",
    description:
      "MLR Catalyst by MedTrix supports pharmaceutical MLR review with AI-assisted claim validation, reference verification and human-guided content review.",
  },
};

export default function Layout({ children }) {

  const schema = generateSoftwareSchema(
    mlrCatalyst
  );

  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}