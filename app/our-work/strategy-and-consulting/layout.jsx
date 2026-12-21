import {
  strategyConsultingWork
} from "@/Data/geo/ourWork";

const title =
  "Strategy & Consulting Case Studies | MedTrix";

const description =
  strategyConsultingWork.description;

const url =
  "https://www.medtrixhealthcare.com/our-work/strategy-and-consulting/";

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