import JsonLd from "@/components/geo/JsonLd";

import {
  generateSoftwareSchema
} from "@/lib/geo/softwareSchema";

import { cipher } from "@/Data/geo/cipher";

export const metadata = {
  title: "Cipher | AI Content Creation Platform for Pharma | MedTrix",

  description:
    "Cipher by MedTrix supports AI-powered pharmaceutical content creation, including medical storyboards, emails, banners, videos and MLR review workflows.",

  keywords:
    "Cipher, AI content platform for healthcare, pharma content creation, life sciences AI, digital production, medical communications",

  alternates: {
    canonical: "https://www.medtrixhealthcare.com/cipher/",
  },

  openGraph: {
    title: "Cipher | AI Content Creation Platform for Pharma | MedTrix",
    description:
      "Cipher by MedTrix supports AI-powered pharmaceutical content creation, including medical storyboards, emails, banners, videos and MLR review workflows.",
    url: "https://www.medtrixhealthcare.com/cipher/",
    siteName: "MedTrix",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Cipher | AI Content Creation Platform for Pharma | MedTrix",
    description:
      "Cipher by MedTrix supports AI-powered pharmaceutical content creation, including medical storyboards, emails, banners, videos and MLR review workflows.",
  },
};

export default function Layout({ children }) {

  const schema = generateSoftwareSchema(cipher);

  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}