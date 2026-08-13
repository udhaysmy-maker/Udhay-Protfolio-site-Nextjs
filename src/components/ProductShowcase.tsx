"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Layers,
  Briefcase,
  Globe,
  Palette,
  Smartphone,
  Receipt,
  GraduationCap,
  ActivitySquare,
  Hexagon,
  Server,
  Cloud,
  Box,
  Database,
  Braces,
  Brain,
  CloudCog,
  Sparkle,
  Check,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PRODUCT_SHOWCASE, SHOWCASE_TECH_BADGES } from "@/data/portfolio";

const PRODUCT_ICON_MAP = {
  Layers,
  Briefcase,
  Globe,
  Palette,
  Smartphone,
  Receipt,
  GraduationCap,
  ActivitySquare,
};

const BADGE_ICON_MAP = {
  Hexagon,
  Server,
  Cloud,
  Box,
  Database,
  Smartphone,
  Braces,
  Brain,
  CloudCog,
};

const AUTOPLAY_MS = 5000;

const BADGE_POSITIONS: React.CSSProperties[] = [
  { top: "-7%", left: "-14%" },
  { top: "10%", right: "-16%" },
  { top: "34%", left: "-19%" },
  { top: "58%", right: "-18%" },
  { top: "80%", left: "-12%" },
  { top: "-9%", right: "18%" },
  { bottom: "-8%", left: "22%" },
  { top: "48%", right: "-9%" },
  { bottom: "6%", right: "-15%" },
];

export default function ProductShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = PRODUCT_SHOWCASE[index];
  const Icon = (PRODUCT_ICON_MAP[slide.icon as keyof typeof PRODUCT_ICON_MAP] as LucideIcon) || Layers;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % PRODUCT_SHOWCASE.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused]);

  const go = (next: number) => setIndex((next + PRODUCT_SHOWCASE.length) % PRODUCT_SHOWCASE.length);

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-testid="product-showcase"
    >
      {/* ambient glow, tied to the active slide's accent */}
      <motion.div
        animate={{ background: `radial-gradient(closest-side, ${slide.accent[0]}33, transparent 70%)` }}
        transition={{ duration: 0.8 }}
        className="absolute -inset-12 rounded-[36px] opacity-70 blur-3xl pointer-events-none"
      />

      {/* floating technology badges */}
      {SHOWCASE_TECH_BADGES.map((badge, i) => {
        const BadgeIcon = (BADGE_ICON_MAP[badge.icon as keyof typeof BADGE_ICON_MAP] as LucideIcon) || Sparkle;
        return (
          <motion.div
            key={badge.label}
            className="hidden xl:flex absolute z-20 items-center gap-1.5 glass rounded-full pl-2 pr-3 py-1.5 pointer-events-none"
            style={BADGE_POSITIONS[i % BADGE_POSITIONS.length]}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
            data-testid={`showcase-badge-${badge.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          >
            <BadgeIcon size={12} strokeWidth={1.6} className="text-indigo-300" />
            <span className="text-[10px] mono text-zinc-300 whitespace-nowrap">{badge.label}</span>
          </motion.div>
        );
      })}

      {/* gradient border frame */}
      <motion.div
        animate={{ background: `linear-gradient(135deg, ${slide.accent[0]}90, transparent 45%, ${slide.accent[1]}70)` }}
        transition={{ duration: 0.8 }}
        className="relative z-10 rounded-[26px] p-px shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
      >
        <div className="relative rounded-[25px] glass-strong overflow-hidden">
          {/* top bar */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <AnimatePresence mode="wait">
              <motion.span
                key={slide.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.3 }}
                className="text-[11px] mono text-zinc-400 tracking-wide"
              >
                {slide.name}
              </motion.span>
            </AnimatePresence>
            <div className="flex items-center gap-1.5">
              <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400">
                <span className="absolute inset-0 rounded-full pulse-dot" />
              </span>
              <span className="text-[10px] mono uppercase tracking-[0.18em] text-zinc-400">Live</span>
            </div>
          </div>

          {/* body */}
          {(() => {
            const BodyTag = slide.caseStudyUrl ? (Link as any) : "div";
            const bodyProps = slide.caseStudyUrl
              ? { href: slide.caseStudyUrl, "aria-label": `View ${slide.name} case study` }
              : {};
            return (
              <BodyTag
                {...bodyProps}
                className={`group/body relative block aspect-[4/3] overflow-hidden ${slide.caseStudyUrl ? "cursor-pointer" : ""}`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, scale: 0.97, y: 26, filter: "blur(6px)" }}
                    animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.97, y: -18, filter: "blur(6px)" }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    {slide.image ? (
                      <>
                        <div
                          className="absolute inset-0"
                          style={{ background: `linear-gradient(160deg, ${slide.accent[0]}22, #08080b 82%)` }}
                        >
                          <Image
                            src={slide.image}
                            alt={`${slide.name} product screenshot`}
                            fill
                            sizes="(max-width: 1024px) 0px, 640px"
                            className="object-contain object-center p-4 md:p-6 transition-transform duration-700 group-hover/body:scale-[1.02]"
                            priority={index === 0}
                            loading={index === 0 ? undefined : "lazy"}
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10" />
                      </>
                    ) : (
                      <div
                        className="absolute inset-0"
                        style={{ background: `linear-gradient(160deg, ${slide.accent[0]}22, #050506 72%)` }}
                      >
                        <div className="absolute inset-0 grid-bg-fine opacity-30" />
                        <div className="absolute inset-0 grid place-items-center">
                          <div
                            className="w-16 h-16 md:w-20 md:h-20 rounded-2xl grid place-items-center"
                            style={{ background: `linear-gradient(135deg, ${slide.accent[0]}, ${slide.accent[1]})` }}
                          >
                            <Icon size={30} strokeWidth={1.4} className="text-black/70" />
                          </div>
                        </div>

                        {/* fake chrome lines */}
                        <div className="absolute left-6 top-6 right-6 flex gap-2">
                          <div className="h-2 w-24 rounded-full bg-white/10" />
                          <div className="h-2 w-14 rounded-full bg-white/5" />
                        </div>
                        <div className="absolute left-6 bottom-6 right-6 grid grid-cols-3 gap-2">
                          {[0, 1, 2].map((k) => (
                            <div key={k} className="h-12 md:h-14 rounded-lg bg-white/[0.04] border border-white/[0.06]" />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* status badge */}
                    <div className="absolute top-4 right-4">
                      <span className="text-[10px] mono uppercase tracking-[0.18em] px-2.5 py-1 rounded-full glass-strong text-emerald-300">
                        {slide.status}
                      </span>
                    </div>

                    {/* micro live-activity toast */}
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -6], scale: [0.95, 1, 1, 1] }}
                      transition={{ duration: 3, delay: 1, times: [0, 0.15, 0.85, 1] }}
                      className="absolute bottom-4 left-4 flex items-center gap-2 glass-strong rounded-full pl-2 pr-3 py-1.5"
                    >
                      <span className="w-4 h-4 rounded-full bg-emerald-500/20 grid place-items-center text-emerald-400">
                        <Check size={10} strokeWidth={2.5} />
                      </span>
                      <span className="text-[11px] text-zinc-300 whitespace-nowrap">{slide.event}</span>
                    </motion.div>

                    {/* case-study hover affordance */}
                    {slide.caseStudyUrl && (
                      <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover/body:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full glass-strong px-4 py-2 text-[12px] mono text-white">
                          View case study
                          <ArrowUpRight size={13} strokeWidth={2} />
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </BodyTag>
            );
          })()}

          {/* info panel */}
          <div className="relative px-5 md:px-6 py-5 border-t border-white/[0.06] min-h-[128px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <span className="text-[10px] mono uppercase tracking-[0.2em] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300">
                  {slide.category}
                </span>
                <h3 className="mt-2.5 text-lg md:text-xl font-medium tighter text-white">{slide.name}</h3>
                <p className="mt-1.5 text-[13px] text-zinc-400 leading-relaxed line-clamp-2">{slide.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {slide.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] mono px-2 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* bottom nav */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-white/[0.06]">
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous project"
              data-testid="showcase-prev"
              className="w-7 h-7 rounded-full grid place-items-center text-zinc-500 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <ChevronLeft size={14} strokeWidth={1.8} />
            </button>
            <div className="flex items-center gap-1.5">
              {PRODUCT_SHOWCASE.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => go(i)}
                  aria-label={`Show ${s.name}`}
                  data-testid={`showcase-dot-${i}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-5 bg-white" : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(index + 1)}
              aria-label="Next project"
              data-testid="showcase-next"
              className="w-7 h-7 rounded-full grid place-items-center text-zinc-500 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <ChevronRight size={14} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
