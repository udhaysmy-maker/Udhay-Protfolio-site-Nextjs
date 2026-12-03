"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, CalendarClock } from "lucide-react";
import { BRAND } from "@/data/portfolio";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 glass rounded-full p-3 hover:bg-white/[0.06] transition-colors"
          aria-label="Back to top"
          data-testid="back-to-top"
        >
          <ArrowUp size={16} strokeWidth={1.7} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function FloatingContact() {
  return (
    <a
      href={BRAND.calendly}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 left-6 z-40 glass rounded-full pl-3 pr-4 py-2.5 flex items-center gap-2 hover:bg-white/[0.06] transition-colors group"
      data-testid="floating-contact"
    >
      <span className="relative w-2 h-2 rounded-full bg-emerald-400">
        <span className="absolute inset-0 rounded-full pulse-dot" />
      </span>
      <CalendarClock size={13} strokeWidth={1.7} className="text-zinc-300" />
      <span className="text-xs text-zinc-200">Book a call</span>
    </a>
  );
}
