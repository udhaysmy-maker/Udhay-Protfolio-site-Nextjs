"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const ALL_CASE_STUDIES = [
  { id: "karpi-case-study", label: "View the Karpi LMS case study" },
  { id: "pb-art-academy-case-study", label: "View the PB Art Academy platform case study" },
  { id: "pb-art-academy-website-case-study", label: "Explore the PB Art Academy website case study" },
  { id: "mitroo-case-study", label: "View the Mitróo offline-first app case study" },
  { id: "artistry-by-mridhula-case-study", label: "Explore the Artistry by Mridhula case study" },
  { id: "simple-billing-case-study", label: "View the Simple Billing case study" },
] as const;

/** Descriptive internal links from one case study to two others, for internal linking + GEO context. */
export default function RelatedCaseStudies({ currentId }: { currentId: (typeof ALL_CASE_STUDIES)[number]["id"] }) {
  const idx = ALL_CASE_STUDIES.findIndex((c) => c.id === currentId);
  const items = [1, 2].map((offset) => ALL_CASE_STUDIES[(idx + offset) % ALL_CASE_STUDIES.length]);

  return (
    <div className="mt-10 flex flex-col items-center gap-4">
      <span className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-500">Explore other case studies</span>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/work/${item.id}`}
            className="group inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors"
            data-testid={`related-case-study-${item.id}`}
          >
            {item.label}
            <ArrowUpRight size={13} strokeWidth={1.7} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </div>
  );
}
