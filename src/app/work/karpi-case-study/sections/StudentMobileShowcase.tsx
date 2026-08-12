"use client";

import { motion } from "framer-motion";
import { KARPI_STUDENTMOBILE_SHOTS, KARPI_STUDENTMOBILE_EXPLAIN } from "@/data/karpi";
import { SectionHeader, Card } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function StudentMobileShowcase() {
  return (
    <section id="student-mobile" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Application 04 — Student Mobile App"
          title="The same learning experience, natively."
          subtitle="Expo / React Native, iOS & Android — biometric login, on-device certificates, and genuine feature parity with the web app."
        />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {KARPI_STUDENTMOBILE_SHOTS.map((s, i) => (
            <motion.div
              key={s.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
            >
              <Screenshot src={s.src} alt={s.alt} caption={s.caption} aspect="9/19" />
            </motion.div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KARPI_STUDENTMOBILE_EXPLAIN.map((e, i) => (
            <Card key={e.title} icon={e.icon} title={e.title} desc={e.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
