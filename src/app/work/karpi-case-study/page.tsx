import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BRAND } from "@/data/portfolio";
import { KARPI_BRAND, KARPI_HERO } from "@/data/karpi";

const description =
  "How I designed and built Karpi, a multi-tenant SaaS Learning Management System, end-to-end — a Super Admin portal, a Client Admin portal, a student web app, a student mobile app and the NestJS backend that powers all of them, solo.";

export const metadata: Metadata = {
  title: `${KARPI_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/karpi-case-study" },
  openGraph: {
    title: `${KARPI_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/karpi-case-study",
    type: "article",
    images: [{ url: KARPI_HERO.shot.src }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${KARPI_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
  },
};

export default function KarpiCaseStudyPage() {
  // Karpi hasn't launched publicly yet — direct links must not reveal the case study.
  redirect("/#contact");
}
