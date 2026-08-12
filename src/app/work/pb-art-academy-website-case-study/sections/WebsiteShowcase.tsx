"use client";

import { PBW_SHOWCASE } from "@/data/pbArtAcademyWebsite";
import { SectionHeader } from "../ui/Section";
import ShowcaseGroup from "../ui/ShowcaseGroup";

export default function WebsiteShowcase() {
  return (
    <section id="showcase" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          kicker="Website Showcase"
          title="Seven pages, walked through page by page."
          subtitle="Every screenshot below is the live site — purpose, hierarchy, branding and mobile behavior, page by page."
        />

        <div>
          {PBW_SHOWCASE.map((group, i) => (
            <ShowcaseGroup
              key={group.id}
              index={i}
              title={group.title}
              paragraph={group.paragraph}
              shots={group.shots as any}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
