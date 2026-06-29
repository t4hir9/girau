import type { Metadata } from "next";
import News from "@/pages/News";

export const metadata: Metadata = {
  title: "News & Events | Latest Updates from Girau International School",
  description:
    "Stay up to date with the latest news, events, and achievements from Girau International School, Kaduna. Awards, academic milestones, and community highlights.",
  alternates: {
    canonical: "https://girauinternationalschool.com/news",
  },
  openGraph: {
    title: "News & Events | Girau International School",
    description:
      "Latest news, awards, and community events from Girau International School, Millennium City, Kaduna.",
    url: "https://girauinternationalschool.com/news",
  },
};

export default function NewsPage() {
  return <News />;
}
