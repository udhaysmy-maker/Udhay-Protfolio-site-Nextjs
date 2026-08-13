"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  HeartPulse,
  Factory,
  ShoppingBag,
  UtensilsCrossed,
  BedDouble,
  HardHat,
  Home,
  Rocket,
  Building2,
  Sparkle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { INDUSTRIES } from "@/data/portfolio";

const ICON_MAP = {
  GraduationCap,
  HeartPulse,
  Factory,
  ShoppingBag,
  UtensilsCrossed,
  BedDouble,
  HardHat,
  Home,
  Rocket,
  Building2,
};

export default function Industries() {
  return (
    <section id="industries" className="relative py-28 md:py-36" data-testid="industries-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-14">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Industries</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            Built for your <span className="text-gradient-indigo-cyan">industry</span>.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {INDUSTRIES.map((ind, i) => {
            const Icon = (ICON_MAP[ind.icon as keyof typeof ICON_MAP] as LucideIcon) || Sparkle;
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.03 }}
                className="group rounded-xl p-4 md:p-5 glass hover:border-white/[0.18] transition-colors"
                data-testid={`industry-card-${ind.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/25 to-cyan-400/20 border border-white/[0.08] grid place-items-center text-white">
                  <Icon size={14} strokeWidth={1.6} />
                </div>
                <div className="mt-3 text-sm text-white font-medium">{ind.name}</div>
                <p className="mt-1.5 text-[13px] text-zinc-400 leading-relaxed">{ind.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
