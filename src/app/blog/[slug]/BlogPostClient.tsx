"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import Link from "next/link";
import NextImage from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { BlogPost } from "@/lib/blog";
import { formatDate } from "@/lib/blogUtils";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const mdxComponents = {
  BlogImage: ({ src, alt, caption }: { src: string; alt: string; caption?: string }) => (
    <figure className="my-8">
      <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.08]">
        <NextImage src={src} alt={alt} width={1200} height={630} className="w-full h-auto" />
      </div>
      {caption && <figcaption className="mt-2 text-center text-xs text-zinc-500 mono">{caption}</figcaption>}
    </figure>
  ),
  BlogVideo: ({ src, poster, caption }: { src: string; poster?: string; caption?: string }) => (
    <figure className="my-8">
      <video
        src={src}
        poster={poster}
        controls
        playsInline
        className="w-full rounded-xl border border-white/[0.08] bg-black"
      />
      {caption && <figcaption className="mt-2 text-center text-xs text-zinc-500 mono">{caption}</figcaption>}
    </figure>
  ),
};

const CATEGORY_COLORS: Record<string, string> = {
  Business: "text-emerald-300 border-emerald-400/30 bg-emerald-500/10",
  Education: "text-amber-300 border-amber-400/30 bg-amber-500/10",
  Architecture: "text-indigo-300 border-indigo-400/30 bg-indigo-500/10",
  AI: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10",
  Cloud: "text-sky-300 border-sky-400/30 bg-sky-500/10",
  Craft: "text-violet-300 border-violet-400/30 bg-violet-500/10",
};

export default function BlogPostClient({ post }: { post: BlogPost }) {
  const catStyle = CATEGORY_COLORS[post.category] ?? "text-zinc-300 border-zinc-400/30 bg-zinc-500/10";

  return (
    <div className="App noise min-h-screen">
      <Nav onOpenCmd={() => {}} showSearch={false} />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-40 pb-12 md:pt-48 md:pb-16">
          <div className="glow-orb w-[520px] h-[520px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
          <div className="glow-orb w-[400px] h-[400px] top-1/3 right-0" style={{ background: "#06B6D4" }} />

          <div className="relative max-w-3xl mx-auto px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4 mb-8"
            >
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm mono"
              >
                <ArrowLeft size={14} strokeWidth={1.6} />
                All articles
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <span className={`text-[11px] mono uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${catStyle}`}>
                {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-[11px] text-zinc-500 mono">
                <Clock size={11} strokeWidth={1.5} />
                {post.readTime}
              </span>
              <span className="flex items-center gap-1.5 text-[11px] text-zinc-500 mono">
                <Calendar size={11} strokeWidth={1.5} />
                {formatDate(post.date)}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[clamp(1.875rem,4.5vw,3.25rem)] font-medium tighter leading-[1.08] text-white"
            >
              {post.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-5 text-lg leading-relaxed text-zinc-400"
            >
              {post.excerpt}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
          </div>
        </section>

        {/* Post body */}
        <section className="max-w-3xl mx-auto px-6 md:px-10 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="prose-blog"
          >
            <MDXRemote source={post.content} components={mdxComponents} />
          </motion.div>

          {/* Footer CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 glass rounded-2xl p-8 text-center"
          >
            <div className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400 mb-3">
              Building something?
            </div>
            <h2 className="text-2xl md:text-3xl font-medium tighter text-white mb-4">
              Let's work together.
            </h2>
            <p className="text-zinc-400 text-sm max-w-sm mx-auto mb-6">
              I build websites, web apps, mobile apps, AI systems and SaaS platforms end to end.
            </p>
            <Link href="/#contact" className="btn-primary text-sm inline-flex">
              Start a conversation
            </Link>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
