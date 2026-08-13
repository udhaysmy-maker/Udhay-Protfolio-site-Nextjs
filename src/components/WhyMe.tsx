"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Sparkles,
  Lock,
  Search,
  Smartphone,
  Cloud,
  TrendingUp,
  Handshake,
  ShieldCheck,
  Code2,
  Award,
  Sparkle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { WHY_ME } from "@/data/portfolio";

const ICON_MAP = {
  Zap,
  Sparkles,
  Lock,
  Search,
  Smartphone,
  Cloud,
  TrendingUp,
  Handshake,
  ShieldCheck,
  Code2,
  Award,
};

export default function WhyMe() {
  return (
    <section id="why" className="relative py-28 md:py-36" data-testid="why-me-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-14">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Why founders choose me</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            The difference is in the <span className="text-gradient-indigo-cyan">details</span>.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {WHY_ME.map((w, i) => {
            const Icon = (ICON_MAP[w.icon as keyof typeof ICON_MAP] as LucideIcon) || Sparkle;
            return (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.03 }}
                className="group rounded-xl p-4 md:p-5 glass hover:border-white/[0.18] transition-colors"
                data-testid={`why-card-${i}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/25 to-cyan-400/20 border border-white/[0.08] grid place-items-center text-white">
                    <Icon size={14} strokeWidth={1.6} />
                  </div>
                  <div className="text-sm text-white font-medium">{w.title}</div>
                </div>
                <p className="mt-3 text-[13px] text-zinc-400 leading-relaxed">{w.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
