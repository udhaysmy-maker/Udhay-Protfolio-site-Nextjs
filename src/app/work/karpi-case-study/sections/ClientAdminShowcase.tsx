"use client";

import { motion } from "framer-motion";
import { KARPI_CLIENTADMIN_SHOTS, KARPI_CLIENTADMIN_EXPLAIN } from "@/data/karpi";
import { SectionHeader, Card } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

const GROUPS: { key: keyof typeof KARPI_CLIENTADMIN_SHOTS; label: string }[] = [
  { key: "courses", label: "Course Builder" },
  { key: "students", label: "Admissions & Students" },
  { key: "operate", label: "Payments, Chat & Branding" },
];

export default function ClientAdminShowcase() {
  return (
    <section id="client-admin" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Application 02 — Client Admin Portal"
          title="Every academy's own operating system."
          subtitle="Course building, admissions, payments, chat and a white-label storefront — run by the academy's own staff."
        />

        <div className="mb-14 flex flex-col gap-10">
          {GROUPS.map((group) => (
            <div key={group.key}>
              <div className="mb-4 text-[11px] mono uppercase tracking-[0.2em] text-zinc-500">{group.label}</div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {KARPI_CLIENTADMIN_SHOTS[group.key].map((s, i) => (
                  <motion.div
                    key={s.src}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                  >
                    <Screenshot src={s.src} alt={s.alt} caption={s.caption} aspect="16/10" />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KARPI_CLIENTADMIN_EXPLAIN.map((e, i) => (
            <Card key={e.title} icon={e.icon} title={e.title} desc={e.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
