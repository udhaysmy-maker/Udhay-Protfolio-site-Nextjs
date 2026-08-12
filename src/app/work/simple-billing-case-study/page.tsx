import type { Metadata } from "next";
import { BRAND } from "@/data/portfolio";
import { SB_BRAND } from "@/data/simpleBilling";
import SimpleBillingClient from "./SimpleBillingClient";

const description =
  "How an offline-first Flutter + Hive customer ledger and booking app was built for solo beauty and event-service providers — no backend, no network API, no cloud database. A pre-release case study, documented honestly from source.";

export const metadata: Metadata = {
  title: `${SB_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/simple-billing-case-study" },
  openGraph: {
    title: `${SB_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/simple-billing-case-study",
    type: "article",
  },
};

export default function SimpleBillingCaseStudyPage() {
  return <SimpleBillingClient />;
}
