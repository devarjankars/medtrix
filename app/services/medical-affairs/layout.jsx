import JsonLd from "@/components/geo/JsonLd";
import { generateServiceSchema } from "@/lib/geo/serviceSchema";
import { medicalAffairs } from "@/Data/geo/medicalAffairs";

export const metadata = {
  title: "Medical Communications Agency & Medical Affairs | MedTrix",
    description: "MedTrix provides medical affairs services for pharmaceutical companies, including scientific communications, publication planning and HCP education.",
  keywords: "medical affairs solutions, medical communications agency, scientific communications, publication planning, clinical evidence communication, KOL engagement, medical information services, medical education, scientific content development, evidence generation, medical strategy, advisory boards, digital medical affairs, congress engagement, healthcare professional education, life sciences medical affairs",
  alternates: { canonical: "https://www.medtrixhealthcare.com/services/medical-affairs" },
  openGraph: {
    title: "Medical Communications Agency & Medical Affairs | MedTrix",
    description: "MedTrix provides medical affairs services for pharmaceutical companies, including scientific communications, publication planning and HCP education.",
    url: "https://www.medtrixhealthcare.com/services/medical-affairs",
    siteName: "MedTrix",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical Communications Agency & Medical Affairs | MedTrix",
    description: "MedTrix provides medical affairs services for pharmaceutical companies, including scientific communications, publication planning and HCP education.",
  },
};

export default function Layout({ children }) {

  const schema = generateServiceSchema(medicalAffairs);

  return (
    <>
      <JsonLd data={schema} />
      {children}
    </>
  );
}
