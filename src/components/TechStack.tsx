"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TECH_STACK } from "@/data/portfolio";

export default function TechStack() {
  const [active, setActive] = useState<string | null>(null);
  const cats = Object.keys(TECH_STACK);

  return (
    <section id="stack" className="relative py-28 md:py-40" data-testid="tech-stack">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Stack — battle-tested</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
              Tools I reach for<br />
              <span className="text-zinc-500">without hesitation.</span>
            </h2>
          </div>
          <div className="text-sm text-zinc-400 mono">Hover a category to spotlight.</div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          onMouseLeave={() => setActive(null)}
        >
          {cats.map((cat) => {
            const dim = active && active !== cat;
            return (
              <motion.div
                key={cat}
                onMouseEnter={() => setActive(cat)}
                animate={{ opacity: dim ? 0.35 : 1, filter: dim ? "blur(1.5px)" : "blur(0px)" }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl p-6 cursor-default"
                data-testid={`stack-cat-${cat.toLowerCase()}`}
              >
                <div className="flex items-baseline justify-between mb-5">
                  <h3 className="text-lg font-medium text-white">{cat}</h3>
                  <span className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">
                    {TECH_STACK[cat].length} tools
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TECH_STACK[cat].map((t) => (
                    <span
                      key={t}
                      className="text-[12px] mono px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300 hover:border-indigo-400/50 hover:text-white transition-colors"
                    >
                      {t}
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
