import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { AppPreviewSection } from "@/components/AppPreviewSection";
import { DownloadSection } from "@/components/DownloadSection";
import { InstallGuideSection } from "@/components/InstallGuideSection";
import { AboutSection } from "@/components/AboutSection";
import { SupportSection } from "@/components/SupportSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <AppPreviewSection />
        <DownloadSection />
        <InstallGuideSection />
        <AboutSection />
        <SupportSection />
      </main>
      <Footer />
    </div>
  );
}
