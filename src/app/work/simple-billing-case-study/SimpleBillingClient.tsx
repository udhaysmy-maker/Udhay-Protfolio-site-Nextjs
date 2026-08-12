"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/Floaters";

import Hero from "./sections/Hero";
import Overview from "./sections/Overview";
import Problem from "./sections/Problem";
import Solution from "./sections/Solution";
import BusinessValue from "./sections/BusinessValue";
import Architecture from "./sections/Architecture";
import TechStack from "./sections/TechStack";
import Features from "./sections/Features";
import Workflow from "./sections/Workflow";
import ScreensShowcase from "./sections/ScreensShowcase";
import EngineeringHighlights from "./sections/EngineeringHighlights";
import OfflineFirst from "./sections/OfflineFirst";
import Security from "./sections/Security";
import Performance from "./sections/Performance";
import TechnicalChallenges from "./sections/TechnicalChallenges";
import Achievements from "./sections/Achievements";
import Results from "./sections/Results";
import Roadmap from "./sections/Roadmap";
import Lessons from "./sections/Lessons";
import Closing from "./sections/Closing";

export default function SimpleBillingClient() {
  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main>
        <Hero />
        <Overview />
        <Problem />
        <Solution />
        <BusinessValue />
        <Architecture />
        <TechStack />
        <Features />
        <Workflow />
        <ScreensShowcase />
        <EngineeringHighlights />
        <OfflineFirst />
        <Security />
        <Performance />
        <TechnicalChallenges />
        <Achievements />
        <Results />
        <Roadmap />
        <Lessons />
        <Closing />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
