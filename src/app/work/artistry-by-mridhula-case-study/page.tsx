import type { Metadata } from "next";
import { BRAND } from "@/data/portfolio";
import { ARB_BRAND } from "@/data/artistryByMridhula";
import ArtistryClient from "./ArtistryClient";

const description =
  "How a premium bridal makeup artist website was built on Next.js 16 and Supabase — 21 SEO mechanisms, 7 JSON-LD schemas, a custom admin CMS, blog engine, gallery management and a real-time booking system.";

export const metadata: Metadata = {
  title: `${ARB_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/artistry-by-mridhula-case-study" },
  openGraph: {
    title: `${ARB_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/artistry-by-mridhula-case-study",
    type: "article",
  },
};

export default function ArtistryByMridhulaCaseStudyPage() {
  return <ArtistryClient />;
}
