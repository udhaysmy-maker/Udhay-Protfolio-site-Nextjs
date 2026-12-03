import type { MetadataRoute } from "next";
import { BRAND } from "@/data/portfolio";
import { getAllPosts } from "@/lib/blog";

// karpi-case-study is intentionally excluded: the page redirects to /#contact
// and is not publicly indexable.
// changeFrequency and priority are omitted: Google does not use these values
// for indexing decisions.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const blogEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BRAND.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
  }));

  return [
    { url: `${BRAND.url}/`,        lastModified: new Date("2026-12-03") },
    { url: `${BRAND.url}/blog`,    lastModified: new Date("2026-12-03") },
    { url: `${BRAND.url}/services`, lastModified: new Date("2026-12-03") },
    { url: `${BRAND.url}/work`,    lastModified: new Date("2026-08-13") },
    // Two distinct PB Art Academy case studies: management platform and marketing website
    { url: `${BRAND.url}/work/pb-art-academy-case-study`,         lastModified: new Date("2026-08-12") },
    { url: `${BRAND.url}/work/pb-art-academy-website-case-study`, lastModified: new Date("2026-08-12") },
    { url: `${BRAND.url}/work/artistry-by-mridhula-case-study`,   lastModified: new Date("2026-08-12") },
    { url: `${BRAND.url}/work/mitroo-case-study`,                 lastModified: new Date("2026-08-12") },
    { url: `${BRAND.url}/work/simple-billing-case-study`,         lastModified: new Date("2026-08-12") },
    ...blogEntries,
  ];
}
