"use client";

import { ARB_SEO_GROUPS } from "@/data/artistryByMridhula";
import { SectionHeader, CardWithImpact } from "../ui/Section";

export default function SEOEngineering() {
  return (
    <section id="seo" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="SEO Engineering"
          title="Twenty-one SEO mechanisms, built in."
          subtitle="Metadata, structured data, semantics and rendering strategy — all native to the Next.js App Router, no third-party SEO plugin."
        />

        {ARB_SEO_GROUPS.map((group) => (
          <div key={group.id} className="mb-14 last:mb-0">
            <h3 className="mb-6 text-[11px] mono uppercase tracking-[0.24em] text-zinc-500">{group.title}</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, i) => (
                <CardWithImpact
                  key={item.title}
                  icon={item.icon}
                  title={item.title}
                  desc={item.desc}
                  impact={item.impact}
                  index={i}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
