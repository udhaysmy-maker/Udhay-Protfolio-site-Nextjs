"use client";

import { SB_LESSONS } from "@/data/simpleBilling";
import { SectionHeader, Card } from "../ui/Section";

export default function Lessons() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader kicker="Lessons Learned" title="What building this alone actually taught." />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SB_LESSONS.map((l, i) => (
            <Card key={l.title} icon={l.icon} title={l.title} desc={l.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
