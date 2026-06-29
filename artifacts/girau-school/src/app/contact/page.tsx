import type { Metadata } from "next";
import Contact from "@/pages/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Reach Girau International School",
  description:
    "Contact Girau International School in Kaduna, Nigeria. Call +234 706 776 4310, email girauinternationalschool@gmail.com, or visit us at Millennium City, Kaduna.",
  alternates: {
    canonical: "https://girauinternationalschool.com/contact",
  },
  openGraph: {
    title: "Contact Girau International School | Kaduna, Nigeria",
    description:
      "Get in touch — call +234 706 776 4310, email girauinternationalschool@gmail.com, or visit Plot 283621, Road B, Millennium City, Kaduna.",
    url: "https://girauinternationalschool.com/contact",
  },
};

export default function ContactPage() {
  return <Contact />;
}
