import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

function Section({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <motion.section initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.4 }} className={className} style={style}>
      {children}
    </motion.section>
  );
}

const Detail = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <p className="text-lg leading-relaxed" style={{ color: "var(--slate)" }}>
    <strong style={{ color: "var(--bone)" }}>{label}</strong> {children}
  </p>
);

export default function HowItWorks() {
  useSEO("How It Works | Revryze", "How Revryze runs founding membership sales before opening and lead handling after opening.");
  const timeline = [
    ["Kickoff call — Day 1.", "Target number, offer, timeline, and access to your studio software."],
    ["Brand immersion — Week 1.", "Voice, pricing, objections, and the local market. Everything our reps need to sound like your studio."],
    ["Build — Week 1–2.", "Nurture sequences, call scripts, CRM pipelines, and reporting built to your brand."],
    ["A2P approval — up to 3 weeks.", "A2P 10DLC registration for the texting number. Filed day one, runs in the background."],
    ["Go live — Week 2–3.", "Leads hit the queue and the phones start."],
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      <Layout>
        <Section className="pt-28 pb-20 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>
              Two programs. One before you open, one after.
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed" style={{ color: "var(--slate)" }}>
              Revryze runs the sales function most locations never staff. Before you open, we sell your founding memberships. Once you're open, we work every lead that comes in. Both run on the same method, the same US-based closers, and the same flat fee.
            </p>
          </div>
        </Section>

        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-6xl grid lg:grid-cols-2 gap-8">
            <article className="rounded-3xl border p-8 md:p-10 space-y-7" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
              <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>Pre-launch — Founding membership sales</h2>
              <Detail label="The problem.">The lease gets signed and the meter starts. Rent, build-out, and payroll all run for months before you collect a dollar. The only thing that closes that gap is a full roster on day one — and nobody on the payroll is built to sell it. The owner is buried in permits and hiring. The staff was brought on to teach class. So the presale slides to next week, every week, and the doors open under-membered against full rent.</Detail>
              <Detail label="What we do.">We own the offer, the media, the follow-up, and every phone and text presale from the day we start through opening plus thirty days. You handle build-out, hiring, and inspection.</Detail>
              <Detail label="The guarantee.">We agree on a member count at opening before the engagement starts, and it goes in the agreement. Flat fee. No revenue share, no per-lead cost, no percentage of what we sell. A salesperson costs you salary whether they hit the number or not. We only look good if you open full.</Detail>
              <Detail label="Engagement:">12–16 weeks, plus opening +30 days. Selling starts one to three weeks after kickoff.</Detail>
            </article>
            <article className="rounded-3xl border p-8 md:p-10 space-y-7" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--mint)" }}>
              <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>Always On — Monthly lead handling for open studios</h2>
              <Detail label="The problem.">A percentage of your members cancel every month, and that number never takes a month off. Nobody on the floor is responsible for replacing it. The front desk is checking someone in, the coach is mid-session, and the lead that came in at 7:40 on a Tuesday night sits in the CRM until somebody finds time tomorrow. By then they've booked somewhere that called back.</Detail>
              <Detail label="What we do.">We take every lead you generate, reach them in under sixty seconds, follow up for weeks, and book them into a first class. Your team sells the membership in the room, where they're strongest. We make sure somebody is standing in front of them.</Detail>
              <Detail label="Coverage:">seven days, nights and weekends included. Flat monthly fee, no per-lead cost, no revenue share.</Detail>
            </article>
          </div>
        </Section>

        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-7" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>How the ads get handled</h2>
            <p className="text-lg leading-relaxed mb-9" style={{ color: "var(--slate)" }}>Creative has to look local or it doesn't convert. Not a stock library, not a national brand reel. The build, the neighborhood, the owner, the coaches getting hired. That footage comes from your side because nobody else can shoot it, and the locations that shoot it outsell the ones that don't. We tell you exactly what to capture and what each asset has to do.</p>
            <p className="text-lg font-bold mb-5" style={{ color: "var(--bone)" }}>Media buying goes one of three ways, your call:</p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                ["We run the media", "strategy, targeting, and spend managed by our team"],
                ["Your vendor runs it", "we work alongside your existing ad partner and feed them what the phones are hearing"],
                ["A preferred partner runs it", "we bring in an ad partner we already work with and manage the relationship"],
              ].map(([title, body]) => (
                <div key={title} className="rounded-2xl border p-7" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
                  <h3 className="font-bold mb-3" style={{ color: "var(--mint)" }}>{title} —</h3>
                  <p className="leading-relaxed" style={{ color: "var(--slate)" }}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--carbon)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-7" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>Works inside your system</h2>
            <p className="text-lg leading-relaxed" style={{ color: "var(--slate)" }}>Outreach runs in our CRM and the outcome gets written into yours, so your front desk sees it the same way they would if the person had walked in and asked. No parallel spreadsheet, no double entry. Mindbody, ClubReady, Glofox, Hapana, Zenoti, and most other studio management platforms.</p>
          </div>
        </Section>

        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>Live inside three weeks</h2>
            <div className="grid md:grid-cols-5 gap-5">
              {timeline.map(([title, body], index) => (
                <div key={title} className="relative rounded-2xl border p-6" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
                  <span className="block font-mono text-sm mb-4" style={{ color: "var(--mint)" }}>0{index + 1}</span>
                  <h3 className="font-bold mb-3" style={{ color: "var(--bone)" }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--slate)" }}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section className="py-24 text-center">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <p className="text-xl md:text-2xl leading-relaxed mb-10" style={{ color: "var(--bone)" }}>We don't take every location. We put a member count in writing, so we only sign locations we believe will hit it. The first call is a discovery call — we look at the market, the build timeline, the price point, and the operator, and decide together whether this is worth doing.</p>
            <Link href="/apply"><Button size="lg" className="h-14 px-8 rounded-full font-bold text-lg" style={{ backgroundColor: "var(--mint)", color: "#000" }}>Book a discovery call →</Button></Link>
            <p className="mt-5 leading-relaxed" style={{ color: "var(--slate)" }}>Thirty minutes. Bring your open date and your build timeline. You'll leave knowing whether we're a fit and exactly what happens next. No pitch deck.</p>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}