"use client";

import { ARB_SOLUTION_SHOT, ARB_SOLUTION_PILLARS } from "@/data/artistryByMridhula";
import { SectionHeader, Card } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function Solution() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="The Solution"
          title="One platform, nine pillars."
          subtitle="A public site built to convert, and a private console built to run it — without a developer."
        />

        <div className="mb-14">
          <Screenshot src={ARB_SOLUTION_SHOT.src} alt={ARB_SOLUTION_SHOT.alt} caption={ARB_SOLUTION_SHOT.caption} aspect="16/9" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARB_SOLUTION_PILLARS.map((p, i) => (
            <Card key={p.title} icon={p.icon} title={p.title} desc={p.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
