import type { Metadata } from "next";
import Admissions from "@/pages/Admissions";

export const metadata: Metadata = {
  title: "Admissions | Apply Now for 2025/2026 Academic Session",
  description:
    "Apply to Girau International School, Kaduna. Learn about our admissions process, requirements, and important dates. Call +234 706 776 4310 to begin your application.",
  alternates: {
    canonical: "https://girauinternationalschool.com/admissions",
  },
  openGraph: {
    title: "Admissions | Girau International School Kaduna",
    description:
      "Apply for the 2025/2026 academic session. Simple process, clear requirements, and a welcoming team ready to guide you. Call +234 706 776 4310.",
    url: "https://girauinternationalschool.com/admissions",
  },
};

export default function AdmissionsPage() {
  return <Admissions />;
}
