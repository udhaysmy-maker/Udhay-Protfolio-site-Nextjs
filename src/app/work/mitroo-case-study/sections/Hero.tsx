"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Images } from "lucide-react";
import { MIT_HERO, MIT_BRAND } from "@/data/mitroo";
import Screenshot from "../ui/Screenshot";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-28">
      <div className="glow-orb w-[480px] h-[480px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
      <div className="glow-orb w-[380px] h-[380px] top-1/3 right-0" style={{ background: "#06B6D4" }} />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">{MIT_HERO.kicker}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-4 text-[clamp(2.25rem,5.5vw,4.25rem)] font-medium tighter leading-[1.05] text-white"
            >
              {MIT_HERO.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400"
            >
              {MIT_HERO.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {MIT_HERO.badges.map((b) => (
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
              <a href={`https://${MIT_BRAND.domain}`} target="_blank" rel="noreferrer" className="btn-primary text-sm">
                Help & Docs <ExternalLink size={14} strokeWidth={1.8} />
              </a>
              <a href="#screens" className="btn-secondary text-sm">
                <Images size={14} strokeWidth={1.7} /> View Screens
              </a>
              <a href="#stack" className="btn-secondary text-sm">
                Tech Stack <ArrowUpRight size={14} strokeWidth={1.7} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06]"
            >
              {MIT_HERO.meta.map((s) => (
                <div key={s.label} className="bg-black/60 p-5">
                  <div className="text-[10px] mono uppercase tracking-[0.16em] text-zinc-500">{s.label}</div>
                  <div className="mt-1.5 text-sm font-medium leading-snug text-white">{s.value}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto w-full max-w-[300px]">
              <div className="relative rounded-[2.75rem] border-[10px] border-black bg-black shadow-[0_40px_100px_-20px_rgba(79,70,229,0.35)]">
                <div className="absolute left-1/2 top-0 z-10 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-black" />
                <div className="overflow-hidden rounded-[2.1rem]">
                  <Screenshot src={MIT_HERO.shot.src} alt={MIT_HERO.shot.alt} caption={undefined} aspect="9/19.5" priority />
                </div>
              </div>
              <p className="mt-4 text-center text-[12.5px] text-zinc-500">{MIT_HERO.shot.caption}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
