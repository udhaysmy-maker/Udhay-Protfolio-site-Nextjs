"use client";

import { ARB_ARCHITECTURE } from "@/data/artistryByMridhula";
import { SectionHeader, Card } from "../ui/Section";

export default function Architecture() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Technical Architecture"
          title="How the pieces fit together."
          subtitle="Server Components, Server Actions and Supabase — one deployable, no separate backend service."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARB_ARCHITECTURE.map((a, i) => (
            <Card key={a.title} icon={a.icon} title={a.title} desc={a.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
