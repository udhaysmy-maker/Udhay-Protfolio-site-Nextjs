"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SB_RESULTS } from "@/data/simpleBilling";
import { SectionHeader } from "../ui/Section";

export default function Results() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Final Results"
          title="What this is designed to deliver."
          subtitle="Simple Billing hasn't shipped to a store yet, so there are no production metrics to report — none are invented here. This is the operational capability it's built to deliver on release."
        />
        <div className="flex flex-col gap-3">
          {SB_RESULTS.map((row, i) => (
            <motion.div
              key={row.before}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-2xl glass p-5"
            >
              <p className="text-[14px] leading-relaxed text-zinc-500">{row.before}</p>
              <ArrowRight size={16} strokeWidth={1.8} className="hidden md:block text-zinc-600" />
              <p className="text-[14px] leading-relaxed text-white">{row.after}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
