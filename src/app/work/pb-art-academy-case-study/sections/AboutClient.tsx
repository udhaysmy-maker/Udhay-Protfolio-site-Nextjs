"use client";

import { PB_ABOUT } from "@/data/pbArtAcademy";
import { SectionHeader, Prose } from "../ui/Section";

export default function AboutClient() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader kicker={PB_ABOUT.kicker} title={PB_ABOUT.heading} />
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Prose paragraphs={PB_ABOUT.paragraphs} />
          </div>
        </div>
      </div>
    </section>
  );
}
