import type { Metadata } from "next";
import Gallery from "@/pages/Gallery";

export const metadata: Metadata = {
  title: "Gallery | Life at Girau International School",
  description:
    "Browse photos of campus life, events, facilities, and students at Girau International School, Millennium City, Kaduna, Nigeria.",
  alternates: {
    canonical: "https://girauinternationalschool.com/gallery",
  },
  openGraph: {
    title: "Gallery | Girau International School Kaduna",
    description:
      "Campus life, events, and facilities at Girau International School — Millennium City, Kaduna.",
    url: "https://girauinternationalschool.com/gallery",
  },
};

export default function GalleryPage() {
  return <Gallery />;
}
