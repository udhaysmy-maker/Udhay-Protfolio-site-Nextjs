"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { BLOG } from "@/data/portfolio";

export default function Blog() {
  return (
    <section id="blog" className="relative py-28 md:py-36" data-testid="blog-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Field notes</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-medium tighter text-white leading-tight">
              Writing on shipping software.
            </h2>
          </div>
          <a href="#contact" className="btn-secondary text-sm" data-testid="blog-all">
            All articles <ArrowUpRight size={14} strokeWidth={1.7} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BLOG.map((b, i) => (
            <motion.a
              key={b.title}
              href="#contact"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group glass rounded-2xl p-6 md:p-7 flex items-start gap-6 hover:border-white/[0.18] transition-colors"
              data-testid={`blog-card-${i}`}
            >
              <div className="min-w-[64px]">
                <div className="text-[10px] mono uppercase tracking-[0.24em] text-indigo-300">{b.cat}</div>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] text-zinc-400 mono">
                  <Clock size={11} strokeWidth={1.5} /> {b.read}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl text-white font-medium tighter leading-snug group-hover:text-white">
                  {b.title}
                </h3>
                <div className="mt-4 text-[11px] mono uppercase tracking-[0.24em] text-zinc-400 group-hover:text-zinc-300 transition-colors flex items-center gap-2">
                  Read article
                  <ArrowUpRight size={13} strokeWidth={1.6} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
