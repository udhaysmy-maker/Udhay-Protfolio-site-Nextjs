"use client";

import { KARPI_SOLUTION_MODULES } from "@/data/karpi";
import { SectionHeader, Card } from "../ui/Section";

export default function Solution() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="The Solution"
          title="Four applications. One backend. Zero cross-tenant risk."
          subtitle="A clear separation of concerns between the four applications, all sitting on one shared, tenant-isolated backend."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KARPI_SOLUTION_MODULES.map((m, i) => (
            <Card key={m.title} icon={m.icon} title={m.title} desc={m.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
