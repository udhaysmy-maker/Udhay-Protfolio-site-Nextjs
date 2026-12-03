import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND } from "@/data/portfolio";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { JsonLd } from "@/lib/structuredData";
import BlogPostClient from "./BlogPostClient";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: `${post.title} — ${BRAND.name}`,
      description: post.excerpt,
      url: `/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — ${BRAND.name}`,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@id": `${BRAND.url}/#person` },
    publisher: { "@id": `${BRAND.url}/#person` },
    url: `${BRAND.url}/blog/${slug}`,
    isPartOf: { "@id": `${BRAND.url}/#website` },
    keywords: post.category,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BRAND.url}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${BRAND.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${BRAND.url}/blog/${slug}` },
      ],
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogPostClient post={post} />
    </>
  );
}
