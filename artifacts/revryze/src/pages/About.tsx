import React from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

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

export default function About() {
  useSEO("About | Revryze", "Meet Mike Prince, founder of Revryze. We build pre-sale machines for franchise brands.");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout>
        {/* Insight lead */}
        <Section className="py-20 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <p
                className="text-3xl md:text-4xl font-bold leading-snug"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                After helping scale hundreds of locations, we kept seeing the same expensive mistake treated as normal. Operators opened their doors before any revenue existed, then spent months paying to stay open. We built Revryze to end that.
              </p>
            </div>
          </div>
        </Section>

        {/* Intro */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h1
                  className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.05]"
                  style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                >
                  Built by operators,<br />for operators.
                </h1>
                <div className="space-y-6 text-lg leading-relaxed" style={{ color: "var(--slate)" }}>
                  <p>
                    As SVP of Operations and Finance, I scaled two national health and wellness brands into hundreds of locations, with three successful exits.
                  </p>
                  <p>
                    I watched the same problem repeat at every location: operators sign expensive leases, survive construction, and open to an empty room. They accepted massive first-year burn as normal.
                  </p>
                  <p>
                    Revryze exists to fix the launch. We engineer the offers, run the ads, and close leads over the phone during your 12 to 16 week construction window.
                  </p>
                  <p className="font-bold text-xl pt-2" style={{ color: "var(--bone)" }}>
                    "We only win when you open full."
                  </p>
                </div>
                <div className="mt-12 space-y-1">
                  <p className="font-semibold" style={{ color: "var(--bone)" }}>Mike Prince</p>
                  <p style={{ color: "var(--slate)" }}>Founder, Revryze</p>
                  <p style={{ color: "var(--slate)" }}>Charlotte, NC</p>
                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <a
                      href="mailto:sales@revryze.com"
                      className="font-medium transition-colors"
                      style={{ color: "var(--slate)" }}
                      onMouseOver={(e) => (e.currentTarget.style.color = "var(--mint)")}
                      onMouseOut={(e) => (e.currentTarget.style.color = "var(--slate)")}
                    >
                      sales@revryze.com
                    </a>
                    <span className="hidden sm:inline" style={{ color: "var(--border-subtle)" }}>|</span>
                    <a
                      href="tel:9803693243"
                      className="font-medium transition-colors"
                      style={{ color: "var(--slate)" }}
                      onMouseOver={(e) => (e.currentTarget.style.color = "var(--mint)")}
                      onMouseOut={(e) => (e.currentTarget.style.color = "var(--slate)")}
                    >
                      (980) 369-3243
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div
                  className="aspect-[3/4] w-full max-w-md mx-auto rounded-3xl overflow-hidden border shadow-2xl"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <img
                    src="/mike-prince.jpg"
                    alt="Mike Prince — Founder, Revryze"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: "50% 12%" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Operator credibility stats */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { label: "Locations scaled", value: "100s", color: "var(--mint)" },
                { label: "Successful exits", value: "3", color: "var(--bone)" },
                { label: "Franchise ops experience", value: "12 yrs", color: "var(--bone)" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl p-8 border text-center transition-all duration-200 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-4"
                    style={{ color: "var(--slate)" }}
                  >
                    {stat.label}
                  </div>
                  <div
                    className="font-mono text-6xl font-bold tracking-tight"
                    style={{ color: stat.color, fontVariantNumeric: "tabular-nums" }}
                  >
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* CTA */}
        <Section className="py-24 text-center">
          <div className="container mx-auto px-4 md:px-6">
            <h2
              className="text-4xl font-bold mb-8"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Stop paying to stay open.
            </h2>
            <Link href="/apply">
              <Button
                size="lg"
                className="h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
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
