"use client";

import { motion } from "framer-motion";
import { ARB_WEBSITE_SHOWCASE } from "@/data/artistryByMridhula";
import { SectionHeader } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function WebsiteShowcase() {
  return (
    <section id="showcase" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Website Showcase"
          title="Every public page, screen by screen."
          subtitle="The live site — title, description and business value for every screen."
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {ARB_WEBSITE_SHOWCASE.map((s, i) => (
            <motion.div
              key={s.file}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.07 }}
              className="flex flex-col"
            >
              <Screenshot src={s.src} alt={s.alt} aspect="4/3" />
              <div className="mt-4">
                <h3 className="text-[15px] font-medium text-white">{s.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">{s.desc}</p>
                <div className="mt-3 border-t border-white/[0.06] pt-3">
                  <span className="text-[10px] mono uppercase tracking-[0.18em] text-emerald-300/80">
                    Business Value
                  </span>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-zinc-500">{s.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
