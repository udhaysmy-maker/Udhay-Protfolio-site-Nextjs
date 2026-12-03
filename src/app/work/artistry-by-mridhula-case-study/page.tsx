import type { Metadata } from "next";
import { BRAND, PROJECTS } from "@/data/portfolio";
import { ARB_BRAND } from "@/data/artistryByMridhula";
import { caseStudyJsonLd, JsonLd } from "@/lib/structuredData";
import ArtistryClient from "./ArtistryClient";

const description =
  "How a premium bridal makeup artist website was built on Next.js 16 and Supabase — 21 SEO mechanisms, 7 JSON-LD schemas, a custom admin CMS, blog engine, gallery management and a real-time booking system.";
const project = PROJECTS.find((p) => p.id === "artistry-by-mridhula");

export const metadata: Metadata = {
  title: `${ARB_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/artistry-by-mridhula-case-study" },
  openGraph: {
    title: `${ARB_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/artistry-by-mridhula-case-study",
    type: "article",
    images: project ? [{ url: project.image }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `${ARB_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
  },
};

const jsonLd = caseStudyJsonLd({
  name: ARB_BRAND.name,
  description,
  path: "/work/artistry-by-mridhula-case-study",
  image: project?.image ?? "/case-studies/artistry-by-mridhula/hero.png",
  tech: project?.stack,
  datePublished: "2026-08-12",
});

export default function ArtistryByMridhulaCaseStudyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ArtistryClient />
    </>
  );
}
