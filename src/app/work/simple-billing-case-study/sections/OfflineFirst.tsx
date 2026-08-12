"use client";

import { motion } from "framer-motion";
import { SB_OFFLINE } from "@/data/simpleBilling";
import { SectionHeader, Prose, Card } from "../ui/Section";

export default function OfflineFirst() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader kicker={SB_OFFLINE.kicker} title={SB_OFFLINE.heading} />

        <div className="mb-12 max-w-3xl">
          <Prose paragraphs={SB_OFFLINE.paragraphs} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SB_OFFLINE.points.map((p, i) => (
            <Card key={p.title} icon={p.icon} title={p.title} desc={p.desc} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-2xl glass p-6"
        >
          <span className="text-[10px] mono uppercase tracking-[0.18em] text-amber-300/80">The Honest Trade-Off</span>
          <p className="mt-2 text-[14px] leading-relaxed text-zinc-400">{SB_OFFLINE.tradeoff}</p>
        </motion.div>
      </div>
    </section>
  );
}
