"use client";

import { SB_VALUE } from "@/data/simpleBilling";
import { SectionHeader, Card } from "../ui/Section";

export default function BusinessValue() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Business Value"
          title="What this replaces, in practical terms."
          subtitle="Framed honestly for a pre-release app — capability the app is designed to deliver, not invented metrics."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {SB_VALUE.map((v, i) => (
            <Card key={v.title} icon={v.icon} title={v.title} desc={v.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
