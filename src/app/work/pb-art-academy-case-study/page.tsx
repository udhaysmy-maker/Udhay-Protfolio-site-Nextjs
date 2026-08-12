import type { Metadata } from "next";
import { BRAND } from "@/data/portfolio";
import { PB_BRAND } from "@/data/pbArtAcademy";
import PBArtAcademyClient from "./PBArtAcademyClient";

const description =
  "How a bespoke React 19 + PHP + MySQL management platform replaced paper attendance, manual fee tracking and spreadsheets for PB Art Academy — with role-based dashboards, live analytics, finance, attendance, performance tracking and WhatsApp automation.";

export const metadata: Metadata = {
  title: `${PB_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/pb-art-academy-case-study" },
  openGraph: {
    title: `${PB_BRAND.name} Management Platform — Case Study — ${BRAND.name}`,
    description,
    url: "/work/pb-art-academy-case-study",
    type: "article",
  },
};

export default function PBArtAcademyCaseStudyPage() {
  return <PBArtAcademyClient />;
}
