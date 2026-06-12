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
import { useSEO } from "@/hooks/use-seo";

export default function Funnel() {
  useSEO(
    "The Funnel | Revryze",
    "See exactly how Revryze sells 250–300 founding memberships before your studio opens. Walk the full prelaunch system."
  );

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
    </div>
  );
}
