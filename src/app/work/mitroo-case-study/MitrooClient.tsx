"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/Floaters";

import Hero from "./sections/Hero";
import Overview from "./sections/Overview";
import RoleTimeline from "./sections/RoleTimeline";
import ChallengeCards from "./sections/ChallengeCards";
import ProductJourney from "./sections/ProductJourney";
import FeatureGrid from "./sections/FeatureGrid";
import ScreensShowcase from "./sections/ScreensShowcase";
import ArchitectureDiagram from "./sections/ArchitectureDiagram";
import EngineeringHighlights from "./sections/EngineeringHighlights";
import TechnicalChallenges from "./sections/TechnicalChallenges";
import Performance from "./sections/Performance";
import Security from "./sections/Security";
import TechStack from "./sections/TechStack";
import Achievements from "./sections/Achievements";
import Results from "./sections/Results";
import Conclusion from "./sections/Conclusion";

export default function MitrooClient() {
  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main>
        <Hero />
        <Overview />
        <RoleTimeline />
        <ChallengeCards />
        <ProductJourney />
        <FeatureGrid />
        <ScreensShowcase />
        <ArchitectureDiagram />
        <EngineeringHighlights />
        <TechnicalChallenges />
        <Performance />
        <Security />
        <TechStack />
        <Achievements />
        <Results />
        <Conclusion />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
