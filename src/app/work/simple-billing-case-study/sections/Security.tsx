"use client";

import { SB_SECURITY } from "@/data/simpleBilling";
import { SectionHeader, Card } from "../ui/Section";

export default function Security() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Security"
          title="A narrow, honest threat model."
          subtitle="Built to stop a casual person browsing an unlocked or lost phone — with a clear, scoped roadmap ahead of launch."
        />

        <div className="mb-4 text-[11px] mono uppercase tracking-[0.2em] text-zinc-500">Implemented Today</div>
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SB_SECURITY.implemented.map((s, i) => (
            <Card key={s.title} icon={s.icon} title={s.title} desc={s.desc} index={i} />
          ))}
        </div>

        <div className="mb-4 text-[11px] mono uppercase tracking-[0.2em] text-zinc-500">Hardening Before Launch</div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SB_SECURITY.roadmap.map((s, i) => (
            <Card key={s.title} icon={s.icon} title={s.title} desc={s.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
