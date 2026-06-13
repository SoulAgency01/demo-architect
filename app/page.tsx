"use client";

import HeroSlider from "@/components/HeroSlider";
import Philosophy from "@/components/Philosophy";
import PortfolioGrid from "@/components/PortfolioGrid";
import Marquee from "@/components/Marquee";
import Manifesto from "@/components/Manifesto";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-[#FFF8DC] text-[#2A1D1C]">
      <HeroSlider />
      <Philosophy />
      <PortfolioGrid />
      <Marquee />
      <Manifesto />
      <CTA />
    </main>
  );
}
