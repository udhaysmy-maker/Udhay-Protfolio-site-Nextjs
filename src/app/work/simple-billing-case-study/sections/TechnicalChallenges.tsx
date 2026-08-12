"use client";

import { motion } from "framer-motion";
import { SB_CHALLENGES } from "@/data/simpleBilling";
import { SectionHeader } from "../ui/Section";

export default function TechnicalChallenges() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Technical Challenges"
          title="Problems worth naming, including the ones still open."
          subtitle="Solved problems and scheduled fixes, documented with the same honesty — not hidden behind polish."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {SB_CHALLENGES.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="rounded-2xl glass p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[16px] font-medium text-white">{c.title}</h3>
                <span
                  className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] mono uppercase tracking-[0.1em] ${
                    c.status === "Solved"
                      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                      : "border-amber-400/20 bg-amber-400/10 text-amber-300"
                  }`}
                >
                  {c.status}
                </span>
              </div>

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
