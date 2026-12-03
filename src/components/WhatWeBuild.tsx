"use client";

import { motion } from "framer-motion";
import { Globe, GraduationCap, LayoutDashboard, Brain, Circle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { WHAT_WE_BUILD } from "@/data/portfolio";

const ICON_MAP = { Globe, GraduationCap, LayoutDashboard, Brain };

export default function WhatWeBuild() {
  return (
    <section className="relative py-28 md:py-40" data-testid="what-we-build-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">What I Build</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            From Business Ideas to<br />
            <span className="text-gradient-indigo-cyan">Digital Solutions.</span>
          </h2>
          <p className="mt-6 text-lg text-zinc-400 max-w-xl">
            Every solution is designed around your business goals — not technology for its own sake.
          </p>
        </div>

        {/* 2×2 card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {WHAT_WE_BUILD.map((item, i) => {
            const Icon = (ICON_MAP[item.icon as keyof typeof ICON_MAP] as LucideIcon) || Circle;

            return (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 2) * 0.08 }}
                className="group relative rounded-2xl p-7 md:p-10 glass overflow-hidden cursor-default"
                data-testid={`build-card-${item.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute -inset-24 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: `radial-gradient(closest-side, ${item.accent}30, transparent 60%)`,
                  }}
                />

                {/* Bottom accent bar on hover */}
                <div
                  className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-700"
                  style={{ background: `linear-gradient(90deg, ${item.accent}, transparent)` }}
                />

                {/* Icon */}
                <div
                  className="relative w-13 h-13 rounded-2xl grid place-items-center text-white group-hover:scale-105 transition-transform duration-500"
                  style={{
                    width: "3.25rem",
                    height: "3.25rem",
                    background: `linear-gradient(135deg, ${item.accent}40, ${item.accent}20)`,
                    border: `1px solid ${item.accent}35`,
                    boxShadow: `0 0 20px ${item.accent}18`,
                  }}
                >
                  <Icon size={20} strokeWidth={1.5} />
                </div>

                {/* Category chip */}
                <span
                  className="relative mt-5 inline-block text-[10px] mono uppercase tracking-[0.22em]"
                  style={{ color: item.accent }}
                >
                  {item.category}
                </span>

                {/* Title */}
                <h3 className="relative mt-2 text-xl md:text-2xl font-medium text-white tighter leading-[1.1]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="relative mt-3 text-sm text-zinc-400 leading-relaxed max-w-sm">
                  {item.desc}
                </p>

                {/* Example pills */}
                <div className="relative mt-6 flex flex-wrap gap-2">
                  {item.examples.map((ex) => (
                    <span
                      key={ex}
                      className="text-[11px] mono px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-400"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
