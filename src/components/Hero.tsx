"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, ArrowDown, Sparkles } from "lucide-react";
import { BRAND } from "@/data/portfolio";
import ProductShowcase from "@/components/ProductShowcase";

const line = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.08 },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background layers */}
      <motion.div style={{ y }} className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
      <div className="glow-orb w-[520px] h-[520px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
      <div className="glow-orb w-[420px] h-[420px] bottom-0 right-0" style={{ background: "#06B6D4" }} />
      {/* Product showcase (real work, floating app window) */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -60]) }}
        className="absolute right-[-6%] top-[14%] w-[52%] max-w-[640px] hidden lg:block"
      >
        <ProductShowcase />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-32 md:py-40 w-full">
        {/* availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.6 }}
          className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full glass mb-10"
          data-testid="availability-badge"
        >
          <span className="relative w-2 h-2 rounded-full bg-green-400">
            <span className="absolute inset-0 rounded-full pulse-dot" />
          </span>
          <span className="text-[11px] mono uppercase tracking-[0.22em] text-zinc-300">
            Available for New Projects
          </span>
        </motion.div>

        {/* Kinetic headline */}
        <h1 className="text-[clamp(1.875rem,8.3vw,6rem)] lg:text-[clamp(2.75rem,5vw,4.75rem)] xl:text-[clamp(2.75rem,5.2vw,5.5rem)] font-medium tighter leading-[0.95] max-w-6xl lg:max-w-xl xl:max-w-2xl text-white">
          {["Building AI Software,", "Websites & Mobile Apps", "That Grow Businesses."].map((t, i) => (
            <span key={i} className="reveal-mask">
              <motion.span
                custom={i}
                initial="hidden"
                animate="show"
                variants={line}
                className="block will-change-transform"
              >
                {i === 0 ? (
                  <span className="text-gradient-indigo-cyan">{t}</span>
                ) : (
                  t
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-8 max-w-2xl text-lg text-zinc-400 leading-relaxed"
          data-testid="hero-subtitle"
        >
          {BRAND.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#contact" className="btn-primary" data-testid="hero-cta-start-project">
            Let's build your product
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </a>
          <a href="#work" className="btn-secondary" data-testid="hero-cta-view-work">
            <Sparkles size={15} strokeWidth={1.6} />
            View case studies
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-16 md:mt-24 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl"
        >
          {[
            { k: "15+", v: "Solutions Built" },
            { k: "4 yrs", v: "Experience" },
            { k: "AWS Cloud", v: "EC2 • S3 • CloudWatch" },
            { k: "100%", v: "Production Ready" },
          ].map((s) => (
            <div key={s.v}>
              <div className="text-2xl md:text-3xl font-medium tighter text-white">{s.k}</div>
              <div className="text-[11px] mono uppercase tracking-[0.2em] text-zinc-500 mt-1">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500">
        <span className="text-[10px] mono uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} strokeWidth={1.5} />
        </motion.div>
      </div>
    </section>
  );
}
