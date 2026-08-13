import type { Metadata } from "next";
import { BRAND, SERVICE_CATEGORIES } from "@/data/portfolio";
import { JsonLd } from "@/lib/structuredData";
import ServicesPageClient from "./ServicesPageClient";

const description =
  "Full-service software development: business websites, ecommerce, web applications (CRM/ERP/HRMS), mobile apps, AI solutions, cloud & DevOps, and SaaS platforms — for startups, businesses, schools and enterprises.";
const ogDescription =
  "Every kind of software, one partner: websites, web apps, mobile apps, AI solutions, cloud & DevOps, SaaS platforms.";

export const metadata: Metadata = {
  title: "Services — Websites, Apps, AI & SaaS Development",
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
      <JsonLd data={breadcrumbJsonLd} />
      <ServicesPageClient categories={SERVICE_CATEGORIES} />
    </>
  );
}
