import React, { useRef } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useCountUp } from "@/hooks/use-count-up";
import { CLIENT_NAMES_PUBLIC, SWET_MEMBERS } from "@/config/site";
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
  const reducedMotion = usePrefersReducedMotion();
  const count = useCountUp(targetNum || 0, 1500, inView && !reducedMotion);
  // Fallback: show the final value until the animation produces a positive
  // number, and always for reduced motion, so the stat never reads "0".
  const animating = inView && !reducedMotion && count > 0;
  const displayValue =
    targetNum && animating ? value.replace(targetNum.toString(), count.toString()) : value;

  return (
    <div
      ref={ref}
      className="rounded-2xl p-8 border transition-all duration-200 hover:-translate-y-1"
      style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
      aria-label={`${value} ${label}`}
    >
      <div className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: "#B7C4BE" }}>
        {label}
      </div>
      <div
        className="font-mono text-5xl md:text-6xl font-bold tracking-tight"
        style={{ color: accentColor, fontVariantNumeric: "tabular-nums" }}
        aria-hidden="true"
      >
        {displayValue}
      </div>
    </div>
  );
}

const caseStudies = [
  {
    brand: CLIENT_NAMES_PUBLIC ? "Strong Pilates" : "Boutique fitness franchise",
    tag: "Flagship pre-launch",
    stats: [
      { label: "Members at open", value: "305", accentColor: "var(--mint)", num: 305 },
      { label: "Blended close", value: "17.5%", accentColor: "var(--bone)" },
      { label: "Median close", value: "3 days", accentColor: "var(--bone)", num: 3 },
    ],
    narrative:
      "2,233 leads worked through the full pre-open window. Half of all closes happened within three days of first contact. The location opened with 305 founding members.",
  },
  {
    brand: "Recovery / sauna",
    tag: "Two openings",
    stats: [
      { label: "Opening one", value: "301", accentColor: "var(--mint)", num: 301 },
      { label: "Opening two", value: "223", accentColor: "var(--mint)", num: 223 },
      { label: "Close rate", value: "12%", accentColor: "var(--bone)", num: 12 },
    ],
    narrative:
      "Founding memberships sold and paid before the doors opened at both locations.",
  },
  {
    brand: "Drybar Ballantyne",
    tag: "Fourth location",
    stats: [
      { label: "Sold in 8 weeks", value: "110", accentColor: "var(--mint)", num: 110 },
      { label: "Presale conversion", value: "12%+", accentColor: "var(--bone)", num: 12 },
      { label: "Vs historical", value: "2x", accentColor: "var(--bone)", num: 2 },
    ],
    narrative:
      "An experienced multi-unit owner who had done this three times. Presale conversion still went from under 5% to more than 12%, and the location hit founding goals ahead of schedule.",
  },
  {
    brand: "Swet Recovery",
    tag: "Relaunch",
    stats: [
      { label: "Members in 60 days", value: SWET_MEMBERS, accentColor: "var(--mint)", num: 170 },
      { label: "Revenue sold", value: "$28K+", accentColor: "var(--bone)", num: 28 },
      { label: "Close rate", value: "20%+", accentColor: "var(--bone)", num: 20 },
    ],
    narrative:
      "Bought at 40 members. Rebuilt on a tiered founding-member model and past 170 inside sixty days.",
  },
];

export default function CaseStudies() {
  useSEO(
    "Results | Revryze",
    "Real openings, not projections. 305, 301, 223, and 110 founding members sold before the doors opened. 100+ pre-launches on one methodology."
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
            <p className="text-xl mb-4 max-w-2xl mx-auto" style={{ color: "var(--slate)" }}>
              Real openings, not projections. Every number came off a real lead list a real team had to work.
            </p>
            <p className="text-lg font-semibold" style={{ color: "var(--mint)" }}>
              100+ pre-launches on one methodology.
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
                <div
                  className="text-xs font-bold tracking-widest uppercase mb-2"
                  style={{ color: "var(--mint)" }}
                >
                  {study.tag}
                </div>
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
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/apply">
                <Button
                  size="lg"
                  className="h-16 px-10 rounded-full font-bold text-xl shadow-xl active:scale-[0.98] transition-transform"
                  style={{ backgroundColor: "var(--mint)", color: "#000" }}
                >
                  Apply to work with us
                </Button>
              </Link>
              <BookCallLink
                placement="results_final"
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
