import React, { useState } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { BookCallLink } from "@/components/BookCallLink";

function Section({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <motion.section
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4 }}
      className={className}
      style={style}
    >
      {children}
    </motion.section>
  );
}

const services = [
  {
    id: "os",
    title: "Prelaunch OS",
    tagline: "The system, in your hands.",
    involvement: "1 / 3",
    fillWidth: "33.33%",
    description:
      "For operators with a dedicated sales team who need the machine. We install the complete prelaunch operating system into your CRM.",
    features: [
      "Founding offer architecture and pricing tiers, documented for your team",
      "CRM build, pipelines, and automations",
      "Nurture sequences and call scripts written to your brand",
      "Reporting built against a target number",
      "You run the ads and the phones with our system",
    ],
    cta: "Apply to see if you qualify",
    popular: false,
  },
  {
    id: "conversion",
    title: "Conversion Engineering",
    tagline: "We make your team close like ours.",
    involvement: "2 / 3",
    fillWidth: "66.66%",
    description:
      "Everything in the Prelaunch OS, plus active performance management of your team. We engineer the close.",
    features: [
      "Everything in Prelaunch OS",
      "We train your team on the scripts and objection handling",
      "We build and manage the follow-up cadence",
      "Media strategy and targeting guidance",
      "Weekly coaching against the target number",
    ],
    cta: "Apply to see if you qualify",
    popular: false,
  },
  {
    id: "full",
    title: "Revryze Full Deploy",
    tagline: "We run the entire prelaunch.",
    involvement: "3 / 3",
    fillWidth: "100%",
    description:
      "The flagship done-for-you service. We own the ads, the follow-up, and phone pre-sales through opening +30 days. The member-count guarantee lives at this tier.",
    popular: true,
    features: [
      "Founding offer architecture and pricing tiers",
      "Media strategy, targeting, and spend",
      "CRM build, pipelines, and automations",
      "Community-driven lead generation",
      "All phone and text pre-sales, closed by US-based reps",
      "Memberships loaded into your studio software",
      "Weekly reporting against the target number",
      "Coverage through opening plus thirty days",
    ],
    cta: "Apply to see if you qualify",
  },
];

export default function Services() {
  useSEO("Services | Revryze", "Prelaunch OS, Conversion Engineering, and Revryze Full Deploy for franchise brands.");
  const [activeTier, setActiveTier] = useState<string | null>("full");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout>
        {/* Tier selector */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h1
                className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                Engineering the launch.
              </h1>
              <p className="text-xl" style={{ color: "var(--slate)" }}>
                Three ways to work with us, based on your internal team. Member-count guarantee applies at Full Deploy.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {services.map((tier) => {
                const isActive = activeTier === tier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={() => setActiveTier(tier.id)}
                    className="relative rounded-3xl cursor-pointer transition-all duration-300 overflow-hidden border-2 flex flex-col"
                    style={{
                      backgroundColor: isActive ? "var(--carbon)" : "var(--ink)",
                      borderColor: isActive
                        ? tier.popular
                          ? "var(--mint)"
                          : "var(--border-subtle)"
                        : "var(--border-subtle)",
                      boxShadow: isActive && tier.popular
                        ? "0 0 30px rgba(43,240,166,0.15)"
                        : undefined,
                    }}
                  >
                    {tier.popular && (
                      <div
                        className="absolute top-0 inset-x-0 text-xs font-bold uppercase tracking-widest text-center py-1.5"
                        style={{ backgroundColor: "var(--mint)", color: "#000" }}
                      >
                        Most popular
                      </div>
                    )}

                    <div className={`p-8 flex-1 flex flex-col ${tier.popular ? "pt-12" : ""}`}>
                      <div
                        className="text-xs font-bold tracking-widest uppercase mb-2"
                        style={{ color: "var(--slate)" }}
                      >
                        Revryze involvement: {tier.involvement}
                      </div>

                      {/* Involvement meter */}
                      <div
                        className="h-1.5 w-full rounded-full overflow-hidden mb-6"
                        style={{ backgroundColor: "var(--border-subtle)" }}
                      >
                        <div
                          className="h-full transition-all duration-500 ease-out"
                          style={{
                            width: isActive ? tier.fillWidth : "0%",
                            backgroundColor: "var(--mint)",
                          }}
                        />
                      </div>

                      <h3
                        className="text-3xl font-bold mb-2"
                        style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                      >
                        {tier.title}
                      </h3>
                      <p
                        className="text-lg font-medium mb-6"
                        style={{ color: isActive ? "var(--mint)" : "var(--slate)" }}
                      >
                        "{tier.tagline}"
                      </p>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="flex-1 flex flex-col overflow-hidden"
                          >
                            <p className="mb-8 leading-relaxed" style={{ color: "var(--slate)" }}>
                              {tier.description}
                            </p>
                            <ul className="space-y-4 mb-8 flex-1">
                              {tier.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm">
                                  <svg
                                    className="w-5 h-5 shrink-0 mt-0.5"
                                    style={{ color: "var(--mint)" }}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  <span style={{ color: "var(--bone)" }}>{feature}</span>
                                </li>
                              ))}
                            </ul>
                            <Link href="/apply" className="mt-auto">
                              <Button
                                className="w-full h-12 rounded-xl font-bold active:scale-[0.98] transition-transform"
                                style={
                                  tier.popular
                                    ? { backgroundColor: "var(--mint)", color: "#000" }
                                    : {
                                        backgroundColor: "transparent",
                                        border: "1px solid var(--border-subtle)",
                                        color: "var(--bone)",
                                      }
                                }
                              >
                                {tier.cta}
                              </Button>
                            </Link>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Section>

        {/* What guaranteed means — Full Deploy only */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="flex items-start gap-4 mb-8">
              <div
                className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
                style={{ backgroundColor: "rgba(43,240,166,0.12)", color: "var(--mint)" }}
              >
                Full Deploy only
              </div>
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              What "guaranteed" actually means.
            </h2>
            <div
              className="rounded-3xl p-8 md:p-12 border"
              style={{ backgroundColor: "var(--carbon)", borderColor: "var(--mint)" }}
            >
              <p className="text-xl leading-relaxed mb-8" style={{ color: "var(--slate)" }}>
                Before we engage, we agree on a founding-member target based on your break-even numbers and local
                market viability. That number is written into our agreement.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {[
                  {
                    n: "1",
                    title: "We set the number",
                    body: "Target is based on your actual fixed costs and our market read, not a round number.",
                  },
                  {
                    n: "2",
                    title: "We hit it or keep going",
                    body: "If we don't reach the agreed count by opening day, we continue working at no additional cost until we do.",
                  },
                  {
                    n: "3",
                    title: "Flat fee. No retainers.",
                    body: "No percentage of revenue. No upsells mid-campaign. One agreed price, one guaranteed outcome.",
                  },
                ].map((item) => (
                  <div key={item.n} className="relative">
                    <div
                      className="text-5xl font-extrabold absolute top-0 right-0 select-none leading-none"
                      style={{ color: "var(--border-subtle)", fontFamily: "var(--app-font-display)" }}
                    >
                      {item.n}
                    </div>
                    <h3 className="text-lg font-bold mb-2 pr-8" style={{ color: "var(--bone)" }}>
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--slate)" }}>
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
              <div
                className="rounded-xl p-4 text-sm font-mono"
                style={{ backgroundColor: "var(--ink)", color: "var(--slate)" }}
              >
                We only win when you open full. That's the only alignment that works.
              </div>
            </div>
          </div>
        </Section>

        {/* Media handling options */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Who runs the media? Your call.
            </h2>
            <p className="text-lg mb-10" style={{ color: "var(--slate)" }}>
              Lead generation works three ways. Pick the one that fits how you already operate.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  n: "A",
                  title: "We run the media",
                  body: "Revryze owns strategy, targeting, and spend. One team accountable for cost per member.",
                },
                {
                  n: "B",
                  title: "Your vendor runs it",
                  body: "You keep your current agency. We plug their leads into our follow-up and closing system.",
                },
                {
                  n: "C",
                  title: "A preferred partner runs it",
                  body: "We connect you with a media partner we have already worked with and hold them to the target number.",
                },
              ].map((item) => (
                <div
                  key={item.n}
                  className="rounded-2xl p-8 border transition-all duration-200 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-3"
                    style={{ color: "var(--mint)" }}
                  >
                    Option {item.n}
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: "var(--bone)" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--slate)" }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Tier quiz */}
        <Section className="py-24 text-center border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 max-w-2xl">
            <h2
              className="text-3xl font-bold mb-8"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Which tier fits your team?
            </h2>
            <div
              className="space-y-6 text-left rounded-3xl p-8 border transition-all duration-200 hover:-translate-y-1"
              style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
            >
              {[
                {
                  q: "1. Do you have a dedicated sales team?",
                  a: "If no, you need Full Deploy. Without dedicated sellers, a prelaunch fails.",
                },
                {
                  q: "2. How many openings in the next 12 months?",
                  a: "Multiple locations means you need the OS or Conversion Engineering to scale internally.",
                },
                {
                  q: "3. Have you run a prelaunch before?",
                  a: "If no, the learning curve is too expensive. Partner with us.",
                },
              ].map((item) => (
                <div
                  key={item.q}
                  className="space-y-2 pb-6 border-b last:border-b-0 last:pb-0"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <p className="font-bold" style={{ color: "var(--mint)" }}>
                    {item.q}
                  </p>
                  <p className="text-sm" style={{ color: "var(--slate)" }}>
                    {item.a}
                  </p>
                </div>
              ))}
              <div className="pt-4 text-center">
                <Link href="/apply">
                  <Button
                    className="rounded-full px-8 mt-4 active:scale-[0.98] transition-transform"
                    style={{
                      backgroundColor: "transparent",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--bone)",
                    }}
                  >
                    Find the right fit
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Section>

        {/* Final CTA */}
        <Section className="py-24 text-center">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/apply">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                  style={{ backgroundColor: "var(--mint)", color: "#000" }}
                >
                  Apply to work with us
                </Button>
              </Link>
              <BookCallLink
                placement="services_final"
                className="text-base font-semibold underline-offset-4 hover:underline"
                style={{ color: "var(--bone)" }}
              >
                Book a 30-min call →
              </BookCallLink>
            </div>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}
