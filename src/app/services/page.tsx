import type { Metadata } from "next";
import { BRAND, SERVICE_CATEGORIES } from "@/data/portfolio";
import { JsonLd } from "@/lib/structuredData";
import ServicesPageClient from "./ServicesPageClient";

const description =
  "Professional business websites, custom software, landing pages, AI-powered solutions and education platforms for Indian businesses — built to grow with you.";
const ogDescription =
  "Business websites, custom software, AI solutions and education platforms — one partner from idea to launch.";

export const metadata: Metadata = {
  title: "Services — Websites, Software, AI & Education Platforms",
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Services — ${BRAND.name}`,
    description: ogDescription,
    url: "/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Services — ${BRAND.name}`,
    description: ogDescription,
  },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Software Development Services",
  description,
  url: `${BRAND.url}/services`,
  numberOfItems: SERVICE_CATEGORIES.length,
  itemListElement: SERVICE_CATEGORIES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.category,
      description: s.blurb,
      provider: { "@id": `${BRAND.url}/#person` },
      url: `${BRAND.url}/services`,
      areaServed: "India",
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BRAND.url}/` },
    { "@type": "ListItem", position: 2, name: "Services", item: `${BRAND.url}/services` },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <ServicesPageClient categories={SERVICE_CATEGORIES} />
    </>
  );
}
