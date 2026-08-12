"use client";

import { motion } from "framer-motion";
import { PB_PERFORMANCE_SHOT, PB_PERFORMANCE_EXPLAIN } from "@/data/pbArtAcademy";
import { SectionHeader, IconTile } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function PerformanceTracking() {
  return (
    <section id="performance" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Performance Tracking"
          title="Every art, every student, tracked to completion."
          subtitle="Tracker, Scoring, Leaderboard and Syllabus share one tab group — a single source of truth for student progress."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="order-2 space-y-5 lg:order-1 lg:col-span-5">
            {PB_PERFORMANCE_EXPLAIN.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex items-start gap-4 rounded-2xl glass p-5"
              >
                <IconTile icon={e.icon} />
                <div>
                  <h3 className="text-[15px] font-medium text-white">{e.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-400">{e.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 lg:col-span-7"
          >
            <Screenshot
              src={PB_PERFORMANCE_SHOT.src}
              alt={PB_PERFORMANCE_SHOT.alt}
              caption={PB_PERFORMANCE_SHOT.caption}
              aspect={PB_PERFORMANCE_SHOT.aspect}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
