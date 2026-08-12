"use client";

import { motion } from "framer-motion";
import { ARB_ACHIEVEMENTS } from "@/data/artistryByMridhula";
import { SectionHeader } from "../ui/Section";

export default function Achievements() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader kicker="Key Achievements" title="The build, in numbers." />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {ARB_ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={a.v}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="rounded-2xl glass p-6 text-center"
            >
              <div className="text-3xl md:text-4xl font-medium tighter text-gradient-indigo-cyan">{a.k}</div>
              <div className="mt-2 text-[11px] mono uppercase tracking-[0.16em] text-zinc-500">{a.v}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
