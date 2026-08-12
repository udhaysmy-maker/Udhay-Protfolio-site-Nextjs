"use client";

import { MIT_SECURITY } from "@/data/mitroo";
import { SectionHeader, Card } from "../ui/Section";

export default function Security() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Security"
          title="Verification at every entry point."
          subtitle="From account creation to a Google Play purchase, nothing is trusted on the client's word alone."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MIT_SECURITY.map((s, i) => (
            <Card key={s.title} icon={s.icon} title={s.title} desc={s.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
