import type { MetadataRoute } from "next";
import { BRAND } from "@/data/portfolio";

// Only real, documented case studies are listed here. Placeholder/concept
// entries in PROJECTS (the ones without a caseStudyUrl) are intentionally
// excluded and marked noindex on their own pages — see src/app/work/[slug]/page.tsx.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: `${BRAND.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BRAND.url}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BRAND.url}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BRAND.url}/work/karpi-case-study`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/pb-art-academy-case-study`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/pb-art-academy-website-case-study`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/artistry-by-mridhula-case-study`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/mitroo-case-study`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/simple-billing-case-study`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
