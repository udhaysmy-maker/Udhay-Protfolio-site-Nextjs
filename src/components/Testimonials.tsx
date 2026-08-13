"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/portfolio";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = TESTIMONIALS.length;

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % n), 6500);
    return () => clearInterval(t);
  }, [n]);

  const prev = () => setI((v) => (v - 1 + n) % n);
  const next = () => setI((v) => (v + 1) % n);

  return (
    <section className="relative py-28 md:py-36" data-testid="testimonials-section">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="text-center mb-12">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">What clients say</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-medium tighter text-white leading-tight">
            Trusted by founders who ship.
          </h2>
        </div>

        <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <Quote className="absolute -top-4 -left-4 text-white/[0.04]" size={180} strokeWidth={1} />
          <div className="flex items-center gap-1 justify-center mb-6">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} size={15} strokeWidth={1.5} className="text-amber-300 fill-amber-300" />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
              className="text-center"
              data-testid={`testimonial-${i}`}
            >
              <p className="text-xl md:text-2xl text-white leading-relaxed tighter max-w-3xl mx-auto">
                “{TESTIMONIALS[i].quote}”
              </p>
              <div className="mt-8">
                <div className="text-white font-medium">{TESTIMONIALS[i].name}</div>
                <div className="text-[11px] mono uppercase tracking-[0.24em] text-zinc-400 mt-1">
                  {TESTIMONIALS[i].title}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-3">
            <button onClick={prev} className="glass rounded-full p-2 hover:bg-white/[0.05] transition-colors" data-testid="testimonial-prev" aria-label="Previous">
              <ChevronLeft size={16} strokeWidth={1.6} />
            </button>
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  data-testid={`testimonial-dot-${k}`}
                  className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-white" : "w-1.5 bg-white/20"}`}
                  aria-label={`Show testimonial ${k + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="glass rounded-full p-2 hover:bg-white/[0.05] transition-colors" data-testid="testimonial-next" aria-label="Next">
              <ChevronRight size={16} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
