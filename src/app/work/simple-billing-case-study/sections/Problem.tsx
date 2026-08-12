"use client";

import { SB_PROBLEM } from "@/data/simpleBilling";
import { SectionHeader, Prose, Card } from "../ui/Section";

export default function Problem() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 mb-16">
          <div className="lg:col-span-5">
            <SectionHeader kicker={SB_PROBLEM.kicker} title={SB_PROBLEM.heading} />
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Prose paragraphs={SB_PROBLEM.paragraphs} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SB_PROBLEM.before.map((b, i) => (
            <Card key={b.label} icon={b.icon} title={b.label} desc={b.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
