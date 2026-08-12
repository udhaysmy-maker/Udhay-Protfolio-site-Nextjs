"use client";

import { motion } from "framer-motion";
import { PBW_TECH_STACK } from "@/data/pbArtAcademyWebsite";
import { SectionHeader } from "../ui/Section";

export default function TechStack() {
  return (
    <section id="stack" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Technology Stack"
          title="A modern, typed frontend — nothing more than it needs."
          subtitle="A Next.js 14 App Router site, styled with Tailwind and animated with Framer Motion."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PBW_TECH_STACK.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              className="rounded-2xl glass p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18]"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[15px] font-medium text-white">{t.name}</h3>
                <span className="whitespace-nowrap rounded-full bg-white/[0.05] border border-white/[0.08] px-2 py-0.5 text-[10px] mono uppercase tracking-[0.1em] text-zinc-400">
                  {t.meta}
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
