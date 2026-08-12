"use client";

import { MIT_FEATURES } from "@/data/mitroo";
import { SectionHeader, CardWithMeta } from "../ui/Section";

export default function FeatureGrid() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Core Features"
          title="Everything the app ships with."
          subtitle="No roadmap items — every card below is live, on Google Play."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MIT_FEATURES.map((f, i) => (
            <CardWithMeta
              key={f.title}
              icon={f.icon}
              title={f.title}
              desc={f.desc}
              metaLabel="Built With"
              metaValue={f.builtWith}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
