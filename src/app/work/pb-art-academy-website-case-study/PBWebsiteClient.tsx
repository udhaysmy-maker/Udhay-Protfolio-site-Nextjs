"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/Floaters";

import Hero from "./sections/Hero";
import ClientOverview from "./sections/ClientOverview";
import ProjectGoals from "./sections/ProjectGoals";
import WebsiteShowcase from "./sections/WebsiteShowcase";
import UIUXHighlights from "./sections/UIUXHighlights";
import FeatureHighlights from "./sections/FeatureHighlights";
import TechStack from "./sections/TechStack";
import Challenges from "./sections/Challenges";
import Results from "./sections/Results";
import Closing from "./sections/Closing";

export default function PBWebsiteClient() {
  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main>
        <Hero />
        <ClientOverview />
        <ProjectGoals />
        <WebsiteShowcase />
        <UIUXHighlights />
        <FeatureHighlights />
        <TechStack />
        <Challenges />
        <Results />
        <Closing />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
