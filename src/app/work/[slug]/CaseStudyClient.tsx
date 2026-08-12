"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/Floaters";
import { PROJECTS } from "@/data/portfolio";

type Project = (typeof PROJECTS)[number];

export default function CaseStudyClient({ project, next }: { project: Project; next: Project }) {
  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main className="relative">
        <section className="relative pt-40 pb-16 md:pt-48 md:pb-20 overflow-hidden">
          <div className="glow-orb w-[480px] h-[480px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
          <div className="glow-orb w-[380px] h-[380px] top-1/3 right-0" style={{ background: "#06B6D4" }} />
          <div className="relative max-w-7xl mx-auto px-6 md:px-10">
            <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors" data-testid="case-study-back">
              <ArrowLeft size={14} strokeWidth={1.7} /> All case studies
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-8"
            >
              <div className="flex items-center gap-3 text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">
                <span>{project.year}</span>
                <span className="w-1 h-1 rounded-full bg-zinc-600" />
                <span>{project.tag}</span>
              </div>
              <h1 className="mt-4 text-4xl md:text-7xl font-medium tighter leading-[0.98] text-white max-w-4xl">
                {project.name}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Hero image */}
        <section className="relative pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[16/9] rounded-2xl overflow-hidden glass"
            >
              <img
                src={project.image}
                alt={project.name}
                loading="lazy"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent pointer-events-none" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
            </motion.div>
          </div>
        </section>

        {/* Problem / Solution / Value */}
        <section className="relative pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { label: "Problem", color: "text-indigo-300", body: project.problem },
              { label: "Solution", color: "text-cyan-300", body: project.solution },
              { label: "Business Value", color: "text-emerald-300", body: project.value },
            ].map((block) => (
              <motion.div
                key={block.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="glass rounded-2xl p-6 md:p-8"
              >
                <div className={`text-[10px] mono uppercase tracking-[0.22em] mb-3 ${block.color}`}>{block.label}</div>
                <p className="text-zinc-300 text-[15px] leading-relaxed">{block.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Stack + impact */}
        <section className="relative pb-24 md:pb-32">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500 mb-4">Technologies</div>
            <div className="flex flex-wrap gap-2 mb-16">
              {project.stack.map((s) => (
                <span key={s} className="text-[12px] mono px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300">
                  {s}
                </span>
              ))}
            </div>

            <div className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500 mb-4">Impact</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.impact.map((m) => (
                <div key={m.v} className="glass rounded-2xl px-6 py-8 text-center">
                  <div className="text-3xl md:text-4xl font-medium tighter text-white">{m.k}</div>
                  <div className="text-[11px] mono uppercase tracking-[0.2em] text-zinc-500 mt-2">{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA + next project */}
        <section className="relative pb-24 md:pb-32">
          <div className="max-w-7xl mx-auto px-6 md:px-10 space-y-8">
            <div className="glass-strong rounded-3xl p-10 md:p-16 text-center">
              <h2 className="text-3xl md:text-5xl font-medium tighter text-white leading-tight">
                Want a result like this<br />
                <span className="text-gradient-indigo-cyan">for your business?</span>
              </h2>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/#contact" className="btn-primary text-sm" data-testid="case-study-cta-contact">
                  Book a free consultation <ArrowUpRight size={15} strokeWidth={1.7} />
                </Link>
              </div>
            </div>

            <Link
              href={`/work/${next.id}`}
              className="group glass rounded-2xl p-6 md:p-8 flex items-center justify-between gap-6 hover:border-white/[0.18] transition-colors"
              data-testid="case-study-next"
            >
              <div>
                <div className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-500">Next case study</div>
                <div className="mt-1 text-xl md:text-2xl font-medium tighter text-white">{next.name}</div>
              </div>
              <ArrowRight size={20} strokeWidth={1.7} className="text-zinc-400 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
