"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/Floaters";

type ServiceCategory = {
  category: string;
  icon: string;
  blurb: string;
  items: { name: string; desc: string }[];
};

export default function ServicesPageClient({ categories }: { categories: ServiceCategory[] }) {
  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main className="relative">
        {/* Header */}
        <section className="relative pt-40 pb-20 md:pt-48 md:pb-28 overflow-hidden">
          <div className="glow-orb w-[480px] h-[480px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
          <div className="glow-orb w-[380px] h-[380px] top-1/3 right-0" style={{ background: "#06B6D4" }} />
          <div className="relative max-w-7xl mx-auto px-6 md:px-10">
            <Link href="/#services" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors" data-testid="services-back-home">
              <ArrowLeft size={14} strokeWidth={1.7} /> Back to home
            </Link>
            <div className="mt-8 max-w-3xl">
              <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">Services</span>
              <h1 className="mt-4 text-4xl md:text-7xl font-medium tighter leading-[0.98] text-white">
                Every kind of software,<br />
                <span className="text-gradient-indigo-cyan">one partner.</span>
              </h1>
              <p className="mt-6 text-lg text-zinc-400 max-w-2xl leading-relaxed">
                From a first business website to enterprise-grade SaaS — websites, web applications, mobile apps, AI
                solutions, cloud infrastructure and SaaS platforms, built and supported end to end.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        {categories.map((cat, ci) => {
          const CatIcon = (Icons[cat.icon as keyof typeof Icons] as LucideIcon) || Icons.Circle;
          return (
            <section key={cat.category} className="relative py-16 md:py-20" data-testid={`service-category-${ci}`}>
              <div className="max-w-7xl mx-auto px-6 md:px-10">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                  className="flex items-start gap-4 mb-10"
                >
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-400/20 border border-white/[0.08] grid place-items-center text-white">
                    <CatIcon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">
                      Category · {String(ci + 1).padStart(2, "0")}
                    </div>
                    <h2 className="mt-2 text-2xl md:text-4xl font-medium tighter text-white">{cat.category}</h2>
                    <p className="mt-2 text-zinc-400 max-w-xl leading-relaxed">{cat.blurb}</p>
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.45, delay: (i % 3) * 0.05 }}
                      className="group rounded-xl p-5 glass hover:border-white/[0.18] transition-colors"
                      data-testid={`service-item-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    >
                      <h3 className="text-white font-medium tighter">{item.name}</h3>
                      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {/* CTA */}
        <section className="relative py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="glass-strong rounded-3xl p-10 md:p-16 text-center">
              <h2 className="text-3xl md:text-5xl font-medium tighter text-white leading-tight">
                Not sure which service fits?<br />
                <span className="text-gradient-indigo-cyan">Let's talk about your project.</span>
              </h2>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/#contact" className="btn-primary text-sm" data-testid="services-cta-contact">
                  Book a free consultation <ArrowUpRight size={15} strokeWidth={1.7} />
                </Link>
                <Link href="/#work" className="btn-secondary text-sm" data-testid="services-cta-work">
                  See case studies
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
