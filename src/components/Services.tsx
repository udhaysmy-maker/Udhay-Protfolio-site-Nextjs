"use client";

import { motion } from "framer-motion";
import {
  Building2,
  ShoppingCart,
  LayoutDashboard,
  Smartphone,
  Brain,
  Bot,
  Layers,
  CloudCog,
  GitBranch,
  Plug,
  LifeBuoy,
  Circle,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SERVICES } from "@/data/portfolio";

const ICON_MAP = {
  Building2,
  ShoppingCart,
  LayoutDashboard,
  Smartphone,
  Brain,
  Bot,
  Layers,
  CloudCog,
  GitBranch,
  Plug,
  LifeBuoy,
};

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-40" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div className="max-w-3xl">
            <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Services</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
              Full-spectrum engineering,<br />
              <span className="text-zinc-500">one focused partner.</span>
            </h2>
          </div>
          <a href="/services" className="btn-secondary text-sm" data-testid="services-view-all">
            View all services <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => {
            const Icon = (ICON_MAP[s.icon as keyof typeof ICON_MAP] as LucideIcon) || Circle;
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
                className="group relative rounded-2xl p-6 md:p-7 glass overflow-hidden cursor-default"
                data-testid={`service-card-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                <div
                  className="pointer-events-none absolute -inset-24 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: "radial-gradient(closest-side, rgba(79,70,229,0.18), transparent 60%)" }}
                />
                <div className="relative flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/[0.08] grid place-items-center text-indigo-300 group-hover:text-cyan-300 transition-colors">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white tighter">{s.name}</h3>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
                <div className="relative mt-6 flex items-center justify-between text-[10px] mono uppercase tracking-[0.24em] text-zinc-400 group-hover:text-white transition-colors">
                  <span>Service · {String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight size={13} strokeWidth={1.6} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
