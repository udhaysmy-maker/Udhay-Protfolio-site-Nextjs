"use client";

import { motion } from "framer-motion";
import { PB_FINANCE_SHOTS, PB_FINANCE_STATS, PB_FINANCE_EXPLAIN } from "@/data/pbArtAcademy";
import { SectionHeader, Card } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function FinancialManagement() {
  return (
    <section id="finance" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Financial Management"
          title="A single ledger the Owner actually trusts."
          subtitle="Fee collection, discounts and expenses all resolve into one live ledger — the exact figures below are pulled straight from the August 2026 ledger."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] lg:grid-cols-4"
        >
          {PB_FINANCE_STATS.map((s) => (
            <div key={s.label} className="bg-black/60 p-6">
              <div className="text-[10px] mono uppercase tracking-[0.16em] text-zinc-500">
                {s.label}
              </div>
              <div className="mt-2 text-2xl md:text-3xl font-medium tighter text-white">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-zinc-600">{s.sub}</div>
            </div>
          ))}
        </motion.div>

        <div className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PB_FINANCE_SHOTS.map((s, i) => (
            <motion.div
              key={s.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.07 }}
            >
              <Screenshot src={s.src} alt={s.alt} caption={s.caption} aspect={s.aspect} />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PB_FINANCE_EXPLAIN.map((e, i) => (
            <Card key={e.title} icon={e.icon} title={e.title} desc={e.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
