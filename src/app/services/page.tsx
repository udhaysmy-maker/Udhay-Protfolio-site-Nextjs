import type { Metadata } from "next";
import { BRAND, SERVICE_CATEGORIES } from "@/data/portfolio";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services — Websites, Apps, AI & SaaS Development",
  description:
    "Full-service software development: business websites, ecommerce, web applications (CRM/ERP/HRMS), mobile apps, AI solutions, cloud & DevOps, and SaaS platforms — for startups, businesses, schools and enterprises.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Services — ${BRAND.name}`,
    description:
      "Every kind of software, one partner: websites, web apps, mobile apps, AI solutions, cloud & DevOps, SaaS platforms.",
    url: "/services",
    type: "website",
  },
};

export default function ServicesPage() {
  return <ServicesPageClient categories={SERVICE_CATEGORIES} />;
}
