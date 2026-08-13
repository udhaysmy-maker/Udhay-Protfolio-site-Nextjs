import type { Metadata } from "next";
import { BRAND } from "@/data/portfolio";
import { JsonLd } from "@/lib/structuredData";
import WorkClient from "./WorkClient";

const description =
  "A selection of products, platforms and digital experiences I've designed and built — multi-tenant SaaS, business management platforms, marketing websites, offline-first mobile apps and more.";

export const metadata: Metadata = {
  title: "Selected Work — Case Studies",
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    title: `Selected Work — ${BRAND.name}`,
    description,
    url: "/work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Selected Work — ${BRAND.name}`,
    description,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BRAND.url}/` },
    { "@type": "ListItem", position: 2, name: "Work", item: `${BRAND.url}/work` },
  ],
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <WorkClient />
    </>
  );
}
