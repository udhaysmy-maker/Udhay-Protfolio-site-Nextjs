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
    openGraph: {
      title: `${project.name} — Case Study — ${BRAND.name}`,
      description: project.solution,
      url: `/work/${project.id}`,
      type: "article",
      images: [{ url: project.image }],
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
