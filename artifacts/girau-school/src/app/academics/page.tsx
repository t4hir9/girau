import type { Metadata } from "next";
import Academics from "@/pages/Academics";

export const metadata: Metadata = {
  title: "Academic Programs | Early Years, Primary, Secondary & Islamiyya",
  description:
    "Explore Girau International School's academic programmes — Nursery, Primary, Secondary School and Islamiyya education. A holistic, internationally-aligned curriculum delivered in Kaduna, Nigeria.",
  alternates: {
    canonical: "https://girauinternationalschool.com/academics",
  },
  openGraph: {
    title: "Academic Programs | Girau International School",
    description:
      "Nursery, Primary, Secondary and Islamiyya education. Holistic curriculum, experienced teachers, and outstanding results in Kaduna, Nigeria.",
    url: "https://girauinternationalschool.com/academics",
  },
};

export default function AcademicsPage() {
  return <Academics />;
}
