"use client";

import { ARB_OBJECTIVES } from "@/data/artistryByMridhula";
import { SectionHeader, Card } from "../ui/Section";

export default function Objectives() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Objectives"
          title="Ten goals, one build."
          subtitle="Every module in this platform traces back to one of these."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ARB_OBJECTIVES.map((o, i) => (
            <Card key={o.title} icon={o.icon} title={o.title} desc={o.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
