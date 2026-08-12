"use client";

import { motion } from "framer-motion";
import { PB_WHATSAPP_SHOT, PB_WHATSAPP_EXPLAIN } from "@/data/pbArtAcademy";
import { SectionHeader, IconTile } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function WhatsAppAutomation() {
  return (
    <section id="whatsapp" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="WhatsApp Automation"
          title="Reminders that send themselves — almost."
          subtitle="Filter the right audience, pick a template, and the message arrives pre-composed in WhatsApp."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <Screenshot
              src={PB_WHATSAPP_SHOT.src}
              alt={PB_WHATSAPP_SHOT.alt}
              caption={PB_WHATSAPP_SHOT.caption}
              aspect={PB_WHATSAPP_SHOT.aspect}
            />
          </motion.div>

          <div className="space-y-5 lg:col-span-5">
            {PB_WHATSAPP_EXPLAIN.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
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
        </div>
      </div>
    </section>
  );
}
