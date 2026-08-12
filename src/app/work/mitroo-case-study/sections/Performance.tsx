"use client";

import { MIT_PERFORMANCE } from "@/data/mitroo";
import { SectionHeader, CardWithMeta } from "../ui/Section";

export default function Performance() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Performance"
          title="Built for the phone actually in the owner's hand."
          subtitle="Optimized for a wide spread of Android hardware — not just the newest devices."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MIT_PERFORMANCE.map((p, i) => (
            <CardWithMeta
              key={p.title}
              icon={p.icon}
              title={p.title}
              desc={p.desc}
              metaLabel="Where"
              metaValue={p.where}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
