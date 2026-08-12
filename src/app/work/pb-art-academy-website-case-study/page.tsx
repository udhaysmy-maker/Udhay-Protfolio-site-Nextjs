import type { Metadata } from "next";
import { BRAND } from "@/data/portfolio";
import { PBW_BRAND } from "@/data/pbArtAcademyWebsite";
import PBWebsiteClient from "./PBWebsiteClient";

const description =
  "How a premium Next.js 14 marketing website was designed and built for PB Art Academy — course showcase, student gallery, real testimonials and a frictionless enquiry flow.";

export const metadata: Metadata = {
  title: `${PBW_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/pb-art-academy-website-case-study" },
  openGraph: {
    title: `${PBW_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/pb-art-academy-website-case-study",
    type: "article",
  },
};

export default function PBArtAcademyWebsiteCaseStudyPage() {
  return <PBWebsiteClient />;
}
