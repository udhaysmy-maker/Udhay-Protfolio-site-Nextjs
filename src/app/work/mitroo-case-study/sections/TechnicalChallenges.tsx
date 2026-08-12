"use client";

import { motion } from "framer-motion";
import { MIT_TECH_CHALLENGES } from "@/data/mitroo";
import { SectionHeader } from "../ui/Section";

export default function TechnicalChallenges() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Technical Challenges"
          title="Six hard problems, and what shipped."
          subtitle="Every trade-off documented honestly — including the ones taken deliberately."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {MIT_TECH_CHALLENGES.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="rounded-2xl glass p-6"
            >
              <h3 className="text-[16px] font-medium text-white">{c.title}</h3>

              <div className="mt-4 space-y-3">
                <div>
                  <span className="text-[10px] mono uppercase tracking-[0.18em] text-rose-300/80">Challenge</span>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-400">{c.challenge}</p>
                </div>
                <div>
                  <span className="text-[10px] mono uppercase tracking-[0.18em] text-indigo-300/80">Approach</span>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-400">{c.approach}</p>
                </div>
                <div className="border-t border-white/[0.06] pt-3">
                  <span className="text-[10px] mono uppercase tracking-[0.18em] text-emerald-300/80">Result</span>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-400">{c.result}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
