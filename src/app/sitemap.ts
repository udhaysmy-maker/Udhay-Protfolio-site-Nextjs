import type { MetadataRoute } from "next";
import { BRAND } from "@/data/portfolio";
import { getAllPosts } from "@/lib/blog";

// Only real, documented case studies are listed here. Placeholder/concept
// entries in PROJECTS (the ones without a caseStudyUrl) are intentionally
// excluded and marked noindex on their own pages — see src/app/work/[slug]/page.tsx.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const blogEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BRAND.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: `${BRAND.url}/`, lastModified: new Date("2026-08-20"), changeFrequency: "weekly", priority: 1 },
    { url: `${BRAND.url}/blog`, lastModified: new Date("2026-11-15"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BRAND.url}/services`, lastModified: new Date("2026-08-13"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BRAND.url}/work`, lastModified: new Date("2026-08-13"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BRAND.url}/work/pb-art-academy-case-study`, lastModified: new Date("2026-08-13"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/pb-art-academy-website-case-study`, lastModified: new Date("2026-08-13"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/artistry-by-mridhula-case-study`, lastModified: new Date("2026-08-13"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/mitroo-case-study`, lastModified: new Date("2026-08-13"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/simple-billing-case-study`, lastModified: new Date("2026-08-13"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.url}/work/karpi-case-study`, lastModified: new Date("2026-08-20"), changeFrequency: "monthly", priority: 0.8 },
    ...blogEntries,
  ];
}
