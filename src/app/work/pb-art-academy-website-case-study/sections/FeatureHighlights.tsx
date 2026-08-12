"use client";

import { PBW_FEATURES } from "@/data/pbArtAcademyWebsite";
import { SectionHeader, Card } from "../ui/Section";

export default function FeatureHighlights() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Feature Highlights"
          title="Everything the site ships with."
          subtitle="Straight from the build — no roadmap items, just what's live."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PBW_FEATURES.map((f, i) => (
            <Card key={f.title} icon={f.icon} title={f.title} desc={f.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
