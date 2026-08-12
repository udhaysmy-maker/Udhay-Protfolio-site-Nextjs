"use client";

import { ARB_CHALLENGE } from "@/data/artistryByMridhula";
import { SectionHeader, Prose, Card } from "../ui/Section";

export default function Challenge() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 mb-16">
          <div className="lg:col-span-5">
            <SectionHeader kicker={ARB_CHALLENGE.kicker} title={ARB_CHALLENGE.heading} />
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Prose paragraphs={ARB_CHALLENGE.paragraphs} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARB_CHALLENGE.before.map((b, i) => (
            <Card key={b.label} icon={b.icon} title={b.label} desc={b.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
