"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Rocket,
  LayoutDashboard,
  Brain,
  GraduationCap,
  Circle,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SERVICES } from "@/data/portfolio";

const ICON_MAP = {
  Globe,
  Rocket,
  LayoutDashboard,
  Brain,
  GraduationCap,
};

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-40" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Services</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
              Everything Your Business<br />
              <span className="text-zinc-500">Needs to Grow Digitally.</span>
            </h2>
            <p className="mt-5 text-lg text-zinc-400 leading-relaxed max-w-xl">
              From your first business website to custom software and AI-powered solutions — one partner from idea to launch.
            </p>
          </div>
          <a href="/services" className="btn-secondary text-sm shrink-0" data-testid="services-view-all">
            View all services <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>
        </div>

        {/* Option A: 3-col grid — featured card spans left column across both rows, 2×2 on the right */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => {
            const Icon = (ICON_MAP[s.icon as keyof typeof ICON_MAP] as LucideIcon) || Circle;
            const isFeatured = s.featured;

            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className={`group relative rounded-2xl glass overflow-hidden cursor-default ${
                  isFeatured
                    ? "sm:col-span-2 lg:col-span-1 lg:row-span-2 p-7 md:p-9 flex flex-col"
                    : "p-6 md:p-7"
                }`}
                data-testid={`service-card-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute -inset-24 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: isFeatured
                      ? "radial-gradient(closest-side, rgba(79,70,229,0.22), transparent 60%)"
                      : "radial-gradient(closest-side, rgba(79,70,229,0.14), transparent 60%)",
                  }}
                />

                {/* Featured accent line */}
                {isFeatured && (
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-indigo-500/60 via-cyan-400/40 to-transparent" />
                )}

                <div className={`relative flex ${isFeatured ? "items-start gap-5" : "items-start gap-4"}`}>
                  <div
                    className={`rounded-xl grid place-items-center transition-colors flex-shrink-0 ${
                      isFeatured
                        ? "w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 group-hover:text-cyan-300"
                        : "w-11 h-11 bg-white/[0.03] border border-white/[0.08] text-indigo-300 group-hover:text-cyan-300"
                    }`}
                  >
                    <Icon size={isFeatured ? 20 : 18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3
                      className={`font-medium text-white tighter ${isFeatured ? "text-xl" : "text-lg"}`}
                    >
                      {s.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm text-zinc-400 leading-relaxed`}
                    >
                      {s.desc}
                    </p>
                  </div>
                </div>

                {/* Featured card — popular-with chips fill the extra height */}
                {isFeatured && (
                  <div className="relative flex-grow mt-8 flex flex-col justify-end">
                    <p className="text-[10px] mono uppercase tracking-[0.22em] text-zinc-500 mb-3">
                      Popular with
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["Restaurants", "Schools", "Clinics", "Startups", "Portfolios", "Retail shops"].map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.07] text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className={`relative flex items-center justify-between text-[10px] mono uppercase tracking-[0.24em] text-zinc-400 group-hover:text-white transition-colors ${isFeatured ? "mt-8" : "mt-6"}`}>
                  <span>Service · {String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.6}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
