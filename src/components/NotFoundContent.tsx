"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { PROJECTS } from "@/data/portfolio";

export default function NotFoundContent() {
  const featured = PROJECTS.filter((p) => p.caseStudyUrl).slice(0, 3);

  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main className="relative min-h-[80svh] flex items-center overflow-hidden">
        <div className="glow-orb w-[480px] h-[480px] -top-24 -left-24" style={{ background: "#4F46E5" }} />
        <div className="glow-orb w-[380px] h-[380px] top-1/3 right-0" style={{ background: "#06B6D4" }} />

        <div className="relative max-w-3xl mx-auto px-6 md:px-10 pt-40 pb-24 text-center">
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-500">404</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-medium tighter leading-[1.02] text-white">
            This page doesn&rsquo;t exist.
          </h1>
          <p className="mt-6 text-lg text-zinc-400 leading-relaxed max-w-xl mx-auto">
            The page you&rsquo;re looking for may have moved or never existed. Head back home, or jump straight into a case study.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/" className="btn-primary text-sm" data-testid="404-home">
              <ArrowLeft size={14} strokeWidth={1.7} /> Back to home
            </Link>
            <Link href="/services" className="btn-secondary text-sm" data-testid="404-services">
              View services <ArrowUpRight size={14} strokeWidth={1.7} />
            </Link>
          </div>

          {featured.length > 0 && (
            <div className="mt-16">
              <span className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-500">Or explore a case study</span>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                {featured.map((p) => (
                  <Link
                    key={p.id}
                    href={p.caseStudyUrl!}
                    className="group inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors"
                    data-testid={`404-case-study-${p.id}`}
                  >
                    {p.name}
                    <ArrowUpRight size={13} strokeWidth={1.7} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
