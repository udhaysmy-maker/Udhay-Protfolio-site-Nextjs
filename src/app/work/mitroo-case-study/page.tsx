import type { Metadata } from "next";
import { BRAND, PROJECTS } from "@/data/portfolio";
import { MIT_BRAND } from "@/data/mitroo";
import { caseStudyJsonLd, JsonLd } from "@/lib/structuredData";
import MitrooClient from "./MitrooClient";

const description =
  "How an offline-first Android academy-management app was built on React, Capacitor and a client-side SQLite database — with a framework-free PHP API, encrypted Google Drive backups and server-verified Google Play billing.";
const project = PROJECTS.find((p) => p.id === "mitroo");

export const metadata: Metadata = {
  title: `${MIT_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/mitroo-case-study" },
  openGraph: {
    title: `${MIT_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/mitroo-case-study",
    type: "article",
    images: project ? [{ url: project.image }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `${MIT_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
  },
};

const jsonLd = caseStudyJsonLd({
  name: MIT_BRAND.name,
  description,
  path: "/work/mitroo-case-study",
  image: project?.image ?? "/case-studies/mitroo/dashboard.jpeg",
  tech: project?.stack,
  datePublished: "2026-08-12",
});

export default function MitrooCaseStudyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <MitrooClient />
    </>
  );
}
