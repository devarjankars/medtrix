import JsonLd from "@/components/geo/JsonLd";

import {
  generateServiceSchema
} from "@/lib/geo/serviceSchema";

import {
  digitalInnovation
} from "@/Data/geo/digitalInnovation";

export const metadata = {
  title: "Healthcare Digital Innovation & AR/VR Solutions | MedTrix",

  description:
    "MedTrix develops healthcare digital innovation solutions, including medical AR/VR experiences, 3D anatomy applications and interactive HCP education platforms.",

  keywords:
    "healthcare digital innovation, medical VR agency, medical AR agency, mixed reality healthcare, interactive healthcare platforms, mobile applications, HCP engagement platforms, patient engagement platforms, congress engagement solutions, healthcare innovation, digital learning solutions, immersive experiences, augmented reality healthcare, virtual reality healthcare, healthcare digital experiences, medical technology solutions",

  alternates: {
    canonical:
      "https://www.medtrixhealthcare.com/services/digital-innovation/",
  },

  openGraph: {
    title: "Healthcare Digital Innovation & AR/VR Solutions | MedTrix",
    description:
      "MedTrix develops healthcare digital innovation solutions, including medical AR/VR experiences, 3D anatomy applications and interactive HCP education platforms.",
    url: "https://www.medtrixhealthcare.com/services/digital-innovation/",
    siteName: "MedTrix",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Healthcare Digital Innovation & AR/VR Solutions | MedTrix",
    description:
      "MedTrix develops healthcare digital innovation solutions, including medical AR/VR experiences, 3D anatomy applications and interactive HCP education platforms.",
  },
};

export default function Layout({ children }) {

  const schema = generateServiceSchema(
    digitalInnovation
  );

  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}