"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/Floaters";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Challenges from "./sections/Challenges";
import Solution from "./sections/Solution";
import Journey from "./sections/Journey";
import SuperAdminShowcase from "./sections/SuperAdminShowcase";
import ClientAdminShowcase from "./sections/ClientAdminShowcase";
import StudentWebShowcase from "./sections/StudentWebShowcase";
import StudentMobileShowcase from "./sections/StudentMobileShowcase";
import EngineeringHighlights from "./sections/EngineeringHighlights";
import TechStack from "./sections/TechStack";
import KeyFeatures from "./sections/KeyFeatures";
import Results from "./sections/Results";
import Gallery from "./sections/Gallery";
import Closing from "./sections/Closing";

export default function KarpiClient() {
  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main>
        <Hero />
        <About />
        <Challenges />
        <Solution />
        <Journey />
        <SuperAdminShowcase />
        <ClientAdminShowcase />
        <StudentWebShowcase />
        <StudentMobileShowcase />
        <EngineeringHighlights />
        <TechStack />
        <KeyFeatures />
        <Results />
        <Gallery />
        <Closing />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
