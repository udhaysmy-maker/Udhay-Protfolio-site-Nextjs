"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { MIT_ARCHITECTURE } from "@/data/mitroo";
import { SectionHeader } from "../ui/Section";

export default function ArchitectureDiagram() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-6 md:px-10">
        <SectionHeader
          kicker="Technical Architecture"
          title="How the pieces fit together."
          subtitle="Offline-first on the device, server-backed for identity, backup and billing."
          align="center"
        />

        <div className="relative">
          <svg
            className="absolute left-7 top-7 -z-0 h-[calc(100%-3.5rem)] w-px"
            width="1"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="0"
              y1="0"
              x2="0"
              y2="100%"
              stroke="url(#mit-arch-gradient)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="mit-arch-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>

          <div className="flex flex-col gap-8">
            {MIT_ARCHITECTURE.map((step, i) => {
              const Icon = (Icons[step.icon as keyof typeof Icons] as LucideIcon) || Icons.Circle;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative z-10 flex items-start gap-5"
                >
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/25 to-cyan-400/20 border border-white/[0.1] text-white">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <div className="rounded-2xl glass flex-1 p-5">
                    <span className="text-[10px] mono uppercase tracking-[0.2em] text-zinc-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 text-[15px] font-medium text-white">{step.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
