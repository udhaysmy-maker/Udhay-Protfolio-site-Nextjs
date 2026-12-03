import type { Metadata } from "next";
import { BRAND, PROJECTS } from "@/data/portfolio";
import { PB_BRAND } from "@/data/pbArtAcademy";
import { caseStudyJsonLd, JsonLd } from "@/lib/structuredData";
import PBArtAcademyClient from "./PBArtAcademyClient";

const description =
  "How a bespoke React 19 + PHP + MySQL management platform replaced paper attendance, manual fee tracking and spreadsheets for PB Art Academy — with role-based dashboards, live analytics, finance, attendance, performance tracking and WhatsApp automation.";
const project = PROJECTS.find((p) => p.id === "pb-art-academy");

export const metadata: Metadata = {
  title: `${PB_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/pb-art-academy-case-study" },
  openGraph: {
    title: `${PB_BRAND.name} Management Platform — Case Study — ${BRAND.name}`,
    description,
    url: "/work/pb-art-academy-case-study",
    type: "article",
    images: project ? [{ url: project.image }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PB_BRAND.name} Management Platform — Case Study — ${BRAND.name}`,
    description,
  },
};

const jsonLd = caseStudyJsonLd({
  name: PB_BRAND.name,
  description,
  path: "/work/pb-art-academy-case-study",
  image: project?.image ?? "/case-studies/pb-art-academy/dashboard-kpi-overview.png",
  tech: project?.stack,
  datePublished: "2026-08-12",
});

export default function PBArtAcademyCaseStudyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PBArtAcademyClient />
    </>
  );
}
