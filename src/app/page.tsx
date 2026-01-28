"use client";

import HeroSection from "@/components/sections/hero";
import Footer from "@/components/sections/footer";
import Navigation from "@/components/sections/navigation";
import RareFinds from "@/components/sections/rare-finds";
import CuratedCategories from "@/components/sections/curated-categories";
import MissionStatement from "@/components/sections/mission-statement";
import StatsSection from "@/components/sections/stats-section";
import FeaturesCarousel from "@/components/sections/features-carousel";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden pt-[20px] md:pt-[40px] bg-[#0096D6]">
      <Navigation />
      <HeroSection />
      <CuratedCategories />
      <RareFinds />
      <FeaturesCarousel />
      <MissionStatement />
      <StatsSection />
      <Footer />
    </main>
  );
}
