"use client";

import { motion } from "framer-motion";
import Screenshot from "./Screenshot";

type Shot = {
  file: string;
  src?: string;
  alt: string;
  caption: string;
  size: "full" | "half";
};

export default function ShowcaseGroup({
  index,
  title,
  paragraph,
  shots,
}: {
  index: number;
  title: string;
  paragraph: string;
  shots: Shot[];
}) {
  return (
    <div className="border-t border-white/[0.06] py-16 md:py-20 first:border-t-0 first:pt-0">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4"
        >
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">
            Page {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-2xl md:text-3xl font-medium tighter text-white">{title}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">{paragraph}</p>
        </motion.div>

        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {shots.map((s, i) => (
              <motion.div
                key={s.file}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 2) * 0.08 }}
                className={s.size === "full" ? "sm:col-span-2" : ""}
              >
                <Screenshot src={s.src} alt={s.alt} caption={s.caption} aspect={s.size === "full" ? "16/9" : "4/3"} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
