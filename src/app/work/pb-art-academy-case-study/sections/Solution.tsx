"use client";

import { PB_SOLUTION_MODULES, PB_HERO } from "@/data/pbArtAcademy";
import { SectionHeader, Card } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function Solution() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="The Solution"
          title="After: one platform, eight modules, zero paper."
          subtitle="Every challenge above maps to a purpose-built module — each one scoped to exactly the role that needs it."
        />

        <div className="mb-14">
          <Screenshot
            src={PB_HERO.shot.src}
            alt={PB_HERO.shot.alt}
            caption="The Owner's dashboard — the single screen every module below feeds into"
            aspect="16/9"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PB_SOLUTION_MODULES.map((m, i) => (
            <Card key={m.title} icon={m.icon} title={m.title} desc={m.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
