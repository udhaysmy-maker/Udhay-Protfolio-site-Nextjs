"use client";

import { PB_CHALLENGES } from "@/data/pbArtAcademy";
import { SectionHeader, Card } from "../ui/Section";

export default function Challenges() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Business Challenges"
          title="Before: a business run on paper and memory."
          subtitle="Every one of these was a real operational gap the platform needed to close."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PB_CHALLENGES.map((c, i) => (
            <Card key={c.title} icon={c.icon} title={c.title} desc={c.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
