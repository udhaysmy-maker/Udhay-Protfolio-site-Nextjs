"use client";

import { SB_ENGINEERING } from "@/data/simpleBilling";
import { SectionHeader, Card } from "../ui/Section";

export default function EngineeringHighlights() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader kicker="Engineering Highlights" title="Twelve systems, one solo build." />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SB_ENGINEERING.map((h, i) => (
            <Card key={h.title} icon={h.icon} title={h.title} desc={h.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
