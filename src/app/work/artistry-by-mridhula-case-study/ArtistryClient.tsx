"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/Floaters";

import Hero from "./sections/Hero";
import Challenge from "./sections/Challenge";
import Objectives from "./sections/Objectives";
import Solution from "./sections/Solution";
import WebsiteShowcase from "./sections/WebsiteShowcase";
import AdminShowcase from "./sections/AdminShowcase";
import SEOEngineering from "./sections/SEOEngineering";
import Workflow from "./sections/Workflow";
import Architecture from "./sections/Architecture";
import TechStack from "./sections/TechStack";
import Features from "./sections/Features";
import BusinessImpact from "./sections/BusinessImpact";
import Process from "./sections/Process";
import Achievements from "./sections/Achievements";
import Highlights from "./sections/Highlights";
import LessonsLearned from "./sections/LessonsLearned";
import Closing from "./sections/Closing";

export default function ArtistryClient() {
  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main>
        <Hero />
        <Challenge />
        <Objectives />
        <Solution />
        <WebsiteShowcase />
        <AdminShowcase />
        <SEOEngineering />
        <Workflow />
        <Architecture />
        <TechStack />
        <Features />
        <BusinessImpact />
        <Process />
        <Achievements />
        <Highlights />
        <LessonsLearned />
        <Closing />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
