"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { BLOG } from "@/data/portfolio";

const CAT_COLOR: Record<string, string> = {
  Business: "text-emerald-300",
  Education: "text-amber-300",
  Architecture: "text-indigo-300",
  AI: "text-cyan-300",
  Cloud: "text-sky-300",
  Craft: "text-violet-300",
};

const CAT_GRADIENT: Record<string, string> = {
  Business: "from-emerald-900/60 to-emerald-950/80",
  Education: "from-amber-900/60 to-amber-950/80",
  Architecture: "from-indigo-900/60 to-indigo-950/80",
  AI: "from-cyan-900/60 to-cyan-950/80",
  Cloud: "from-sky-900/60 to-sky-950/80",
  Craft: "from-violet-900/60 to-violet-950/80",
};

export default function Blog() {
  return (
    <section id="blog" className="relative py-28 md:py-36" data-testid="blog-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">From the blog</span>
            <h2 className="mt-4 text-4xl md:text-5xl font-medium tighter text-white leading-tight">
              Insights for growing businesses.
            </h2>
          </div>
          <Link href="/blog" className="btn-secondary text-sm" data-testid="blog-all">
            All articles <ArrowUpRight size={14} strokeWidth={1.7} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BLOG.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              data-testid={`blog-card-${i}`}
            >
              <Link
                href={b.slug ? `/blog/${b.slug}` : "/blog"}
                className="group glass rounded-2xl overflow-hidden flex flex-col h-full hover:border-white/[0.18] transition-colors"
              >
                {/* Cover */}
                <div className="relative w-full h-40 overflow-hidden">
                  {b.coverImage ? (
                    <Image
                      src={b.coverImage}
                      alt={b.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${CAT_GRADIENT[b.cat] ?? "from-zinc-800 to-zinc-900"} flex items-center justify-center`}>
                      <span className={`text-[10px] mono uppercase tracking-[0.32em] ${CAT_COLOR[b.cat] ?? "text-zinc-400"} opacity-60`}>
                        {b.cat}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`text-[10px] mono uppercase tracking-[0.24em] ${CAT_COLOR[b.cat] ?? "text-zinc-400"}`}>
                      {b.cat}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 mono">
                      <Clock size={11} strokeWidth={1.5} /> {b.read}
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl text-white font-medium tighter leading-snug flex-1">
                    {b.title}
                  </h3>
                  <div className="mt-4 text-[11px] mono uppercase tracking-[0.24em] text-zinc-400 group-hover:text-white transition-colors flex items-center gap-2">
                    Read article
                    <ArrowUpRight size={13} strokeWidth={1.6} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
