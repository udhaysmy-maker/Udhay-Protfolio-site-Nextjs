"use client";

import { SB_ARCHITECTURE } from "@/data/simpleBilling";
import { SectionHeader, Card } from "../ui/Section";

export default function Architecture() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Product Architecture"
          title="Single-process, four-layer, no network boundary."
          subtitle="There is no client-server split to diagram because there is no server — every arrow is an in-process Dart call or a platform-channel call to a bundled plugin."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SB_ARCHITECTURE.map((a, i) => (
            <Card key={a.title} icon={a.icon} title={a.title} desc={a.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
