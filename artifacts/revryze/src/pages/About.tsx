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
        {/* Intro */}
        <Section className="pt-28 pb-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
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
                <div className="mt-12">
                  <div>
                    <a
                      href="mailto:sales@revryze.com"
                      className="font-medium transition-colors"
                      style={{ color: "var(--slate)" }}
                      onMouseOver={(e) => (e.currentTarget.style.color = "var(--mint)")}
                      onMouseOut={(e) => (e.currentTarget.style.color = "var(--slate)")}
                    >
                      sales@revryze.com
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

        {/* Team */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2
              className="text-3xl md:text-4xl font-bold mb-12"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Who We Are
            </h2>
            <div className="grid md:grid-cols-[repeat(3,minmax(0,1fr))] gap-8">
              {[
                {
                  name: "Mike Prince",
                  title: "Founder & CEO",
                  image: "/team/mike-prince.jpg",
                  alt: "Mike Prince, Founder and CEO of Revryze",
                  imageStyle: {
                    objectPosition: "center 25%",
                    transform: "scale(1)",
                    transformOrigin: "50% 25%",
                    filter: "grayscale(100%) contrast(1.05) brightness(0.92)",
                  },
                  bio: "Mike has spent the last six years inside high-growth boutique fitness and wellness franchises, rising to Senior VP of Operations while helping scale brands from a handful of locations to national footprints. He watched franchisee after franchisee hand the construction window to a marketing agency, collect a few thousand leads, and then open with 22 members — because generating a lead and selling a membership are different jobs, and nobody was doing the second one. Revryze does it: a real sales team working the funnel months before the doors open.",
                },
                {
                  name: "Craig Warner",
                  title: "Director of Revenue",
                  image: "/team/craig-warner.jpg",
                  alt: "Craig Warner, Director of Revenue at Revryze",
                  imageStyle: {
                    objectPosition: "center 25%",
                    transform: "translateY(4%) scale(1.1845)",
                    transformOrigin: "50% 50%",
                    filter: "grayscale(100%) contrast(1.05)",
                  },
                  bio: "$50M in membership LTV. 120+ locations opened profitable. Craig sold memberships himself in boutique fitness and wellness before he ever sold to a franchisor, which is why the conversation goes differently — he's talking to brands about their lead journey with real data on where it's breaking, not a pitch deck. He owns new business at Revryze, and every deal comes with the number your locations need to hit committed in writing before anyone signs.",
                },
                {
                  name: "Matthew Cookhorne",
                  title: "Director of Sales Center",
                  image: "/matthew-cookhorne-bw.jpg",
                  alt: "Matthew Cookhorne, Director of Sales Center at Revryze",
                  imageStyle: {
                    objectPosition: "center 25%",
                    transform: "translateY(10.5%) scale(1.6992)",
                    transformOrigin: "50% 24%",
                    filter: "grayscale(100%) contrast(1.12) brightness(0.82)",
                  },
                  bio: "Matthew has spent his career building the operational backbone growing teams need. He launched and ran an independent sales office from the ground up, managed franchise development and candidate evaluation on the franchisor side, and built a centralized pre-opening revenue program for emerging locations before joining Revryze. He runs the Sales Center, owning every conversation from first lead response to signed membership.",
                },
              ].map((member) => (
                <article
                  key={member.name}
                  className="h-full rounded-2xl overflow-hidden border flex flex-col"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <div
                    className="group aspect-[4/5] w-full overflow-hidden rounded-t-2xl border p-1 transition-colors duration-200 hover:border-[#2BF0A6]"
                    style={{ borderColor: "rgba(255, 255, 255, 0.15)" }}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[calc(1rem-4px)]">
                      <img
                        src={member.image}
                        alt={member.alt}
                        className="w-full h-full object-cover"
                        style={member.imageStyle}
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{ background: "linear-gradient(to bottom, transparent 55%, rgba(0, 0, 0, 0.25) 100%)" }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <div className="p-7 flex-1">
                    <h3 className="text-xl font-bold mb-1" style={{ color: "var(--bone)" }}>
                      {member.name}
                    </h3>
                    <p className="font-semibold mb-5" style={{ color: "var(--mint)" }}>
                      {member.title}
                    </p>
                    <p className="leading-relaxed" style={{ color: "var(--slate)" }}>
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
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
