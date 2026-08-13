"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/Floaters";
import { PROJECTS } from "@/data/portfolio";

const CASE_STUDIES = PROJECTS.filter((p) => p.caseStudyUrl);
const MAX_TAGS = 4;

export default function WorkClient() {
  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main className="relative">
        <section className="relative pt-40 pb-16 md:pt-48 md:pb-20 overflow-hidden">
          <div className="glow-orb w-[480px] h-[480px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
          <div className="glow-orb w-[380px] h-[380px] top-1/3 right-0" style={{ background: "#06B6D4" }} />

          <div className="relative max-w-7xl mx-auto px-6 md:px-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
              data-testid="work-hub-back-home"
            >
              <ArrowLeft size={14} strokeWidth={1.7} /> Back to home
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-8"
            >
              <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">Portfolio</span>
              <h1 className="mt-4 text-4xl md:text-7xl font-medium tighter leading-[0.98] text-white max-w-4xl">
                Selected Work
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-zinc-400 leading-relaxed">
                A selection of products, platforms and digital experiences I&rsquo;ve designed and built.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="relative pb-28 md:pb-40">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {CASE_STUDIES.map((p, i) => {
                const tags = [p.tag, ...p.stack].slice(0, MAX_TAGS);
                const extra = 1 + p.stack.length - MAX_TAGS;
                return (
                  <motion.article
                    key={p.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                    className="group relative flex flex-col rounded-2xl glass overflow-hidden transition-colors duration-300 hover:border-white/[0.18] hover:-translate-y-1"
                    data-testid={`work-card-${p.id}`}
                  >
                    <Link href={p.caseStudyUrl!} className="absolute inset-0 z-10" aria-label={`View the ${p.name} case study`} />

                    <div className={`relative w-full ${p.imageFit === "contain" ? "aspect-[4/3] bg-black/40" : "aspect-[16/10]"}`}>
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] ${
                          p.imageFit === "contain" ? "object-contain p-6" : "object-cover opacity-90 group-hover:opacity-100"
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <span className="absolute top-4 left-4 glass-strong text-[10px] mono uppercase tracking-[0.22em] px-2.5 py-1 rounded-full text-zinc-300">
                        Case {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <h2 className="text-xl md:text-2xl font-medium tighter text-white leading-tight">{p.name}</h2>
                      <p className="mt-3 text-[14px] leading-relaxed text-zinc-400 line-clamp-3">{p.solution}</p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10.5px] mono px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                        {extra > 0 && (
                          <span className="text-[10.5px] mono px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-500">
                            +{extra}
                          </span>
                        )}
                      </div>

                      <div className="mt-6 pt-5 border-t border-white/[0.06] relative z-20">
                        <Link
                          href={p.caseStudyUrl!}
                          className="inline-flex items-center gap-1.5 text-sm text-white font-medium group/link"
                          data-testid={`work-card-view-${p.id}`}
                        >
                          View case study
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.8}
                            className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
