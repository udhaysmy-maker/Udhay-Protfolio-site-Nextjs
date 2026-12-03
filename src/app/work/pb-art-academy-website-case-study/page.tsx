import type { Metadata } from "next";
import { BRAND, PROJECTS } from "@/data/portfolio";
import { PBW_BRAND } from "@/data/pbArtAcademyWebsite";
import { caseStudyJsonLd, JsonLd } from "@/lib/structuredData";
import PBWebsiteClient from "./PBWebsiteClient";

const description =
  "How a premium Next.js 14 marketing website was designed and built for PB Art Academy — course showcase, student gallery, real testimonials and a frictionless enquiry flow.";
const project = PROJECTS.find((p) => p.id === "pb-art-academy-website");

export const metadata: Metadata = {
  title: `${PBW_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/pb-art-academy-website-case-study" },
  openGraph: {
    title: `${PBW_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/pb-art-academy-website-case-study",
    type: "article",
    images: project ? [{ url: project.image }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PBW_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
  },
};

const jsonLd = caseStudyJsonLd({
  name: PBW_BRAND.name,
  description,
  path: "/work/pb-art-academy-website-case-study",
  image: project?.image ?? "/case-studies/pb-art-academy-website/hero-home.png",
  tech: project?.stack,
  datePublished: "2026-08-12",
});

export default function PBArtAcademyWebsiteCaseStudyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PBWebsiteClient />
    </>
  );
}
