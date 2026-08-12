import type { Metadata } from "next";
import { BRAND } from "@/data/portfolio";
import { MIT_BRAND } from "@/data/mitroo";
import MitrooClient from "./MitrooClient";

const description =
  "How an offline-first Android academy-management app was built on React, Capacitor and a client-side SQLite database — with a framework-free PHP API, encrypted Google Drive backups and server-verified Google Play billing.";

export const metadata: Metadata = {
  title: `${MIT_BRAND.name} — Case Study`,
  description,
  alternates: { canonical: "/work/mitroo-case-study" },
  openGraph: {
    title: `${MIT_BRAND.name} — Case Study — ${BRAND.name}`,
    description,
    url: "/work/mitroo-case-study",
    type: "article",
  },
};

export default function MitrooCaseStudyPage() {
  return <MitrooClient />;
}
