import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { StickyCallBar } from "@/components/StickyCallBar";
import { localBusinessJsonLd } from "@/lib/seo";
import { BRAND, SITE_URL, getPhoneDisplay, getPhoneHref } from "@/lib/site";
import "./globals.css";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Crane Rental Taylor TX | Taylor Crane Rentals",
    template: "%s",
  },
  description:
    "Commercial and industrial crane rental in Taylor, Texas and Williamson County. Operated cranes, NCCCO operators, lift plans, and 24/7 dispatch.",
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const phoneDisplay = getPhoneDisplay();
  const phoneHref = getPhoneHref();

  return (
    <html lang="en" className={`${barlow.variable} ${sourceSans.variable} h-full antialiased`}>
      <head>
        <meta property="og:title" content={BRAND} />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className="flex min-h-full flex-col bg-sand pb-20 text-charcoal md:pb-0">
        <JsonLd data={localBusinessJsonLd()} />
        <Header phoneDisplay={phoneDisplay} phoneHref={phoneHref} />
        <main className="flex-1">{children}</main>
        <Footer phoneDisplay={phoneDisplay} phoneHref={phoneHref} />
        <StickyCallBar phoneDisplay={phoneDisplay} phoneHref={phoneHref} />
      </body>
    </html>
  );
}
