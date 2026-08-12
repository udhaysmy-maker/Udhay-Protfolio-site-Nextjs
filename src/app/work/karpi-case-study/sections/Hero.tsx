"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { KARPI_BRAND, KARPI_HERO, KARPI_SUMMARY } from "@/data/karpi";
import Screenshot from "../ui/Screenshot";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-28">
      <div className="glow-orb w-[480px] h-[480px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
      <div className="glow-orb w-[380px] h-[380px] top-1/3 right-0" style={{ background: "#06B6D4" }} />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-2xl glass">
            {KARPI_BRAND.logo.src ? (
              <Image src={KARPI_BRAND.logo.src} alt={`${KARPI_BRAND.name} logo`} width={40} height={40} className="object-contain" />
            ) : (
              <span className="text-lg font-medium tighter text-white">K</span>
            )}
          </div>
          <div>
            <div className="text-sm font-medium text-white">{KARPI_BRAND.name}</div>
            <div className="text-xs mono text-zinc-500">{KARPI_BRAND.domain}</div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 max-w-4xl text-[clamp(2.25rem,5.5vw,4.25rem)] font-medium tighter leading-[1.05] text-white"
        >
          {KARPI_HERO.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400"
        >
          {KARPI_HERO.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-14"
        >
          <Screenshot
            src={KARPI_HERO.shot.src}
            alt={KARPI_HERO.shot.alt}
            caption={KARPI_HERO.shot.caption}
            aspect="16/9"
            priority
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-3 lg:grid-cols-6"
        >
          {KARPI_SUMMARY.map((s) => (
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
