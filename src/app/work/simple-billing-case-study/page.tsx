import type { Metadata } from "next";
import { BRAND, PROJECTS } from "@/data/portfolio";
import { SB_BRAND } from "@/data/simpleBilling";
import { caseStudyJsonLd, JsonLd } from "@/lib/structuredData";
import SimpleBillingClient from "./SimpleBillingClient";

const description =
  "How an offline-first Flutter + Hive customer ledger and booking app was built for solo beauty and event-service providers — no backend, no network API, no cloud database. A pre-release case study, documented honestly from source.";
const project = PROJECTS.find((p) => p.id === "simple-billing");

export const metadata: Metadata = {
  title: `${SB_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/simple-billing-case-study" },
  openGraph: {
    title: `${SB_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/simple-billing-case-study",
    type: "article",
    images: project ? [{ url: project.image }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SB_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
  },
};

const jsonLd = caseStudyJsonLd({
  name: SB_BRAND.name,
  description,
  path: "/work/simple-billing-case-study",
  image: project?.image ?? "/case-studies/simple-billing/home-dashboard.jpeg",
  tech: project?.stack,
  datePublished: "2026-08-12",
});

export default function SimpleBillingCaseStudyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SimpleBillingClient />
    </>
  );
}
