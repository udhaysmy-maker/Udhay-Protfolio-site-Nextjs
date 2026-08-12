"use client";

import { motion } from "framer-motion";
import { PB_STUDENT_SHOTS, PB_STUDENT_EXPLAIN } from "@/data/pbArtAcademy";
import { SectionHeader, Card } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function StudentManagement() {
  return (
    <section id="students" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Student Management"
          title="From walk-in to enrolled, in one form."
          subtitle="Registration, batch assignment, daily attendance and monthly reporting — all built around the same student record."
        />

        <div className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PB_STUDENT_SHOTS.map((s, i) => (
            <motion.div
              key={s.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08 }}
            >
              <Screenshot src={s.src} alt={s.alt} caption={s.caption} aspect={s.aspect} />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PB_STUDENT_EXPLAIN.map((e, i) => (
            <Card key={e.title} icon={e.icon} title={e.title} desc={e.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
