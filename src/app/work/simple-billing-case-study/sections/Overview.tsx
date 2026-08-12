"use client";

import { SB_OVERVIEW } from "@/data/simpleBilling";
import { SectionHeader, Prose } from "../ui/Section";

export default function Overview() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader kicker={SB_OVERVIEW.kicker} title={SB_OVERVIEW.heading} />
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Prose paragraphs={SB_OVERVIEW.paragraphs} />
          </div>
        </div>
      </div>
    </section>
  );
}
