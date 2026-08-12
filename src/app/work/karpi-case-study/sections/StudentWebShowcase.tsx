"use client";

import { motion } from "framer-motion";
import { KARPI_STUDENTWEB_SHOTS, KARPI_STUDENTWEB_EXPLAIN } from "@/data/karpi";
import { SectionHeader, Card } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function StudentWebShowcase() {
  return (
    <section id="student-web" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Application 03 — Student Web App"
          title="Where the actual learning happens."
          subtitle="Video, chat, assignments, payments and progress — the browser experience students spend the most time in."
        />

        <div className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {KARPI_STUDENTWEB_SHOTS.map((s, i) => (
            <motion.div
              key={s.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            >
              <Screenshot src={s.src} alt={s.alt} caption={s.caption} aspect={s.aspect} />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KARPI_STUDENTWEB_EXPLAIN.map((e, i) => (
            <Card key={e.title} icon={e.icon} title={e.title} desc={e.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
