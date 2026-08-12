"use client";

import { PBW_GOALS } from "@/data/pbArtAcademyWebsite";
import { SectionHeader, Card } from "../ui/Section";

export default function ProjectGoals() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Project Goals"
          title="Eight goals, one homepage scroll."
          subtitle="Every design decision on the site traces back to one of these."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PBW_GOALS.map((g, i) => (
            <Card key={g.title} icon={g.icon} title={g.title} desc={g.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
