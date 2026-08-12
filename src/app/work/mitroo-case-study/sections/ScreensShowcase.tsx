"use client";

import { motion } from "framer-motion";
import { MIT_SCREENS } from "@/data/mitroo";
import { SectionHeader } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

const GROUPS: { key: keyof typeof MIT_SCREENS; label: string }[] = [
  { key: "authentication", label: "Authentication" },
  { key: "dashboard", label: "Dashboard" },
  { key: "students", label: "Students" },
  { key: "attendance", label: "Attendance" },
  { key: "fees", label: "Fees" },
  { key: "settings", label: "Settings" },
  { key: "backup", label: "Backup" },
  { key: "support", label: "Support" },
  { key: "legalHelp", label: "Legal & Help" },
];

export default function ScreensShowcase() {
  return (
    <section id="screens" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Screens Showcase"
          title="Every screen, organized by category."
          subtitle="All 14 in-app screens, plus the public help and legal pages — every real screenshot supplied, used once."
        />

        <div className="flex flex-col gap-14">
          {GROUPS.map((group) => {
            const shots = MIT_SCREENS[group.key];
            if (!shots.length) return null;
            return (
              <div key={group.key}>
                <div className="mb-5 text-[11px] mono uppercase tracking-[0.2em] text-zinc-500">{group.label}</div>
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                  {shots.map((s, i) => (
                    <motion.div
                      key={s.file}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                      className="flex flex-col"
                    >
                      <Screenshot src={s.src} alt={s.alt} aspect="9/19" />
                      <div className="mt-3">
                        <h3 className="text-[13.5px] font-medium text-white">{s.title}</h3>
                        <p className="mt-1 text-[12px] leading-relaxed text-zinc-500">{s.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
