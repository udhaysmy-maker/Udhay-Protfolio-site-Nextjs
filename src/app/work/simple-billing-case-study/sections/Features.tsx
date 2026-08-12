"use client";

import { SB_FEATURES } from "@/data/simpleBilling";
import { SectionHeader, FeatureCard } from "../ui/Section";

export default function Features() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Core Features"
          title="Nine feature deep-dives, straight from the source."
          subtitle="Purpose, business value and engineering implementation for every feature — no roadmap items, everything below is built."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SB_FEATURES.map((f, i) => (
            <FeatureCard
              key={f.title}
              icon={f.icon}
              title={f.title}
              purpose={f.purpose}
              value={f.value}
              implementation={f.implementation}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
