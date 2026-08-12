"use client";

import { motion } from "framer-motion";
import { PB_GALLERY } from "@/data/pbArtAcademy";
import { SectionHeader } from "../ui/Section";
import Screenshot from "../ui/Screenshot";

export default function Gallery() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Gallery"
          title="A closer look."
          subtitle="A highlight reel across the platform — each screen appears in full context earlier in this case study."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {PB_GALLERY.map((g, i) => (
            <motion.div
              key={g.src + i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.06 }}
              className={g.size === "lg" ? "md:col-span-2" : "md:col-span-2 lg:col-span-1"}
            >
              <Screenshot
                src={g.src}
                alt={g.alt}
                caption={g.caption}
                aspect={g.size === "lg" ? "16/10" : "4/3"}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
