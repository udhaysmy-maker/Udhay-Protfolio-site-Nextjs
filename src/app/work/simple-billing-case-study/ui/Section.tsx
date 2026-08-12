"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function SectionHeader({
  kicker,
  title,
  subtitle,
  align = "left",
}: {
  kicker: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`max-w-2xl mb-12 md:mb-16 ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">{kicker}</span>
      <h2 className="mt-4 text-3xl md:text-5xl font-medium tighter leading-[1.1] text-white">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-zinc-400 leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
}

export function IconTile({ icon, className = "" }: { icon: string; className?: string }) {
  const Icon = (Icons[icon as keyof typeof Icons] as LucideIcon) || Icons.Sparkle;
  return (
    <div
      className={`grid h-11 w-11 place-items-center rounded-xl bg-white/[0.03] border border-white/[0.08] text-indigo-300 ${className}`}
    >
      <Icon size={19} strokeWidth={1.6} />
    </div>
  );
}

export function Card({
  icon,
  title,
  desc,
  index = 0,
}: {
  icon: string;
  title: string;
  desc: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      className="group rounded-2xl glass p-6 transition-colors duration-300 hover:border-white/[0.18]"
    >
      <IconTile icon={icon} className="transition-colors duration-300 group-hover:text-cyan-300" />
      <h3 className="mt-4 text-[15px] font-medium text-white">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{desc}</p>
    </motion.div>
  );
}

export function CardWithImpact({
  icon,
  title,
  desc,
  impact,
  index = 0,
}: {
  icon: string;
  title: string;
  desc: string;
  impact: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
      className="group rounded-2xl glass p-6 transition-colors duration-300 hover:border-white/[0.18]"
    >
      <IconTile icon={icon} className="transition-colors duration-300 group-hover:text-cyan-300" />
      <h3 className="mt-4 text-[15px] font-medium text-white">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{desc}</p>
      <div className="mt-3 border-t border-white/[0.06] pt-3">
        <span className="text-[10px] mono uppercase tracking-[0.18em] text-emerald-300/80">Business Impact</span>
        <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{impact}</p>
      </div>
    </motion.div>
  );
}

export function FeatureCard({
  icon,
  title,
  purpose,
  value,
  implementation,
  index = 0,
}: {
  icon: string;
  title: string;
  purpose: string;
  value: string;
  implementation: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
      className="group rounded-2xl glass p-6 transition-colors duration-300 hover:border-white/[0.18]"
    >
      <IconTile icon={icon} className="transition-colors duration-300 group-hover:text-cyan-300" />
      <h3 className="mt-4 text-[15px] font-medium text-white">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{purpose}</p>
      <div className="mt-3 border-t border-white/[0.06] pt-3">
        <span className="text-[10px] mono uppercase tracking-[0.18em] text-emerald-300/80">Business Value</span>
        <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{value}</p>
      </div>
      <div className="mt-3 border-t border-white/[0.06] pt-3">
        <span className="text-[10px] mono uppercase tracking-[0.18em] text-indigo-300/80">Engineering Implementation</span>
        <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{implementation}</p>
      </div>
    </motion.div>
  );
}

export function CardWithMeta({
  icon,
  title,
  desc,
  metaLabel,
  metaValue,
  index = 0,
}: {
  icon: string;
  title: string;
  desc: string;
  metaLabel: string;
  metaValue: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
      className="group rounded-2xl glass p-6 transition-colors duration-300 hover:border-white/[0.18]"
    >
      <IconTile icon={icon} className="transition-colors duration-300 group-hover:text-cyan-300" />
      <h3 className="mt-4 text-[15px] font-medium text-white">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{desc}</p>
      <div className="mt-3 border-t border-white/[0.06] pt-3">
        <span className="text-[10px] mono uppercase tracking-[0.18em] text-zinc-500">{metaLabel}</span>
        <p className="mt-1 text-[12.5px] leading-relaxed text-zinc-500">{metaValue}</p>
      </div>
    </motion.div>
  );
}

export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-5">
      {paragraphs.map((p, i) => (
        <p key={i} className="text-[17px] leading-relaxed text-zinc-400">
          {p}
        </p>
      ))}
    </div>
  );
}
