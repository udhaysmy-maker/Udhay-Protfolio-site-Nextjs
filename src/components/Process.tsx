"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PROCESS } from "@/data/portfolio";

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 20%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="relative py-28 md:py-40" data-testid="process-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">How we work</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            A clear process.<br />
            <span className="text-gradient-indigo-cyan">From idea to launch.</span>
          </h2>
          <p className="mt-5 text-lg text-zinc-400 leading-relaxed max-w-xl">
            No guesswork or unnecessary complexity. Just a transparent process that keeps you informed at every stage.
          </p>
        </div>

        <div ref={ref} className="relative pl-8 md:pl-16">
          <div className="absolute top-0 bottom-0 left-3 md:left-6 w-px bg-white/[0.08]" />
          <motion.div
            style={{ height }}
            className="absolute top-0 left-3 md:left-6 w-px bg-gradient-to-b from-indigo-500 via-cyan-400 to-transparent"
          />
          {PROCESS.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="relative pb-14 md:pb-20 last:pb-0"
              data-testid={`process-step-${p.n}`}
            >
              <div className="absolute -left-[calc(2rem-6px)] md:-left-[calc(4rem-6px)] top-1 w-3 h-3 rounded-full bg-indigo-500 tl-node" />
              <div className="flex items-baseline gap-4 mb-3">
                <span className="text-[11px] mono uppercase tracking-[0.28em] text-indigo-300">{p.n}</span>
                <span className="text-[11px] mono uppercase tracking-[0.28em] text-zinc-400">Phase</span>
              </div>
              <h3 className="text-2xl md:text-4xl font-medium tighter text-white">{p.title}</h3>
              <p className="mt-3 max-w-xl text-zinc-400 text-[15px] leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
