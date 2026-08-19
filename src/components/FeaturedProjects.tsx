"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, ChevronDown, Sparkles } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

const INITIAL_VISIBLE = 3;

type Project = (typeof PROJECTS)[number];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${
        i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
      }`}
      data-testid={`project-${p.id}`}
    >
      {/* Media */}
      <div className={`relative group ${p.imageFit === "contain" ? "lg:col-span-5" : "lg:col-span-7"}`}>
        <div
          className={`relative rounded-2xl overflow-hidden glass ${
            p.imageFit === "contain" ? "aspect-[3/4] max-w-[340px] mx-auto" : "aspect-[16/10]"
          }`}
        >
          {p.imageFit === "contain" ? (
            <>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(120% 100% at 20% 0%, rgba(79,70,229,0.4), transparent 55%), radial-gradient(120% 100% at 90% 100%, rgba(6,182,212,0.3), transparent 55%)",
                }}
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute inset-0 flex items-center justify-center p-5">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-auto max-w-full rounded-[1.5rem] object-contain shadow-2xl shadow-black/60 ring-1 ring-white/15 group-hover:scale-[1.03] transition-all duration-[900ms] ease-out"
                />
              </div>
            </>
          ) : (
            <img
              src={p.image}
              alt={p.name}
              loading="lazy"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-[900ms] ease-out"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl" />
          <div className="absolute -inset-32 opacity-40 group-hover:opacity-70 transition-opacity duration-700"
               style={{ background: "radial-gradient(closest-side, rgba(79,70,229,0.35), transparent 60%)" }}
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="glass-strong text-[10px] mono uppercase tracking-[0.22em] px-2.5 py-1 rounded-full text-zinc-300">
              {p.year}
            </span>
            <span className="glass-strong text-[10px] mono uppercase tracking-[0.22em] px-2.5 py-1 rounded-full text-zinc-300">
              {p.tag}
            </span>
          </div>
        </div>
      </div>

      {/* Text */}
      <div className={p.imageFit === "contain" ? "lg:col-span-7" : "lg:col-span-5"}>
        <div className="flex items-baseline gap-4 mb-4">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">
            Case {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex-1 h-px bg-white/10" />
        </div>
        <h3 className="text-3xl md:text-5xl font-medium tighter text-white leading-tight">{p.name}</h3>
        <div className="mt-6 space-y-4">
          <div>
            <div className="text-[10px] mono uppercase tracking-[0.22em] text-indigo-300 mb-1">Problem</div>
            <p className="text-zinc-400 text-[15px] leading-relaxed">{p.problem}</p>
          </div>
          <div>
            <div className="text-[10px] mono uppercase tracking-[0.22em] text-cyan-300 mb-1">Solution</div>
            <p className="text-zinc-400 text-[15px] leading-relaxed">{p.solution}</p>
          </div>
          <div>
            <div className="text-[10px] mono uppercase tracking-[0.22em] text-emerald-300 mb-1">Business Value</div>
            <p className="text-zinc-400 text-[15px] leading-relaxed">{p.value}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="text-[11px] mono px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {p.impact.map((m) => (
            <div key={m.v} className="glass rounded-xl px-3 py-3">
              <div className="text-lg md:text-xl font-medium tighter text-white">{m.k}</div>
              <div className="text-[10px] mono uppercase tracking-[0.2em] text-zinc-400 mt-1">{m.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={p.id === "karpi-lms" ? "#contact" : p.caseStudyUrl || `/work/${p.id}`}
            className="btn-primary text-sm"
            data-testid={`project-view-${p.id}`}
          >
            Case study <ArrowUpRight size={14} strokeWidth={1.7} />
          </a>
          <a href="#contact" className="btn-secondary text-sm" data-testid={`project-demo-${p.id}`}>
            <ExternalLink size={13} strokeWidth={1.7} /> Live demo
          </a>
          <a href="#contact" className="btn-secondary text-sm" data-testid={`project-github-${p.id}`}>
            <Github size={13} strokeWidth={1.7} /> Code
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedProjects() {
  const [showAll, setShowAll] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const baseProjects = PROJECTS.slice(0, INITIAL_VISIBLE);
  const extraProjects = PROJECTS.slice(INITIAL_VISIBLE);
  const remaining = extraProjects.length;

  const handleShowLess = () => {
    // Start scrolling to the anchor while it's still above the (about to collapse)
    // extra cards, so the browser's smooth-scroll target stays valid through the collapse.
    anchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setShowAll(false);
  };

  return (
    <section id="work" className="relative py-28 md:py-40" data-testid="featured-projects">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16 md:mb-24">
          <div>
            <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Selected work · 2022 — 2025</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
              Case studies, not screenshots.
            </h2>
          </div>
          <a href="#contact" className="btn-secondary text-sm" data-testid="all-work-cta">
            Discuss your project <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>
        </div>

        <div className="flex flex-col gap-24 md:gap-32">
          {baseProjects.map((p, i) => (
            <ProjectCard key={p.id} p={p} i={i} />
          ))}
        </div>

        {/* Stable scroll anchor: sits right after the always-visible cards, so its
            position on the page never shifts when the extra cards expand/collapse. */}
        <div ref={anchorRef} className="scroll-mt-28" />

        {showAll && (
          <div className="flex flex-col gap-24 md:gap-32 mt-24 md:mt-32">
            {extraProjects.map((p, i) => (
              <ProjectCard key={p.id} p={p} i={i + INITIAL_VISIBLE} />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!showAll && remaining > 0 ? (
            <motion.div
              key="show-more"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative mt-20 md:mt-28 flex flex-col items-center"
            >
              {/* connecting line hinting there's more below */}
              <div className="h-16 w-px bg-gradient-to-b from-white/15 to-transparent" />

              <motion.button
                type="button"
                onClick={() => setShowAll(true)}
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary relative mt-2 text-sm pl-3"
                data-testid="show-more-projects"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 text-[11px] mono font-semibold">
                  +{remaining}
                </span>
                Show {remaining} more case {remaining === 1 ? "study" : "studies"}
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <ChevronDown size={16} strokeWidth={2} />
                </motion.span>
              </motion.button>
              <span className="mt-4 text-[11px] mono uppercase tracking-[0.2em] text-zinc-400">
                Karpi LMS, Mitróo, Simple Billing &amp; more
              </span>
            </motion.div>
          ) : (
            showAll && (
              <motion.div
                key="show-less"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-20 md:mt-28 flex justify-center"
              >
                <button
                  type="button"
                  onClick={handleShowLess}
                  className="btn-secondary text-sm"
                  data-testid="show-less-projects"
                >
                  <Sparkles size={14} strokeWidth={1.7} />
                  Show less
                </button>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
