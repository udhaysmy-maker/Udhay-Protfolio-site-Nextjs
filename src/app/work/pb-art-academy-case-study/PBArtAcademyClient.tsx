"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BackToTop } from "@/components/Floaters";

import Hero from "./sections/Hero";
import AboutClient from "./sections/AboutClient";
import Challenges from "./sections/Challenges";
import Solution from "./sections/Solution";
import DashboardAnalytics from "./sections/DashboardAnalytics";
import StudentManagement from "./sections/StudentManagement";
import FinancialManagement from "./sections/FinancialManagement";
import EmployeeManagement from "./sections/EmployeeManagement";
import WhatsAppAutomation from "./sections/WhatsAppAutomation";
import PerformanceTracking from "./sections/PerformanceTracking";
import TechStack from "./sections/TechStack";
import KeyFeatures from "./sections/KeyFeatures";
import Results from "./sections/Results";
import Gallery from "./sections/Gallery";
import Closing from "./sections/Closing";

export default function PBArtAcademyClient() {
  return (
    <div className="App noise">
      <Nav onOpenCmd={() => {}} showSearch={false} />

      <main>
        <Hero />
        <AboutClient />
        <Challenges />
        <Solution />
        <DashboardAnalytics />
        <StudentManagement />
        <FinancialManagement />
        <EmployeeManagement />
        <WhatsAppAutomation />
        <PerformanceTracking />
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
