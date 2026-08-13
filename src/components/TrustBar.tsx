"use client";

import Marquee from "react-fast-marquee";
import { TECH_LOGOS } from "@/data/portfolio";

export default function TrustBar() {
  return (
    <section className="relative border-y border-white/[0.06] py-10 md:py-14 bg-black/40" data-testid="trust-bar">
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-6 flex items-center justify-between">
        <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">
          Stack — battle-tested in production
        </span>
        <span className="hidden md:inline text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">
          [ 14+ technologies · shipped ]
        </span>
      </div>
      <Marquee gradient gradientColor="#030303" gradientWidth={120} speed={38} pauseOnHover>
        {TECH_LOGOS.concat(TECH_LOGOS).map((t, i) => (
          <div
            key={i}
            className="mx-10 flex items-center gap-3 text-zinc-400 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
            <span className="text-lg md:text-xl font-medium tight">{t}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
