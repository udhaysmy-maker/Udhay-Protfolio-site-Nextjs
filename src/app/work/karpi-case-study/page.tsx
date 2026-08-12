import type { Metadata } from "next";
import { BRAND } from "@/data/portfolio";
import { KARPI_BRAND } from "@/data/karpi";
import KarpiClient from "./KarpiClient";

const description =
  "How I designed and built Karpi, a multi-tenant SaaS Learning Management System, end-to-end — a Super Admin portal, a Client Admin portal, a student web app, a student mobile app and the NestJS backend that powers all of them, solo.";

export const metadata: Metadata = {
  title: `${KARPI_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/karpi-case-study" },
  openGraph: {
    title: `${KARPI_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/karpi-case-study",
    type: "article",
  },
};

export default function KarpiCaseStudyPage() {
  return <KarpiClient />;
}
