import React, { useRef } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useCountUp } from "@/hooks/use-count-up";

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

function StatPanel({
  label,
  value,
  accentColor,
  targetNum,
}: {
  label: string;
  value: string;
  accentColor: string;
  targetNum?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCountUp(targetNum || 0, 1500, inView);
  const displayValue = targetNum ? value.replace(targetNum.toString(), count.toString()) : value;

  return (
    <div
      ref={ref}
      className="rounded-2xl p-8 border transition-all duration-200 hover:-translate-y-1"
      style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
    >
      <div className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: "var(--slate)" }}>
        {label}
      </div>
      <div
        className="font-mono text-5xl md:text-6xl font-bold tracking-tight"
        style={{ color: accentColor, fontVariantNumeric: "tabular-nums" }}
      >
        {displayValue}
      </div>
    </div>
  );
}

const caseStudies = [
  {
    brand: "Strong Pilates",
    stats: [
      { label: "Members at launch", value: "300", accentColor: "var(--mint)", num: 300 },
      { label: "Operator", value: "Multi-unit", accentColor: "var(--bone)" },
      { label: "Result", value: "Best opening yet", accentColor: "var(--bone)" },
    ],
    narrative:
      "A seasoned multi-unit Strong Pilates franchisee was opening another location in their portfolio. They had opened before, but this time they brought Revryze in to run the full pre-sale. We deployed the Revryze system end to end: offer architecture, ad buying, and member conversion. The location launched with 300 founding members, the strongest opening across their entire portfolio to date.",
  },
  {
    brand: "Drybar",
    stats: [
      { label: "Founding members", value: "110", accentColor: "var(--mint)", num: 110 },
      { label: "Prelaunch days", value: "45", accentColor: "var(--bone)", num: 45 },
      { label: "Lead-to-member rate", value: "12%+", accentColor: "var(--bone)", num: 12 },
    ],
    narrative:
      "Drybar locations historically built revenue on day-of foot traffic, not pre-committed recurring members. We installed the Revryze pre-sale system, rebuilt the founding-member offer, and drove concentrated local awareness. 110 recurring members locked in before the doors opened, covering a significant portion of fixed costs from day one.",
  },
  {
    brand: "Beem Light Sauna",
    stats: [
      { label: "Avg members at launch", value: "170+", accentColor: "var(--mint)", num: 170 },
      { label: "Pre-open revenue", value: "$30K+", accentColor: "var(--bone)", num: 30 },
      { label: "Openings", value: "50+", accentColor: "var(--bone)", num: 50 },
    ],
    narrative:
      "Beem needed a repeatable playbook to ensure every new franchisee opened profitably. Revryze operates as the dedicated pre-sale arm for the franchisor, deploying the full Conversion Engineering suite across locations. Across more than 50 openings, average launch numbers now land at 170+ members, which changes the unit economics and accelerates the timeline to a second lease.",
  },
  {
    brand: "Swet Studio",
    stats: [
      { label: "Memberships sold in 60 days", value: "150", accentColor: "var(--mint)", num: 150 },
      { label: "Timeline", value: "60 days", accentColor: "var(--bone)" },
      { label: "Type", value: "Relaunch", accentColor: "var(--bone)" },
    ],
    narrative:
      "An established Swet Studio location relaunched with Revryze running the pre-sale. We rebuilt the founding-member offer, took over ad buying, and ran phone follow-up from day one. The studio sold 150 memberships in 60 days, delivering a clean relaunch on a compressed timeline.",
  },
];

export default function CaseStudies() {
  useSEO(
    "Results | Revryze",
    "See how Revryze guarantees membership counts for franchise brands like Drybar and Beem Light Sauna."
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
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
            <h1
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Results that change the math.
            </h1>
            <p className="text-xl mb-12 max-w-2xl mx-auto" style={{ color: "var(--slate)" }}>
              Most launches burn cash for 6 to 12 months. Revryze partners open at break-even or better.
            </p>
          </div>
        </Section>

        {caseStudies.map((study, index) => (
          <React.Fragment key={index}>
            {/* Brand name */}
            <Section
              className="pt-20 pb-8 border-b"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="container mx-auto px-4 md:px-6">
                <h2
                  className="text-3xl md:text-5xl font-bold"
                  style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                >
                  {study.brand}
                </h2>
              </div>
            </Section>

            {/* Stats panel */}
            <Section className="py-12 border-b" style={{ borderColor: "var(--border-subtle)" }}>
              <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {study.stats.map((stat, sIndex) => (
                    <StatPanel
                      key={sIndex}
                      label={stat.label}
                      value={stat.value}
                      accentColor={stat.accentColor}
                      targetNum={stat.num}
                    />
                  ))}
                </div>
              </div>
            </Section>

            {/* Narrative */}
            <Section
              className="py-16 mb-8 border-b"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <p className="text-lg leading-relaxed" style={{ color: "var(--slate)" }}>
                  {study.narrative}
                </p>
                <div className="mt-12 text-center">
                  <Link href="/apply">
                    <Button
                      variant="outline"
                      className="rounded-full px-8 font-semibold active:scale-[0.98] transition-transform"
                      style={{
                        borderColor: "var(--border-subtle)",
                        color: "var(--bone)",
                        backgroundColor: "transparent",
                      }}
                    >
                      Get results like these
                    </Button>
                  </Link>
                </div>
              </div>
            </Section>
          </React.Fragment>
        ))}

        {/* Final CTA */}
        <Section className="py-32 text-center">
          <div className="container mx-auto px-4 md:px-6">
            <h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-8"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Stop paying to stay open.
            </h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: "var(--slate)" }}>
              We guarantee membership counts at opening.
            </p>
            <Link href="/apply">
              <Button
                size="lg"
                className="h-16 px-10 rounded-full font-bold text-xl shadow-xl active:scale-[0.98] transition-transform"
                style={{ backgroundColor: "var(--mint)", color: "#000" }}
              >
                Apply to work with us
              </Button>
            </Link>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}
