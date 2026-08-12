"use client";

import { PBW_CHALLENGES } from "@/data/pbArtAcademyWebsite";
import { SectionHeader, Card } from "../ui/Section";

export default function Challenges() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Challenges"
          title="What made this harder than it looks."
          subtitle="Five real tensions the design had to resolve."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PBW_CHALLENGES.map((c, i) => (
            <Card key={c.title} icon={c.icon} title={c.title} desc={c.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
