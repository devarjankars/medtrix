import {
  commercialWork
} from "@/Data/geo/ourWork";

const title =
  "Commercial Solutions Case Studies | MedTrix";

const description =
  commercialWork.description;

const url =
  "https://www.medtrixhealthcare.com/our-work/commercial-solutions/";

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