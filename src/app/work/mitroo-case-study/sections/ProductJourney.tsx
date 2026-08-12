"use client";

import { motion } from "framer-motion";
import { MIT_JOURNEY } from "@/data/mitroo";
import { SectionHeader } from "../ui/Section";

export default function ProductJourney() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <SectionHeader
          kicker="Product Journey"
          title="From first sign-up to a phone lost and restored."
          subtitle="The real, end-to-end path an academy owner takes through the app."
          align="center"
        />

        <div className="relative pl-14">
          <div className="absolute top-2 bottom-2 left-5 w-px bg-white/[0.08]" />
          {MIT_JOURNEY.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
              className="relative pb-9 last:pb-0"
            >
              <div className="absolute -left-14 top-0 grid h-10 w-10 place-items-center rounded-full bg-white/[0.03] border border-white/[0.1] text-[12px] mono text-indigo-300">
                {step.n}
              </div>
              <h3 className="text-[15px] font-medium text-white">{step.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-400">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
