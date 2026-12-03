"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { BlogMeta } from "@/lib/blog";
import { formatDate } from "@/lib/blogUtils";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const CATEGORY_COLORS: Record<string, string> = {
  Business: "text-emerald-300",
  Education: "text-amber-300",
  Architecture: "text-indigo-300",
  AI: "text-cyan-300",
  Cloud: "text-sky-300",
  Craft: "text-violet-300",
};

const CATEGORY_GRADIENT: Record<string, string> = {
  Business: "from-emerald-900/60 to-emerald-950/80",
  Education: "from-amber-900/60 to-amber-950/80",
  Architecture: "from-indigo-900/60 to-indigo-950/80",
  AI: "from-cyan-900/60 to-cyan-950/80",
  Cloud: "from-sky-900/60 to-sky-950/80",
  Craft: "from-violet-900/60 to-violet-950/80",
};

export default function BlogListClient({ posts }: { posts: BlogMeta[] }) {
  return (
    <div className="App noise min-h-screen">
      <Nav onOpenCmd={() => {}} showSearch={false} />
      <main>
        <section className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-28">
          <div className="glow-orb w-[520px] h-[520px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
          <div className="glow-orb w-[400px] h-[400px] top-1/3 right-0" style={{ background: "#06B6D4" }} />

          <div className="relative max-w-5xl mx-auto px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="/#blog"
                className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm mono mb-8"
              >
                <ArrowLeft size={14} strokeWidth={1.6} />
                Back
              </Link>
              <span className="block text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">
                Field notes
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-4 text-[clamp(2.25rem,5.5vw,4.25rem)] font-medium tighter leading-[1.05] text-white max-w-2xl"
            >
              Insights for growing businesses.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-lg leading-relaxed text-zinc-400 max-w-xl"
            >
              Practical articles on websites, software and digital growth for small and medium businesses.
            </motion.p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 md:px-10 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {posts.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group glass rounded-2xl overflow-hidden flex flex-col h-full hover:border-white/[0.18] transition-colors"
                >
                  {/* Cover image */}
                  <div className="relative w-full h-44 overflow-hidden">
                    {post.coverImage ? (
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${CATEGORY_GRADIENT[post.category] ?? "from-zinc-800 to-zinc-900"} flex items-center justify-center`}>
                        <span className={`text-[10px] mono uppercase tracking-[0.32em] ${CATEGORY_COLORS[post.category] ?? "text-zinc-400"} opacity-60`}>
                          {post.category}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-5">
                      <span className={`text-[10px] mono uppercase tracking-[0.24em] ${CATEGORY_COLORS[post.category] ?? "text-zinc-400"}`}>
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 mono">
                        <Clock size={11} strokeWidth={1.5} />
                        {post.readTime}
                      </div>
                    </div>

                    <h2 className="text-xl font-medium tighter text-white leading-snug group-hover:text-white flex-1">
                      {post.title}
                    </h2>

                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-[11px] mono text-zinc-500">
                        {formatDate(post.date)}
                      </span>
                      <span className="text-[11px] mono uppercase tracking-[0.24em] text-zinc-400 group-hover:text-white transition-colors flex items-center gap-1.5">
                        Read
                        <ArrowUpRight size={12} strokeWidth={1.6} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
