"use client";

import Navigation from "@/components/sections/navigation";
import RestaurantDiscovery from "@/components/sections/restaurant-discovery";
import Footer from "@/components/sections/footer";

export default function ExplorePage() {
  return (
    <main className="min-h-screen overflow-x-hidden pt-[72px] bg-[#1a2f3a]">
      <Navigation />
      <div className="py-12 md:py-20">
        <RestaurantDiscovery />
      </div>
      <Footer />
    </main>
  );
}
