import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { BRAND, PROJECTS } from "@/data/portfolio";
import CaseStudyClient from "./CaseStudyClient";

export function generateStaticParams() {
  return PROJECTS.filter((p) => !p.caseStudyUrl).map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Case Study`,
    description: project.solution,
    alternates: { canonical: `/work/${project.id}` },
    // These are concept/placeholder entries (no dedicated, source-verified case
    // study). Keep them reachable for visitors but out of search/AI indexes so
    // they're never presented as verified client work or real metrics.
    robots: { index: false, follow: true },
    openGraph: {
      title: `${project.name} — Case Study — ${BRAND.name}`,
      description: project.solution,
      url: `/work/${project.id}`,
      type: "article",
      images: [{ url: project.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Case Study — ${BRAND.name}`,
      description: project.solution,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) notFound();
  if (project.caseStudyUrl) redirect(project.caseStudyUrl);

  const index = PROJECTS.findIndex((p) => p.id === slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return <CaseStudyClient project={project} next={next} />;
}
