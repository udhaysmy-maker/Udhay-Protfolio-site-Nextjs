"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Rocket,
  ShoppingCart,
  Smartphone,
  Layers,
  Brain,
  GraduationCap,
  Building,
  CloudCog,
  Circle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { WHAT_WE_BUILD } from "@/data/portfolio";

const ICON_MAP = {
  Building2,
  Rocket,
  ShoppingCart,
  Smartphone,
  Layers,
  Brain,
  GraduationCap,
  Building,
  CloudCog,
};

export default function WhatWeBuild() {
  return (
    <section className="relative py-28 md:py-40" data-testid="what-we-build-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">What I build</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            One partner for every kind<br />
            <span className="text-gradient-indigo-cyan">of digital product.</span>
          </h2>
          <p className="mt-6 text-lg text-zinc-400 max-w-xl">
            From a first business website to an enterprise SaaS platform — same craft, same rigor, sized to your project.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHAT_WE_BUILD.map((s, i) => {
            const Icon = (ICON_MAP[s.icon as keyof typeof ICON_MAP] as LucideIcon) || Circle;
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                className="group relative rounded-2xl p-6 md:p-7 glass overflow-hidden cursor-default"
                data-testid={`build-card-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                <div
                  className="pointer-events-none absolute -inset-24 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: "radial-gradient(closest-side, rgba(6,182,212,0.18), transparent 60%)" }}
                />
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-400/20 border border-white/[0.08] grid place-items-center text-white group-hover:scale-110 transition-transform duration-500">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <h3 className="relative mt-5 text-lg font-medium text-white tighter">{s.name}</h3>
                <p className="relative mt-2 text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
