import type { Metadata } from "next";
import Home from "@/pages/Home";

export const metadata: Metadata = {
  title: "Girau International School | Learn, Live, Achieve | Kaduna, Nigeria",
  description:
    "Girau International School is a Category A international school in Millennium City, Kaduna, Nigeria. Offering world-class Early Years, Primary, Secondary and Islamiyya education for 300+ students.",
  alternates: {
    canonical: "https://girauinternationalschool.com",
  },
};

export default function HomePage() {
  return <Home />;
}
