import { useEffect } from "react";
import { Link } from "wouter";
import { useSEO } from "@/hooks/use-seo";
import TheRail from "@/components/funnel/TheRail";
import Hero from "@/components/funnel/sections/Hero";
import TheMachine from "@/components/funnel/sections/TheMachine";
import FunnelSection from "@/components/funnel/sections/FunnelSection";
import Timeline from "@/components/funnel/sections/Timeline";
import BeTheLead from "@/components/funnel/sections/BeTheLead";
import DataSection from "@/components/funnel/sections/DataSection";
import NurtureAnatomy from "@/components/funnel/sections/NurtureAnatomy";
import Handoff from "@/components/funnel/sections/Handoff";
import FinalCTA from "@/components/funnel/sections/FinalCTA";

export default function Funnel() {
  useSEO(
    "Revryze | The Prelaunch Funnel",
    "How Revryze sells 250 to 300 founding memberships before a studio opens its doors."
  );

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground selection:bg-primary/30 relative overflow-x-hidden">
      <TheRail />
      <main className="md:pl-28 lg:pl-32">
        <Hero />
        <TheMachine />
        <FunnelSection />
        <Timeline />
        <BeTheLead />
        <DataSection />
        <NurtureAnatomy />
        <Handoff />
        <FinalCTA />
      </main>
      <div className="fixed bottom-6 right-6 z-50">
        <Link
          href="/apply"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-105"
        >
          Apply →
        </Link>
      </div>
    </div>
  );
}
