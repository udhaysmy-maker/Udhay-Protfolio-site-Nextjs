"use client";

import { motion } from "framer-motion";
import { KARPI_TECH_STACK } from "@/data/karpi";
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

function StackGroup({ label, items }: { label: string; items: { name: string; meta: string; desc: string }[] }) {
  return (
    <>
      <div className="mb-4 text-[11px] mono uppercase tracking-[0.2em] text-zinc-500">{label}</div>
      <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => (
          <StackCard key={t.name} {...t} index={i} />
        ))}
      </div>
    </>
  );
}

export default function TechStack() {
  return (
    <section id="stack" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Technology Stack"
          title="A well-modularized monolith, not a microservices fleet."
          subtitle="One backend, three Next.js frontends, one Expo mobile app — deliberately sized for the platform's actual scale."
        />

        <StackGroup label="Web Frontends" items={KARPI_TECH_STACK.frontend} />
        <StackGroup label="Mobile" items={KARPI_TECH_STACK.mobile} />
        <StackGroup label="Backend" items={KARPI_TECH_STACK.backend} />
        <StackGroup label="Infrastructure" items={KARPI_TECH_STACK.infra} />
      </div>
    </section>
  );
}
