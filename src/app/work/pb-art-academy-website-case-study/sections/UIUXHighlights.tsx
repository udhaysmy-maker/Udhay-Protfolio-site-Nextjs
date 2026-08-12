"use client";

import { PBW_UIUX } from "@/data/pbArtAcademyWebsite";
import { SectionHeader, Card } from "../ui/Section";

export default function UIUXHighlights() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="UI / UX Highlights"
          title="The details that make it feel premium."
          subtitle="Ten small decisions that add up to a site that feels considered, not templated."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PBW_UIUX.map((u, i) => (
            <Card key={u.title} icon={u.icon} title={u.title} desc={u.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
