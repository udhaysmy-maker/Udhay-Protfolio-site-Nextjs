"use client";

import { motion } from "framer-motion";
import { KARPI_ENGINEERING } from "@/data/karpi";
import { SectionHeader, IconTile } from "../ui/Section";

export default function EngineeringHighlights() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Engineering Challenges"
          title="The problems that were actually hard to solve."
          subtitle="Not a feature list — the specific engineering decisions behind them."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {KARPI_ENGINEERING.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="group rounded-2xl glass p-6 transition-colors duration-300 hover:border-white/[0.18]"
            >
              <IconTile icon={e.icon} className="transition-colors duration-300 group-hover:text-cyan-300" />
              <h3 className="mt-4 text-[16px] font-medium text-white">{e.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{e.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
