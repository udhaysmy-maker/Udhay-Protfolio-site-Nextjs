"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SB_SCREENS } from "@/data/simpleBilling";
import { SectionHeader } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function ScreensShowcase() {
  return (
    <section id="screens" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Screen Showcase"
          title="Every screen, verified against the widget code."
          subtitle="What each screen does, why it exists, how it improves the workflow, and the implementation detail behind it."
        />

        <div className="flex flex-col gap-16 md:gap-20">
          {SB_SCREENS.map((s, i) => (
            <motion.div
              key={s.file}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="lg:col-span-5">
                <Screenshot src={s.src} alt={s.alt} maxWidth={280} />
              </div>
              <div className="lg:col-span-7">
                <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">
                  Screen · {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-2xl md:text-3xl font-medium tighter text-white">{s.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-zinc-400">{s.purpose}</p>

                <ul className="mt-5 space-y-2">
                  {s.interactions.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[13.5px] text-zinc-400">
                      <Check size={14} strokeWidth={2} className="mt-0.5 shrink-0 text-indigo-300" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl glass p-4">
                  <span className="text-[10px] mono uppercase tracking-[0.18em] text-emerald-300/80">
                    Why It Helps
                  </span>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-400">{s.value}</p>
                </div>

                <div className="mt-3 rounded-xl glass p-4">
                  <span className="text-[10px] mono uppercase tracking-[0.18em] text-indigo-300/80">
                    Technical Implementation
                  </span>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-400">{s.technical}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
