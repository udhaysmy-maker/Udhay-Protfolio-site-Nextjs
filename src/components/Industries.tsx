"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  HeartPulse,
  Factory,
  ShoppingBag,
  UtensilsCrossed,
  Home,
  Circle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { INDUSTRIES } from "@/data/portfolio";

const ICON_MAP = {
  GraduationCap,
  HeartPulse,
  Factory,
  ShoppingBag,
  UtensilsCrossed,
  Home,
};

export default function Industries() {
  return (
    <section id="industries" className="relative py-28 md:py-36" data-testid="industries-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-14">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Industries</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            Built for businesses <span className="text-gradient-indigo-cyan">like yours.</span>
          </h2>
          <p className="mt-5 text-lg text-zinc-400 leading-relaxed max-w-xl">
            Industry-focused digital solutions designed around the way your business operates and serves its customers.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {INDUSTRIES.map((ind, i) => {
            const Icon = (ICON_MAP[ind.icon as keyof typeof ICON_MAP] as LucideIcon) || Circle;
            const isEducation = ind.name === "Education";

            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={`group relative rounded-xl p-5 md:p-6 glass overflow-hidden transition-colors ${
                  isEducation
                    ? "hover:border-indigo-500/40"
                    : "hover:border-white/[0.18]"
                }`}
                data-testid={`industry-card-${ind.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                {/* Education accent line */}
                {isEducation && (
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-indigo-500/70 via-cyan-400/50 to-transparent" />
                )}

                <div
                  className={`w-9 h-9 rounded-lg grid place-items-center text-white transition-colors ${
                    isEducation
                      ? "bg-gradient-to-br from-indigo-500/40 to-cyan-400/30 border border-indigo-500/30 group-hover:from-indigo-500/55 group-hover:to-cyan-400/45"
                      : "bg-gradient-to-br from-indigo-500/20 to-cyan-400/15 border border-white/[0.08]"
                  }`}
                >
                  <Icon size={15} strokeWidth={1.6} />
                </div>
                <div className={`mt-3 text-sm font-medium ${isEducation ? "text-indigo-100" : "text-white"}`}>
                  {ind.name}
                </div>
                <p className="mt-1.5 text-[13px] text-zinc-400 leading-relaxed">{ind.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
