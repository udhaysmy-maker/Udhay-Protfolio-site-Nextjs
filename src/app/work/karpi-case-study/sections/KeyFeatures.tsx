"use client";

import { KARPI_KEY_FEATURES } from "@/data/karpi";
import { SectionHeader, Card } from "../ui/Section";

export default function KeyFeatures() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Major Features"
          title="What actually shipped."
          subtitle="Every item below is real, working software — not a roadmap item described as if it already existed."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KARPI_KEY_FEATURES.map((f, i) => (
            <Card key={f.title} icon={f.icon} title={f.title} desc={f.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
