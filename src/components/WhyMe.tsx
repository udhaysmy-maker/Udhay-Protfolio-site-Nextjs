"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Target,
  Palette,
  ShieldCheck,
  Rocket,
  Handshake,
  Circle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { WHY_ME } from "@/data/portfolio";

const ICON_MAP = {
  MessageCircle,
  Target,
  Palette,
  ShieldCheck,
  Rocket,
  Handshake,
};

export default function WhyMe() {
  return (
    <section id="why" className="relative py-28 md:py-36" data-testid="why-me-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-14">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Why work with me</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            More than a developer.<br />
            <span className="text-gradient-indigo-cyan">A partner in your growth.</span>
          </h2>
          <p className="mt-5 text-lg text-zinc-400 leading-relaxed max-w-xl">
            I bring together thoughtful design, reliable development and clear communication to build solutions that work for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {WHY_ME.map((w, i) => {
            const Icon = (ICON_MAP[w.icon as keyof typeof ICON_MAP] as LucideIcon) || Circle;
            return (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                className="group rounded-xl p-6 md:p-7 glass hover:border-white/[0.18] transition-colors"
                data-testid={`why-card-${i}`}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-400/20 border border-white/[0.08] grid place-items-center text-white group-hover:scale-105 transition-transform duration-300">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 text-base font-medium text-white tighter">{w.title}</h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{w.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
