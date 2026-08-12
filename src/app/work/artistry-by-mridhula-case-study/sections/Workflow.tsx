"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowDown } from "lucide-react";
import { ARB_WORKFLOW } from "@/data/artistryByMridhula";
import { SectionHeader } from "../ui/Section";

export default function Workflow() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <SectionHeader
          kicker="Content Management Workflow"
          title="From a visitor's click to a live update."
          subtitle="The real data flow, verified against the Server Action and Route Handler code."
          align="center"
        />

        <div className="flex flex-col items-center">
          {ARB_WORKFLOW.map((step, i) => {
            const Icon = (Icons[step.icon as keyof typeof Icons] as LucideIcon) || Icons.Circle;
            return (
              <div key={step.title} className="flex w-full flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex w-full items-center gap-5 rounded-2xl glass p-5"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-400/20 border border-white/[0.08] text-white">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="text-[10px] mono uppercase tracking-[0.2em] text-zinc-500">
                      Step {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mt-0.5 text-[15px] font-medium text-white">{step.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">{step.desc}</p>
                  </div>
                </motion.div>
                {i < ARB_WORKFLOW.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 + 0.1 }}
                    className="py-2 text-zinc-600"
                  >
                    <ArrowDown size={16} strokeWidth={1.6} />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
