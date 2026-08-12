"use client";

import { motion } from "framer-motion";
import { PB_TECH_STACK, PB_API_ENDPOINTS } from "@/data/pbArtAcademy";
import { SectionHeader } from "../ui/Section";

function StackCard({ name, meta, desc, index }: { name: string; meta: string; desc: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
      className="rounded-2xl glass p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18]"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-medium text-white">{name}</h3>
        <span className="whitespace-nowrap rounded-full bg-white/[0.05] border border-white/[0.08] px-2 py-0.5 text-[10px] mono uppercase tracking-[0.1em] text-zinc-400">
          {meta}
        </span>
      </div>
      <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{desc}</p>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section id="stack" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Technology Stack"
          title="No framework magic — just a stack built to be maintained."
          subtitle="A React 19 SPA talking to a procedural PHP REST API over MySQL, deployed on Hostinger shared hosting."
        />

        <div className="mb-4 text-[11px] mono uppercase tracking-[0.2em] text-zinc-500">
          Frontend
        </div>
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PB_TECH_STACK.frontend.map((t, i) => (
            <StackCard key={t.name} {...t} index={i} />
          ))}
        </div>

        <div className="mb-4 text-[11px] mono uppercase tracking-[0.2em] text-zinc-500">
          Backend
        </div>
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PB_TECH_STACK.backend.map((t, i) => (
            <StackCard key={t.name} {...t} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl glass p-6"
        >
          <div className="mb-4 text-[11px] mono uppercase tracking-[0.2em] text-zinc-500">
            API Endpoints
          </div>
          <div className="flex flex-wrap gap-2">
            {PB_API_ENDPOINTS.map((e) => (
              <span
                key={e}
                className="rounded-full bg-white/[0.03] border border-white/[0.08] px-3 py-1.5 font-mono text-[12px] text-zinc-300"
              >
                {e}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
