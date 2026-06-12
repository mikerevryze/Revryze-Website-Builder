import { useEffect } from "react";
import { useSEO } from "@/hooks/use-seo";
import { TooltipProvider } from "@/components/ui/tooltip";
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
    "Inside the funnel | Revryze",
    "See exactly how Revryze engineers prelaunch revenue — the ads, the phone calls, the close rate, and the data behind it."
  );

  useEffect(() => {
    document.documentElement.classList.add("dark");
    return () => {
      document.documentElement.classList.remove("dark");
    };
  }, []);

  return (
    <TooltipProvider>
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
      </div>
    </TooltipProvider>
  );
}
