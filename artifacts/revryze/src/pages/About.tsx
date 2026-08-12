import React from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL } from "@/config/site";
import { track } from "@/lib/analytics";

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
                After helping scale hundreds of locations, we kept seeing the same expensive mistake treated as normal. Operators sign an expensive lease, survive construction, and open to an empty room, then spend months paying to stay open. The industry treats that first-year burn as the cost of doing business. We don't.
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
                    Revryze exists to fix the launch. We engineer the offers, run the ads, and turn leads into paying members before your doors open, working through the 16 week construction window so a location opens with revenue already coming in.
                  </p>
                  <p>
                    Revryze comes out of the executive teams that scaled two national health and wellness brands into hundreds of locations and three exits. Our founder, Mike Prince, saw the same launch problem every time, and built Revryze to fix it.
                  </p>
                  <p className="font-bold text-xl pt-2" style={{ color: "var(--bone)" }}>
                    We only win when you open full.
                  </p>
                </div>
                <div className="mt-12 space-y-1">
                  <p className="font-semibold" style={{ color: "var(--bone)" }}>Mike Prince, Founder</p>
                  <p style={{ color: "var(--slate)" }}>Charlotte, NC</p>
                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-medium transition-colors"
                      style={{ color: "var(--slate)" }}
                      onMouseOver={(e) => (e.currentTarget.style.color = "var(--mint)")}
                      onMouseOut={(e) => (e.currentTarget.style.color = "var(--slate)")}
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <span className="hidden sm:inline" style={{ color: "var(--border-subtle)" }}>|</span>
                    <a
                      href={CONTACT_PHONE_TEL}
                      onClick={() => track("phone_click", { placement: "about" })}
                      className="font-medium transition-colors"
                      style={{ color: "var(--slate)" }}
                      onMouseOver={(e) => (e.currentTarget.style.color = "var(--mint)")}
                      onMouseOut={(e) => (e.currentTarget.style.color = "var(--slate)")}
                    >
                      {CONTACT_PHONE}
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
                    alt="Mike Prince, Founder of Revryze"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: "50% 12%" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Why Revryze */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--carbon)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2
              className="text-3xl md:text-4xl font-bold mb-12"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Why Revryze
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {[
                {
                  title: "We carry the number.",
                  body: "The member count is guaranteed in writing. Every other vendor sells you effort and hands you the risk.",
                },
                {
                  title: "US-based closers.",
                  body: "Every pre-sale conversation is handled by a trained rep on a real phone. Not a chatbot.",
                },
                {
                  title: "Speed nobody in-house can match.",
                  body: "Under sixty seconds to first contact, seven days a week.",
                },
                {
                  title: "100+ launches on one methodology.",
                  body: "Run across boutique fitness, recovery, and beauty, from single studios to multi-unit franchise groups.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl p-8 border"
                  style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
                >
                  <h3 className="text-xl font-bold mb-3" style={{ color: "var(--mint)" }}>
                    {item.title}
                  </h3>
                  <p className="leading-relaxed" style={{ color: "var(--slate)" }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-lg leading-relaxed max-w-3xl" style={{ color: "var(--bone)" }}>
              We put a member count in writing, so we only sign locations we believe will hit it. The first call is a discovery call, and we decide together whether this is worth doing.
            </p>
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
