"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import { ScrollProgress, CustomCursor } from "@/components/Chrome";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhatWeBuild from "@/components/WhatWeBuild";
import Manifesto from "@/components/Manifesto";
import FeaturedProjects from "@/components/FeaturedProjects";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import WhyMe from "@/components/WhyMe";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CommandMenu from "@/components/CommandMenu";
import { BackToTop, FloatingContact } from "@/components/Floaters";
import Loader from "@/components/Loader";
import SpiderScrollExperience from "@/components/SpiderScrollExperience";
import { Toaster } from "@/components/ui/sonner";
import { FAQ, PROCESS } from "@/data/portfolio";
import { JsonLd } from "@/lib/structuredData";

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How I Deliver a Software Project",
  description: "A 7-step process from discovery to ongoing support.",
  step: PROCESS.map((p) => ({
    "@type": "HowToStep",
    position: parseInt(p.n),
    name: p.title,
    text: p.desc,
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  const [cmdOpen, setCmdOpen] = useState(false);

  return (
    <div className="App noise">
      <JsonLd data={faqJsonLd} />
      <JsonLd data={howToJsonLd} />
      <Loader />
      <SmoothScroll>
        <CustomCursor />
        <ScrollProgress />
        <Nav onOpenCmd={() => setCmdOpen(true)} />
        <SpiderScrollExperience />

        <main>
          <Hero />
          <WhatWeBuild />
          <Manifesto />
          <FeaturedProjects />
          <Services />
          <Industries />
          <WhyMe />
          <Process />
          <TechStack />
          {/* <Stats /> — hidden for now, uncomment to bring back */}
          <Testimonials />
          <Faq />
          <Blog />
          <Contact />
        </main>

        <Footer />
        <CommandMenu open={cmdOpen} setOpen={setCmdOpen} />
        <BackToTop />
        <FloatingContact />
        <Toaster theme="dark" position="bottom-right" richColors />
      </SmoothScroll>
    </div>
  );
}
