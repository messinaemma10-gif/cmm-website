import type { Metadata } from "next";
import { Inter, Anton, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileContactBar from "@/components/MobileContactBar";
import { BUSINESS_NAME, CONTACT_EMAIL, PHONE_E164, SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  title: "Bathroom & Home Remodeling in Hudson, Ohio | CMM Contracting Solutions",
  description:
    "Bathroom and home remodeling in Hudson, Ohio and across Northeast Ohio. Family owned, rated 5.0 on Angi. See our work and request a free consultation.",
  openGraph: {
    siteName: BUSINESS_NAME,
    type: "website",
    locale: "en_US",
    images: ["/images/portfolio/twinsburg-master-guest-bath-remodel/after-1.jpg"],
  },
};

// Tells search engines who the business is and where it works.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS_NAME,
  url: SITE_URL,
  telephone: PHONE_E164,
  email: CONTACT_EMAIL,
  image: `${SITE_URL}/images/portfolio/twinsburg-master-guest-bath-remodel/after-1.jpg`,
  founder: { "@type": "Person", name: "Conner Mamula" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hudson",
    addressRegion: "OH",
    addressCountry: "US",
  },
  areaServed: ["Hudson, OH", "Akron, OH", "Northeast Ohio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${anton.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileContactBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
