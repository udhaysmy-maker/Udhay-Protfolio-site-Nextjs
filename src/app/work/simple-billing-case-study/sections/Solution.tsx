"use client";

import { SB_SOLUTION } from "@/data/simpleBilling";
import { SectionHeader, Prose, Card } from "../ui/Section";

export default function Solution() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 mb-16">
          <div className="lg:col-span-5">
            <SectionHeader kicker={SB_SOLUTION.kicker} title={SB_SOLUTION.heading} />
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Prose paragraphs={SB_SOLUTION.paragraphs} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SB_SOLUTION.pillars.map((p, i) => (
            <Card key={p.title} icon={p.icon} title={p.title} desc={p.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
