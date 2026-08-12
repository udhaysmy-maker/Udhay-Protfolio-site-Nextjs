"use client";

import { MIT_ENGINEERING_HIGHLIGHTS } from "@/data/mitroo";
import { SectionHeader, Card } from "../ui/Section";

export default function EngineeringHighlights() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader kicker="Engineering Highlights" title="The decisions that made offline-first actually work." />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MIT_ENGINEERING_HIGHLIGHTS.map((h, i) => (
            <Card key={h.title} icon={h.icon} title={h.title} desc={h.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
