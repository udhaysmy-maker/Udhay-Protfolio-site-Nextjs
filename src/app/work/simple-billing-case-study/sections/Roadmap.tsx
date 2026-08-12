"use client";

import { SB_ROADMAP } from "@/data/simpleBilling";
import { SectionHeader, Card } from "../ui/Section";

export default function Roadmap() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Coming Before Launch"
          title="Actively in development — here's what's next."
          subtitle="A real, prioritized roadmap grounded in this review — not a vague sense that it needs more work."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SB_ROADMAP.map((r, i) => (
            <Card key={r.title} icon={r.icon} title={r.title} desc={r.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
