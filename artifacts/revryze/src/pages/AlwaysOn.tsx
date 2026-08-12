import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { SWET_MEMBERS } from "@/config/site";
import { BookCallLink } from "@/components/BookCallLink";

// NOTE: This page describes the Always On product, delivered by a dedicated
// booking team. Do NOT add any "US-based" claim on this page.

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

const statRow = [
  { value: "<60 sec", label: "Speed to lead" },
  { value: "7 days", label: "Coverage, including nights and weekends" },
  { value: "Weeks", label: "Of follow-up" },
  { value: "Flat monthly", label: "No per-lead cost, no revenue share" },
];

const tiers = [
  {
    title: "Booking",
    involvement: "1 / 2",
    tagline: "You bring the leads. We fill the classes.",
    features: [
      "Sub-60-second text and call on new leads",
      "Nurture sequence written to your brand",
      "Multi-week follow-up on anyone unbooked",
      "Reactivation of aged and cold leads",
      "Bookings written into your studio software",
      "Monthly reporting",
    ],
    featured: false,
  },
  {
    title: "Full Funnel",
    involvement: "2 / 2",
    tagline: "We run the media and the bookings.",
    features: [
      "Everything in Booking",
      "Media strategy, targeting, and spend",
      "Offer and promotion calendar",
      "Creative direction and testing plan",
      "One team accountable for cost per booked class",
      "Monthly performance review",
    ],
    featured: true,
  },
];

const results = [
  {
    stat: `${SWET_MEMBERS} in 60 days`,
    details: ["$28K+ sold", "20%+ close"],
    body: "Swet Recovery. Open studio under new ownership, stuck at 40 at takeover.",
  },
  {
    stat: "$78K upfront cash",
    details: ["21 paid-in-full memberships", "$3,950 price anchor"],
    body: "Beauty brand. Two-week push, existing database only, no paid ads.",
  },
  {
    stat: "2,233 leads worked",
    details: ["17.5% blended close", "3-day median close"],
    body: "Speed and consistency across a full engagement.",
  },
];

const integrations = ["Mindbody", "ClubReady", "Glofox", "Hapana", "Zenoti"];

export default function AlwaysOn() {
  useSEO(
    "Always On | Revryze",
    "A monthly program for open locations. Every lead reached in under 60 seconds, followed up for weeks, and booked into a first class. Flat monthly fee."
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout>
        {/* Hero */}
        <Section className="pt-24 pb-20 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
            <h1
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.05]"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Every lead worked. Every month.
            </h1>
            <p className="text-xl mb-10 max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--slate)" }}>
              Always On is a monthly program for open locations. We take every lead you generate, reach them in under 60 seconds, follow up for weeks, and book them into a first class. Your team sells the membership in the room.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <BookCallLink placement="always_on_hero">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                  style={{ backgroundColor: "var(--mint)", color: "#000" }}
                >
                  Book 30 minutes
                </Button>
              </BookCallLink>
              <Link href="/apply">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--bone)", backgroundColor: "transparent" }}
                >
                  Apply
                </Button>
              </Link>
            </div>

            {/* Stat row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {statRow.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl p-6 border text-center"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                  aria-label={`${item.value} ${item.label}`}
                >
                  <div
                    className="font-mono text-2xl md:text-3xl font-bold tracking-tight mb-2"
                    style={{ color: "var(--mint)", fontVariantNumeric: "tabular-nums" }}
                  >
                    {item.value}
                  </div>
                  <div className="text-xs font-bold tracking-widest uppercase" style={{ color: "#B7C4BE" }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 3 months free banner */}
        <Section className="py-16 border-b" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <div
              className="rounded-3xl p-8 md:p-12 border text-center"
              style={{ backgroundColor: "var(--ink)", borderColor: "var(--mint)", boxShadow: "0 0 30px rgba(43,240,166,0.12)" }}
            >
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--mint)" }}
              >
                First three months free for new Always On partners.
              </h2>
              <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: "var(--bone)" }}>
                Long enough to watch what happens to your booking rate when every lead gets answered in under a minute. Nothing to unwind if it doesn't move.
              </p>
            </div>
          </div>
        </Section>

        {/* Problem */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2
              className="text-3xl md:text-5xl font-bold mb-8"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Nobody in the building is assigned to sales.
            </h2>
            <div className="space-y-6 text-lg leading-relaxed" style={{ color: "var(--slate)" }}>
              <p>
                Attrition never takes a month off. Members quit every month whether you replace them or not.
              </p>
              <p>
                The lead that comes in at 7:40pm on a Tuesday sits in the CRM until someone remembers to check. Your front desk is teaching, checking people in, or closed.
              </p>
              <p>
                The odds of reaching a lead collapse within the first minutes. After that, you are chasing someone who already booked with the studio that answered.
              </p>
              <p className="font-bold text-xl" style={{ color: "var(--bone)" }}>
                Always On puts a dedicated booking team on every lead, every day.
              </p>
            </div>
          </div>
        </Section>

        {/* Two tiers */}
        <Section className="py-24 border-b" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <h2
              className="text-3xl md:text-4xl font-bold mb-12 text-center"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Two ways to run it
            </h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {tiers.map((tier) => (
                <div
                  key={tier.title}
                  className="rounded-3xl p-8 border-2 relative overflow-hidden"
                  style={{
                    backgroundColor: "var(--ink)",
                    borderColor: tier.featured ? "var(--mint)" : "var(--border-subtle)",
                    boxShadow: tier.featured ? "0 0 24px rgba(43,240,166,0.1)" : undefined,
                  }}
                >
                  <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: "var(--slate)" }}>
                    Revryze involvement: {tier.involvement}
                  </div>
                  <h3
                    className="text-3xl font-bold mb-2"
                    style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                  >
                    {tier.title}
                  </h3>
                  <p className="text-lg font-medium mb-6" style={{ color: "var(--mint)" }}>
                    "{tier.tagline}"
                  </p>
                  <ul className="space-y-4">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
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
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Results */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <h2
              className="text-3xl md:text-4xl font-bold mb-12 text-center"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              What it looks like when every lead gets worked
            </h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {results.map((item) => (
                <div
                  key={item.stat}
                  className="rounded-2xl p-8 border transition-all duration-200 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <div
                    className="font-mono text-2xl font-bold mb-3"
                    style={{ color: "var(--mint)", fontVariantNumeric: "tabular-nums" }}
                  >
                    {item.stat}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.details.map((d) => (
                      <span
                        key={d}
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ backgroundColor: "var(--ink)", color: "#B7C4BE", border: "1px solid var(--border-subtle)" }}
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--slate)" }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Integrations */}
        <Section className="py-20 border-b" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <p className="text-lg mb-8 max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--slate)" }}>
              Outreach runs in our CRM. The outcome gets written into yours, so your front desk sees it like a walk-in. No parallel spreadsheet, no double entry.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {integrations.map((name) => (
                <span
                  key={name}
                  className="px-6 py-3 rounded-full border text-base font-semibold"
                  style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)", color: "var(--bone)" }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Section>

        {/* Final CTA + cross-sell */}
        <Section className="py-32 text-center">
          <div className="container mx-auto px-4 md:px-6">
            <h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-8"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Every lead worked. Every month.
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <BookCallLink placement="always_on_final">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                  style={{ backgroundColor: "var(--mint)", color: "#000" }}
                >
                  Book 30 minutes
                </Button>
              </BookCallLink>
              <Link href="/apply">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--bone)", backgroundColor: "transparent" }}
                >
                  Apply
                </Button>
              </Link>
            </div>
            <p className="text-base max-w-2xl mx-auto" style={{ color: "var(--slate)" }}>
              Opening a new location? Ask about{" "}
              <Link href="/services" className="font-semibold underline-offset-4 hover:underline" style={{ color: "var(--mint)" }}>
                Revryze Pre-launch
              </Link>
              , our done-for-you founding membership program with a guaranteed member count at opening.
            </p>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}
