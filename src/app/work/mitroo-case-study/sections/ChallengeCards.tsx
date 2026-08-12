"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MIT_CHALLENGE } from "@/data/mitroo";
import { SectionHeader } from "../ui/Section";

export default function ChallengeCards() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Challenge → Solution"
          title="Four real problems, four shipped fixes."
          subtitle="Grounded in the same problem/solution pairs documented in the case study brief."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {MIT_CHALLENGE.map((c, i) => (
            <motion.div
              key={c.problem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="rounded-2xl glass p-6"
            >
              <span className="text-[10px] mono uppercase tracking-[0.18em] text-rose-300/80">Problem</span>
              <p className="mt-2 text-[14px] leading-relaxed text-zinc-300">{c.problem}</p>

              <div className="mt-4 flex items-center gap-2 text-zinc-600">
                <ArrowRight size={14} strokeWidth={1.8} />
              </div>

              <span className="text-[10px] mono uppercase tracking-[0.18em] text-indigo-300/80">Solution</span>
              <p className="mt-2 text-[14px] leading-relaxed text-zinc-300">{c.solution}</p>

              <div className="mt-4 border-t border-white/[0.06] pt-4">
                <span className="text-[10px] mono uppercase tracking-[0.18em] text-emerald-300/80">Impact</span>
                <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{c.impact}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
