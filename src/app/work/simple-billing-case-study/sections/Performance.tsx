"use client";

import { SB_PERFORMANCE } from "@/data/simpleBilling";
import { SectionHeader, CardWithMeta } from "../ui/Section";

export default function Performance() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Performance"
          title="Fast, without a server to offload to."
          subtitle="Every optimization here is about keeping a single-device app fast on its own."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SB_PERFORMANCE.map((p, i) => (
            <CardWithMeta
              key={p.title}
              icon={p.icon}
              title={p.title}
              desc={p.desc}
              metaLabel="Effect"
              metaValue={p.where}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
