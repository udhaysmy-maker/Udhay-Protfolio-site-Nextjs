"use client";

import { PB_KEY_FEATURES } from "@/data/pbArtAcademy";
import { SectionHeader, Card } from "../ui/Section";

export default function KeyFeatures() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Key Features"
          title="The details that make it feel finished."
          subtitle="Straight from the build — every feature below shipped, not planned."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PB_KEY_FEATURES.map((f, i) => (
            <Card key={f.title} icon={f.icon} title={f.title} desc={f.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
