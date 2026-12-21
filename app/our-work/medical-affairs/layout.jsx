import {
  medicalAffairsWork
} from "@/Data/geo/ourWork";

const title =
  "Medical Affairs Case Studies | MedTrix";

const description =
  medicalAffairsWork.description;

const url =
  "https://www.medtrixhealthcare.com/our-work/medical-affairs/";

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

  return children;

}