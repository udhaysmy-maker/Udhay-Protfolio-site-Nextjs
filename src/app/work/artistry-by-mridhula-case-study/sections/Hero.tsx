"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Images } from "lucide-react";
import { ARB_HERO, ARB_BRAND } from "@/data/artistryByMridhula";
import Screenshot from "../ui/Screenshot";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-28">
      <div className="glow-orb w-[480px] h-[480px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
      <div className="glow-orb w-[380px] h-[380px] top-1/3 right-0" style={{ background: "#06B6D4" }} />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">{ARB_HERO.kicker}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 max-w-4xl text-[clamp(2.25rem,5.5vw,4.25rem)] font-medium tighter leading-[1.05] text-white"
        >
          {ARB_HERO.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400"
        >
          {ARB_HERO.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-6 flex flex-wrap gap-2"
        >
          {ARB_HERO.badges.map((b) => (
            <span key={b} className="text-[11px] mono px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300">
              {b}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href={`https://${ARB_BRAND.domain}`} target="_blank" rel="noreferrer" className="btn-primary text-sm">
            Visit Website <ExternalLink size={14} strokeWidth={1.8} />
          </a>
          <a href="#showcase" className="btn-secondary text-sm">
            <Images size={14} strokeWidth={1.7} /> View Images
          </a>
          <a href="#stack" className="btn-secondary text-sm">
            Tech Stack <ArrowUpRight size={14} strokeWidth={1.7} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-14"
        >
          <Screenshot src={ARB_HERO.shot.src} alt={ARB_HERO.shot.alt} caption={ARB_HERO.shot.caption} aspect="16/9" priority />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-4"
        >
          {ARB_HERO.meta.map((s) => (
            <div key={s.label} className="bg-black/60 p-5">
              <div className="text-[10px] mono uppercase tracking-[0.16em] text-zinc-500">{s.label}</div>
              <div className="mt-1.5 text-sm font-medium leading-snug text-white">{s.value}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
