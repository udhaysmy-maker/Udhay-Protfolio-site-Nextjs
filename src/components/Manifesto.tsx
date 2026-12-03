"use client";

import { motion } from "framer-motion";
import { MANIFESTO } from "@/data/portfolio";

export default function Manifesto() {
  return (
    <section id="manifesto" className="relative py-28 md:py-40" data-testid="manifesto-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-20"
        >
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Manifesto</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            Four principles behind<br />
            <span className="text-gradient-huge">every solution I build.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20 md:gap-y-28">
          {MANIFESTO.map((m, i) => (
            <motion.div
              key={m.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="relative"
            >
              <div className="flex items-baseline gap-6 mb-6">
                <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Chapter {m.n}</span>
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-[10px] mono uppercase tracking-[0.28em] text-indigo-300">{m.kicker}</span>
              </div>
              <div className="flex items-start gap-6">
                <div className="hidden md:block text-5xl font-medium tighter text-zinc-700 leading-none">{m.n}</div>
                <div>
                  <h3 className="text-2xl md:text-4xl font-medium tighter text-white leading-tight max-w-lg">
                    {m.title}
                  </h3>
                  <p className="mt-5 text-base text-zinc-400 leading-relaxed max-w-md">{m.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
