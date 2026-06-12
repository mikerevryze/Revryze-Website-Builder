import { useEffect } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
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
    <Layout>
      <div className="relative w-full bg-background text-foreground selection:bg-primary/30 overflow-x-hidden">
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
    </Layout>
  );
}
