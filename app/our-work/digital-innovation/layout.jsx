import {
  digitalInnovationWork
} from "@/Data/geo/ourWork";

const title =
  "Digital Innovation Case Studies | MedTrix";

const description =
  digitalInnovationWork.description;

const url =
  "https://www.medtrixhealthcare.com/our-work/digital-innovation/";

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