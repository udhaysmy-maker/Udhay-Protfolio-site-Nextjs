"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Command, ArrowUpRight, Search } from "lucide-react";
import { NAV_LINKS, BRAND } from "@/data/portfolio";

export default function Nav({ onOpenCmd, showSearch = true }: { onOpenCmd: () => void; showSearch?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolveHref = (href: string) => (href.startsWith("#") && !isHome ? `/${href}` : href);
  const isActive = (href: string) =>
    href.startsWith("/") && (pathname === href || pathname.startsWith(href + "/"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-black/60 border-b border-white/[0.08] backdrop-blur-xl" : "bg-transparent"
      }`}
      data-testid="site-nav"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 md:h-16 flex items-center justify-between">
        <a href={resolveHref("#top")} className="group flex items-center gap-3" data-testid="nav-logo">
          <span className="relative w-12 h-12 md:w-14 md:h-14 shrink-0">
            <Image src="/logo.png" alt={BRAND.short} fill sizes="56px" className="object-contain" priority />
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm text-white font-medium tighter">{BRAND.name}</span>
            <span className="text-[11px] text-zinc-400 mono uppercase tracking-[0.18em]">AI Software Developer · v1</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1 glass rounded-full px-1 py-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={resolveHref(l.href)}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                isActive(l.href)
                  ? "text-white bg-white/[0.08]"
                  : "text-zinc-300 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {showSearch && (
            <button
              onClick={onOpenCmd}
              data-testid="open-command-menu"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <Search size={13} strokeWidth={1.6} />
              <span>Search</span>
              <kbd className="mono ml-2 px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-[10px]">⌘K</kbd>
            </button>
          )}
          <a href={resolveHref("#contact")} className="btn-primary text-sm" data-testid="nav-cta-lets-talk">
            Let's talk
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </a>
          <button
            className="md:hidden p-2 rounded-lg glass text-white"
            onClick={() => setOpen(!open)}
            data-testid="nav-mobile-toggle"
            aria-label="Toggle menu"
          >
            <div className="w-4 h-[10px] flex flex-col justify-between">
              <span className={`h-[1.5px] bg-white transition-transform ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`h-[1.5px] bg-white transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-black/80 backdrop-blur-xl border-t border-white/[0.06]"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={resolveHref(l.href)}
                  onClick={() => setOpen(false)}
                  className={`py-2 text-sm transition-colors ${
                    isActive(l.href) ? "text-white" : "text-zinc-300 hover:text-white"
                  }`}
                  data-testid={`nav-mobile-${l.label.toLowerCase()}`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
