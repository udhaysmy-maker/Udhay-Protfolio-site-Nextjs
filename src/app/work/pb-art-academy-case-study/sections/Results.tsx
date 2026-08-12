"use client";

import { motion } from "framer-motion";
import { PB_RESULTS } from "@/data/pbArtAcademy";
import { SectionHeader, IconTile } from "../ui/Section";

export default function Results() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Results"
          title="What changed, day to day."
          subtitle="No fabricated before/after percentages here — just the operational shifts the platform actually made."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PB_RESULTS.map((r, i) => {
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                className="group rounded-2xl glass p-5 transition-colors duration-300 hover:border-white/[0.18]"
              >
                <IconTile icon={r.icon} className="transition-colors duration-300 group-hover:text-cyan-300" />
                <h3 className="mt-4 text-[15px] font-medium text-white">{r.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{r.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
