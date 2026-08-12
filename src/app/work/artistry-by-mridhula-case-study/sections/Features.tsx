"use client";

import { ARB_FEATURES } from "@/data/artistryByMridhula";
import { SectionHeader, Card } from "../ui/Section";

export default function Features() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Features"
          title="Everything the platform ships with."
          subtitle="No roadmap items — every card below is live."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARB_FEATURES.map((f, i) => (
            <Card key={f.title} icon={f.icon} title={f.title} desc={f.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
