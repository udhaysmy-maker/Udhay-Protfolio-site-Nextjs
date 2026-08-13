"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "@/data/portfolio";

export default function Loader({ done }: { done: boolean }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-[100] bg-[#030303] flex items-center justify-center overflow-hidden"
          data-testid="loader"
        >
          <div className="grid-bg absolute inset-0 opacity-40" />
          <div className="glow-orb w-[380px] h-[380px]" style={{ background: "#4F46E5", opacity: 0.35 }} />

          <div className="relative text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-[10px] mono uppercase tracking-[0.3em] text-zinc-400"
            >
              Loading portfolio
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="mt-6 text-4xl md:text-6xl font-medium tighter text-white"
            >
              {BRAND.name}
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 h-[2px] w-56 mx-auto origin-left bg-gradient-to-r from-indigo-500 to-cyan-400"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useLoader(ms = 1500) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), ms);
    return () => clearTimeout(t);
  }, [ms]);
  return done;
}
