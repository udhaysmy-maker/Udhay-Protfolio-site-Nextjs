import type { Metadata } from "next";
import { BRAND } from "@/data/portfolio";
import { getAllPosts } from "@/lib/blog";
import { JsonLd } from "@/lib/structuredData";
import BlogListClient from "./BlogListClient";

const description =
  "Practical insights on websites, software and digital growth for small and medium businesses — from a developer who builds it all.";

export const metadata: Metadata = {
  title: "Blog — Insights for Growing Businesses",
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog — ${BRAND.name}`,
    description,
    url: "/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog — ${BRAND.name}`,
    description,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${BRAND.url}/` },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${BRAND.url}/blog` },
  ],
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <BlogListClient posts={posts} />
    </>
  );
}
