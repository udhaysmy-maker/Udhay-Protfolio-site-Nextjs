"use client";

import { motion } from "framer-motion";
import { ARB_PROCESS } from "@/data/artistryByMridhula";
import { SectionHeader } from "../ui/Section";

export default function Process() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Development Process"
          title="Nine steps, from discovery to optimization."
        />

        <div className="relative pl-8 md:pl-16">
          <div className="absolute top-0 bottom-0 left-3 md:left-6 w-px bg-white/[0.08]" />
          {ARB_PROCESS.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="relative pb-12 md:pb-16 last:pb-0"
            >
              <div className="absolute -left-[calc(2rem-6px)] md:-left-[calc(4rem-6px)] top-1 w-3 h-3 rounded-full bg-indigo-500 tl-node" />
              <span className="text-[11px] mono uppercase tracking-[0.28em] text-indigo-300">{p.n}</span>
              <h3 className="mt-2 text-xl md:text-2xl font-medium tighter text-white">{p.title}</h3>
              <p className="mt-2 max-w-xl text-zinc-400 text-[14px] leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
