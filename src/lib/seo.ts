import type { Metadata } from "next";
import { BRAND, SITE_URL, getPhoneDisplay } from "@/lib/site";

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title.includes(BRAND) ? title : `${title} | ${BRAND}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: BRAND,
      locale: "en_US",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: BRAND }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.jpg"],
    },
  };
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: BRAND,
    url: SITE_URL,
    telephone: getPhoneDisplay(),
    image: `${SITE_URL}/og.jpg`,
    description:
      "Local crane rental dispatch and quote service for Taylor, Texas and Williamson County. Operated lifts are fulfilled by local crane companies.",
    areaServed: [
      "Taylor, TX",
      "Hutto, TX",
      "Round Rock, TX",
      "Georgetown, TX",
      "Pflugerville, TX",
      "Thrall, TX",
      "Granger, TX",
      "Jarrell, TX",
      "Williamson County, TX",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Taylor",
      addressRegion: "TX",
      postalCode: "76574",
      addressCountry: "US",
    },
    priceRange: "$$",
    openingHours: "Mo-Su 00:00-23:59",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1"),
      },
    })),
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  authorName,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    image: `${SITE_URL}/og.jpg`,
    datePublished,
    dateModified,
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: { "@id": `${SITE_URL}/#business` },
    mainEntityOfPage: absoluteUrl(path),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: "Williamson County, TX",
    serviceType: name,
  };
}
