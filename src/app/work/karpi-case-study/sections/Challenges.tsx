"use client";

import { KARPI_CHALLENGES } from "@/data/karpi";
import { SectionHeader, Card } from "../ui/Section";

export default function Challenges() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="The Problem"
          title="Coaching institutes need software. They aren't a software company."
          subtitle="The gap Karpi set out to fill, stated plainly."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KARPI_CHALLENGES.map((c, i) => (
            <Card key={c.title} icon={c.icon} title={c.title} desc={c.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
