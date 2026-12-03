"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, MessageCircle, Mail } from "lucide-react";
import Link from "next/link";
import { BRAND, NAV_LINKS } from "@/data/portfolio";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolveHref = (href: string) => (href.startsWith("#") && !isHome ? `/${href}` : href);
  // The footer's "Work" item points to the dedicated /work case-study hub rather
  // than the homepage's #work section — intentionally different from the header Nav.
  const footerNavHref = (href: string) => (href === "#work" ? "/work" : resolveHref(href));

  return (
    <footer className="relative pt-28 pb-16 border-t border-white/[0.06] overflow-hidden" data-testid="site-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-[clamp(3.5rem,14vw,12rem)] font-medium tighter leading-[0.85] text-gradient-huge select-none">
          Let's build.
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <span className="relative w-8 h-8 rounded-lg overflow-hidden">
                <Image src="/logo.png" alt={BRAND.short} fill sizes="32px" className="object-cover" />
              </span>
              <span className="text-white font-medium">{BRAND.name}</span>
            </div>
            <p className="mt-4 text-zinc-400 text-sm max-w-sm leading-relaxed">
              {BRAND.tagline} Available worldwide — remote-first, async, and outcome-focused.
            </p>
            <a href={`mailto:${BRAND.email}`} className="mt-6 inline-flex items-center gap-2 text-white group" data-testid="footer-email">
              <Mail size={14} strokeWidth={1.7} />
              <span className="tighter">{BRAND.email}</span>
              <ArrowUpRight size={13} strokeWidth={1.7} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div>
            <div className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400 mb-4">Navigate</div>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((n) => (
                <li key={n.href}>
                  <a href={footerNavHref(n.href)} className="text-zinc-400 hover:text-white transition-colors" data-testid={`footer-nav-${n.label.toLowerCase()}`}>
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-zinc-400 hover:text-white transition-colors" data-testid="footer-nav-all-services">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-zinc-400 hover:text-white transition-colors" data-testid="footer-nav-blog">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400 mb-4">Social</div>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={BRAND.linkedin} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-2" data-testid="footer-linkedin">
                  <Linkedin size={13} strokeWidth={1.7} /> LinkedIn
                </a>
              </li>
              <li>
                <a href={BRAND.github} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-2" data-testid="footer-github">
                  <Github size={13} strokeWidth={1.7} /> GitHub
                </a>
              </li>
              <li>
                <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-2" data-testid="footer-whatsapp">
                  <MessageCircle size={13} strokeWidth={1.7} /> WhatsApp
                </a>
              </li>
              <li>
                <a href={BRAND.calendly} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors" data-testid="footer-calendly">
                  Calendly
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.06] flex items-center justify-between flex-wrap gap-4">
          <div className="text-[11px] mono uppercase tracking-[0.24em] text-zinc-400">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
          <div className="text-[11px] mono uppercase tracking-[0.24em] text-zinc-400">
            Crafted with obsession · Deployed globally
          </div>
        </div>
      </div>
    </footer>
  );
}
