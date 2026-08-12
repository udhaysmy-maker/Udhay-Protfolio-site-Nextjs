"use client";

import { ARB_LESSONS } from "@/data/artistryByMridhula";
import { SectionHeader, Card } from "../ui/Section";

export default function LessonsLearned() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader kicker="Lessons Learned" title="What this build reinforced." />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARB_LESSONS.map((l, i) => (
            <Card key={l.title} icon={l.icon} title={l.title} desc={l.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
