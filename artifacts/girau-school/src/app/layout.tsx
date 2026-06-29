import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const SITE_URL = "https://girauinternationalschool.com";
const SITE_NAME = "Girau International School";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Learn, Live, Achieve`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "A premier Category A international school in Kaduna, Nigeria offering Early Years, Primary, Secondary and Islamiyya education. 300+ students. Learn, Live, Achieve.",
  keywords: [
    "Girau International School",
    "Kaduna school",
    "Nigeria international school",
    "Millennium City school",
    "Category A school Kaduna",
    "best school Kaduna",
    "primary school Kaduna",
    "secondary school Kaduna",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Learn, Live, Achieve`,
    description:
      "A premier Category A international school in Kaduna, Nigeria. Offering Early Years, Primary, Secondary and Islamiyya education. Learn, Live, Achieve.",
    images: [
      {
        url: "/opengraph.jpg",
        width: 1200,
        height: 630,
        alt: "Girau International School — Millennium City, Kaduna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Learn, Live, Achieve`,
    description:
      "A premier Category A international school in Kaduna, Nigeria. 300+ students. Early Years to Secondary education.",
    images: ["/opengraph.jpg"],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const schoolStructuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Girau International School",
  alternateName: "Girau Intl School",
  url: SITE_URL,
  logo: `${SITE_URL}/girau-logo.png`,
  image: `${SITE_URL}/opengraph.jpg`,
  description:
    "A premier Category A international school in Kaduna, Nigeria offering Early Years, Primary, Secondary and Islamiyya education.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 283621, Road B, Beside MPH Estate, Millennium City",
    addressLocality: "Kaduna",
    addressCountry: "NG",
  },
  telephone: "+234-706-776-4310",
  email: "girauinternationalschool@gmail.com",
  foundingDate: "1998",
  numberOfStudents: "300+",
  sameAs: [
    "https://www.facebook.com/girau.school/",
    "https://www.instagram.com/girau_intl_school/",
    "https://www.tiktok.com/@girauinternationalschool",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Security meta tags */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self'; media-src 'self';"
        />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta
          httpEquiv="Permissions-Policy"
          content="camera=(), microphone=(), geolocation=(), payment=()"
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schoolStructuredData),
          }}
        />
      </head>
      <body>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
