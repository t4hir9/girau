import type { Metadata } from "next";
import About from "@/pages/About";

export const metadata: Metadata = {
  title: "About Us | Our Story, Mission & Leadership",
  description:
    "Learn about Girau International School — founded in 1998, led by Rear Admiral Abdul Adamu Biu OFR (Rtd), and rated Category A by Kaduna State. Discover our mission, vision, and values.",
  alternates: {
    canonical: "https://girauinternationalschool.com/about",
  },
  openGraph: {
    title: "About Girau International School | Kaduna, Nigeria",
    description:
      "Founded in 1998 and rated Category A. Led by Rear Admiral Abdul Adamu Biu OFR (Rtd). Discover our mission, vision, and 300+ strong student community.",
    url: "https://girauinternationalschool.com/about",
  },
};

export default function AboutPage() {
  return <About />;
}
