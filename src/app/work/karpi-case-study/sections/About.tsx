"use client";

import { KARPI_ABOUT } from "@/data/karpi";
import { SectionHeader, Prose } from "../ui/Section";

export default function About() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader kicker={KARPI_ABOUT.kicker} title={KARPI_ABOUT.heading} />
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <Prose paragraphs={KARPI_ABOUT.paragraphs} />
          </div>
        </div>
      </div>
    </section>
  );
}
