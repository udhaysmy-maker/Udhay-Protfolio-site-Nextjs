import type { Metadata } from "next";
import { BRAND, PROJECTS } from "@/data/portfolio";
import { KARPI_BRAND, KARPI_HERO } from "@/data/karpi";
import { caseStudyJsonLd, JsonLd } from "@/lib/structuredData";
import KarpiClient from "./KarpiClient";

const description =
  "How I designed and built Karpi, a multi-tenant SaaS Learning Management System, end-to-end — a Super Admin portal, a Client Admin portal, a student web app, a student mobile app and the NestJS backend that powers all of them, solo.";
const project = PROJECTS.find((p) => p.id === "karpi-lms");

export const metadata: Metadata = {
  title: `${KARPI_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/karpi-case-study" },
  openGraph: {
    title: `${KARPI_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/karpi-case-study",
    type: "article",
    images: [{ url: KARPI_HERO.shot.src }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${KARPI_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
  },
};

const jsonLd = caseStudyJsonLd({
  name: KARPI_BRAND.name,
  description,
  path: "/work/karpi-case-study",
  image: KARPI_HERO.shot.src,
  tech: project?.stack,
});

export default function KarpiCaseStudyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <KarpiClient />
    </>
  );
}
