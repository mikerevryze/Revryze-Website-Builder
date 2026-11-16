import React, { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { CLIENT_NAMES_PUBLIC, SWET_MEMBERS } from "@/config/site";
import { BookCallLink } from "@/components/BookCallLink";
import { CTA_MICROCOPY_DEFAULT } from "@/content/site";
import logoDrybar from "@assets/drybar-Logo_1781741763928.webp";
import logoHotworx from "@assets/Hotworx_1781741763927.webp";
import logoBeem from "@assets/310aaa9b2172ae15e54ccf32b1278a80_1781741763929.webp";
import logoTheTox from "@assets/68c8cfea25bf6d6ebdeee4e1_195768_1781741763931.webp";
import logoSwet from "@assets/SwetStudio_(1)_1781741763930.avif";
import logoVoda from "@assets/voda-Logo_1781741763930.webp";
import logoPhenomenal from "@assets/pbc-Logo_1781741763926.webp";
import logoStrongPilates from "@assets/Strong_Tagline_Horizonal_-_Black_1781742029749.png";
import logoF45 from "@/assets/logos/f45-training.svg";
import logoFS8 from "@/assets/logos/fs8.svg";
import logoPerspire from "@/assets/logos/perspire-sauna-studio.svg";
import logoMaxStrength from "@/assets/logos/max-strength-fitness.png";
import logoPicklr from "@/assets/logos/the-picklr.png";

type LogoEntry = { name: string; src?: string; height?: number };

const logos: LogoEntry[] = [
  { name: "Strong Pilates", src: logoStrongPilates },
  { name: "Drybar", src: logoDrybar },
  { name: "HOTWORX", src: logoHotworx },
  { name: "Beem Light Sauna", src: logoBeem },
  { name: "The Tox", src: logoTheTox },
  { name: "Swet Studio", src: logoSwet },
  { name: "Voda", src: logoVoda },
  { name: "Phenomenal", src: logoPhenomenal },
  { name: "F45 Training", src: logoF45 },
  { name: "FS8", src: logoFS8 },
  { name: "Perspire Sauna Studio", src: logoPerspire },
  { name: "MAX Strength & Fitness", src: logoMaxStrength },
  { name: "The Picklr", src: logoPicklr, height: 64 },
];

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

const heroStats = [
  { value: "100+", label: "Pre-launches run" },
  { value: "< 3 min", label: "To first contact" },
  { value: "3 days", label: "Median close" },
  { value: "Guaranteed", label: "Member count at opening, in writing" },
];

const resultCards = [
  {
    brand: CLIENT_NAMES_PUBLIC ? "Strong Pilates" : "Boutique fitness franchise",
    stat: "305",
    label: "Members at open",
    detail: "Flagship pre-launch. 2,233 leads worked, 17.5% blended close, 3-day median close.",
  },
  {
    brand: "Recovery / sauna",
    stat: "301 & 223",
    label: "Members at two openings",
    detail: "Founding memberships sold and paid before the doors opened.",
  },
  {
    brand: "Drybar Ballantyne",
    stat: "110",
    label: "Sold in 8 weeks",
    detail: "Fourth location. Presale conversion from under 5% to 12%+, 2x historical.",
  },
  {
    brand: "Swet Recovery",
    stat: SWET_MEMBERS,
    label: "Members in 60 days",
    detail: "Relaunch. Bought at 40 members, rebuilt on a tiered founding-member model, $28K+ sold, 20%+ close.",
  },
];

const timelineSteps = [
  { title: "Kickoff call", when: "Day 1", body: "Target number, offer, timeline, and access to your studio software." },
  { title: "Brand immersion", when: "Week 1", body: "Voice, pricing, objections, and the local market." },
  { title: "Build", when: "Week 1–2", body: "Nurture sequences, call scripts, CRM pipelines, and reporting." },
  { title: "A2P approval", when: "Up to 3 weeks", body: "10DLC registration for the texting number. Filed day one, runs in the background." },
  { title: "Go live", when: "Week 2–3", body: "Leads hit the queue and the phones start." },
];

const faqItems = [
  {
    q: "Who actually makes the calls?",
    a: "US-based closers on a real phone, trained on your brand and your offer. Not a chatbot, not an offshore call center.",
  },
  {
    q: "How fast do you reach a lead?",
    a: "Under 3 minutes to first contact, seven days a week, including nights and weekends. Your front desk cannot do that while teaching a class.",
  },
  {
    q: "How is the guaranteed number set?",
    a: "Before we start, we look at your fixed costs and the local market and agree on a founding-member target. It goes in writing in the agreement.",
  },
  {
    q: "What if you miss the number?",
    a: "We keep working at no additional cost until we hit it. A salesperson costs you salary whether they hit the number or not. We only look good if you open full.",
  },
  {
    q: "What does it cost?",
    a: "A flat fee. No revenue share, no per-lead cost, no percentage of what we sell. One agreed price, one guaranteed outcome.",
  },
  {
    q: "What if construction slips?",
    a: "Coverage runs through opening plus thirty days, and the plan flexes with your build schedule. Bring your open date to the call and we map it.",
  },
];

const integrations = ["Mindbody", "ClubReady", "Glofox", "Hapana", "Zenoti"];

function CTAPair({ placement }: { placement: string }) {
  return (
    <>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <BookCallLink placement={placement}>
          <Button
            size="lg"
            className="w-full sm:w-auto text-lg h-14 px-8 rounded-full font-bold active:scale-[0.98] transition-transform"
            style={{ backgroundColor: "var(--mint)", color: "#000" }}
          >
            Book a 30-min call
          </Button>
        </BookCallLink>
        <Link
          href="/apply"
          className="text-base font-semibold underline-offset-4 hover:underline transition-colors"
          style={{ color: "var(--bone)" }}
        >
          Apply
        </Link>
      </div>
      <p className="mt-4 text-sm" style={{ color: "var(--slate)" }}>
        {CTA_MICROCOPY_DEFAULT}
      </p>
    </>
  );
}

export default function Home() {
  useSEO(
    "Revryze | We sell memberships",
    "Membership sales for boutique fitness, wellness, and recovery locations opening soon or already open. US-based closers, flat fee, and no revenue share."
  );

  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout>
        {/* 1. HERO */}
        <section className="relative pt-24 pb-24 overflow-hidden" style={{ backgroundColor: "var(--ink)" }}>
          {!reducedMotion && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse 60% 40% at 80% 50%, rgba(43,240,166,0.06) 0%, transparent 70%)",
              }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                Rooms don't fill<br />
                themselves.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl mb-10 leading-relaxed max-w-3xl mx-auto"
                style={{ color: "var(--slate)" }}
              >
                Revryze sells memberships for boutique fitness, wellness, and recovery. US-based closers work every lead on a real phone, before you open and every month after. Flat fee, no percentage of what we sell.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <CTAPair placement="hero" />
              </motion.div>

              {/* Trust strip */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-10 mx-auto max-w-3xl rounded-2xl border px-6 py-4"
                style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
              >
                <p className="text-sm md:text-base font-semibold leading-relaxed" style={{ color: "var(--bone)" }}>
                  Member count guaranteed in writing. Flat fee, no rev share. US-based closers answer every lead in under 3 minutes. Miss the number and we keep working until we hit it.
                </p>
              </motion.div>

              {/* Hero stats: high contrast, no count-up so they never read 0 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12 grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-4"
              >
                {heroStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl p-6 border text-center min-w-0 h-full flex flex-col items-center justify-center"
                    style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                    aria-label={`${item.value} ${item.label}`}
                  >
                    <div
                      className="font-mono font-bold tracking-tight mb-2 min-w-0 text-center whitespace-nowrap origin-center scale-x-[0.64]"
                      style={{
                        color: "var(--mint)",
                        fontVariantNumeric: "tabular-nums",
                        fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                        whiteSpace: "nowrap",
                        overflowWrap: "normal",
                      }}
                    >
                      {item.value}
                    </div>
                    <div className="text-xs font-bold tracking-widest uppercase" style={{ color: "#B7C4BE" }}>
                      {item.label}
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 grid md:grid-cols-2 gap-4 text-left"
              >
                {[
                  {
                    eyebrow: "OPENING A NEW LOCATION",
                    title: "Pre-launch",
                    line: "We sell your founding memberships during the 12 to 16 week build. Member count guaranteed in writing.",
                    href: "/services#pre-launch",
                    cta: "See Pre-launch →",
                  },
                  {
                    eyebrow: "ALREADY OPEN",
                    title: "Always On",
                    line: "We work every lead you generate, answer in under 3 minutes, and book them into a first class. First three months free.",
                    href: "/services#always-on",
                    cta: "See Always On →",
                  },
                ].map((product) => (
                  <article
                    key={product.title}
                    className="rounded-2xl border p-6 flex flex-col"
                    style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                  >
                    <p className="text-xs font-bold tracking-widest mb-3" style={{ color: "var(--mint)" }}>
                      {product.eyebrow}
                    </p>
                    <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>
                      {product.title}
                    </h2>
                    <p className="leading-relaxed mb-5 flex-1" style={{ color: "var(--slate)" }}>
                      {product.line}
                    </p>
                    <Link href={product.href} className="font-bold" style={{ color: "var(--bone)" }}>
                      {product.cta}
                    </Link>
                  </article>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. LOGO CAROUSEL */}
        <Section
          className="py-10 overflow-hidden border-y"
          style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
        >
          <div className="container mx-auto px-4 text-center mb-6">
            <p className="text-xs font-bold tracking-widest uppercase" style={{ color: "var(--slate)" }}>
              Trusted by leading franchise brands
            </p>
          </div>
          <div
            className="overflow-hidden relative group"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              className="flex"
              style={{
                width: "max-content",
                animation: "marquee 30s linear infinite",
                animationPlayState: paused ? "paused" : "running",
              }}
            >
              {logos.concat(logos).map((logo, index) => (
                <div key={index} className="flex-shrink-0 px-12 flex items-center justify-center">
                  {logo.src ? (
                    <img src={logo.src} alt={logo.name} className="carousel-logo" style={logo.height ? { height: logo.height } : undefined} loading="lazy" />
                  ) : (
                    <span className="text-xl md:text-2xl font-bold whitespace-nowrap transition-colors" style={{ color: "var(--slate)" }}>
                      {logo.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 3. THE PROBLEM + 4. COST STATS */}
        <Section className="py-32 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <div className="max-w-3xl mx-auto mb-10">
                <p
                  className="text-3xl md:text-4xl font-bold leading-snug mb-6"
                  style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                >
                  You finally get your certificate of occupancy.<br />
                  Your team is fired up. You unlock the doors.<br />
                  And no one walks in.<br />
                  <span style={{ color: "var(--slate)", fontWeight: 400 }}>That is how most studios open.</span>
                </p>
                <p className="text-lg" style={{ color: "var(--slate)" }}>
                  The numbers behind that quiet opening:
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
              {[
                { value: "6–12", label: "months of burn before break-even" },
                { value: "$40K–$80K", label: "lost in the first year of operations" },
                { value: "67%", label: "of membership franchises unprofitable at launch" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl p-8 border transition-all duration-200 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <div
                    className="font-mono text-4xl font-bold mb-4"
                    style={{ color: "var(--failure-red)", fontVariantNumeric: "tabular-nums" }}
                  >
                    {item.value}
                  </div>
                  <div className="text-lg font-medium" style={{ color: "var(--bone)" }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <p
                className="text-2xl md:text-3xl font-bold max-w-3xl mx-auto"
                style={{ color: "var(--bone)", fontFamily: "var(--app-font-display)" }}
              >
                "A weak prelaunch means you pay to stay open."
              </p>
            </div>
          </div>
        </Section>

        {/* 5. PROVEN RESULTS */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2
                className="text-4xl font-bold mb-4"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                Proven results
              </h2>
              <p className="text-xl" style={{ color: "var(--slate)" }}>
                Real openings, not projections.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-10">
              {resultCards.map((cs) => (
                <div
                  key={cs.brand + cs.stat}
                  className="p-8 rounded-2xl border transition-all duration-200 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <h3
                    className="text-lg font-bold mb-4"
                    style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                  >
                    {cs.brand}
                  </h3>
                  <div
                    className="font-mono text-3xl font-bold mb-1"
                    style={{ color: "var(--mint)", fontVariantNumeric: "tabular-nums" }}
                    aria-label={`${cs.stat} ${cs.label}`}
                  >
                    {cs.stat}
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: "#B7C4BE" }}>
                    {cs.label}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--slate)" }}>
                    {cs.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-center text-base font-semibold mb-8" style={{ color: "var(--bone)" }}>
              100+ pre-launches run on one methodology across boutique fitness, recovery, and beauty.
            </p>
            <div className="text-center">
              <Link
                href="/results"
                className="font-bold text-lg inline-flex items-center gap-2 transition-colors"
                style={{ color: "var(--mint)" }}
              >
                See all results →
              </Link>
            </div>
          </div>
        </Section>

        {/* 6. THE GUARANTEE */}
        <Section className="py-24 border-b" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <h2
                className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                We carry the number. Every other vendor sells you effort and hands you the risk.
              </h2>
              <p className="text-xl leading-relaxed" style={{ color: "var(--slate)" }}>
                We agree on your member count before we start and write it into the agreement. Flat fee. No revenue share, no per-lead cost. If we miss it, that is our problem to fix. Your number is our number.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Guaranteed in writing", body: "The member count goes in the agreement before we start." },
                { title: "Flat fee", body: "No revenue share. No per-lead cost. No percentage of what we sell." },
                { title: "We keep going", body: "Miss the number by opening day and we keep working until we hit it." },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl p-8 border"
                  style={{ backgroundColor: "var(--ink)", borderColor: "var(--mint)" }}
                >
                  <h3 className="text-lg font-bold mb-2" style={{ color: "var(--mint)" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--bone)" }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 7. HOW IT WORKS */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2
                className="text-4xl font-bold mb-4"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                How it works
              </h2>
              <p className="text-xl" style={{ color: "var(--slate)" }}>
                A disciplined, staged approach to acquiring recurring revenue before you open.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
              {[
                { n: 1, title: "Pre-sell during construction", body: "We run the ads and make the calls while you manage the build-out." },
                { n: 2, title: "Open at break-even", body: "Doors open with enough recurring revenue to cover fixed costs immediately." },
                { n: 3, title: "Scale the playbook", body: "Take the proven system and apply it to every new location you open." },
              ].map((card) => (
                <div
                  key={card.n}
                  className="p-8 border rounded-3xl relative transition-all duration-200 hover:-translate-y-1"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--carbon)" }}
                >
                  <div
                    className="text-5xl font-extrabold absolute top-4 right-6 select-none"
                    style={{ color: "var(--border-subtle)", fontFamily: "var(--app-font-display)" }}
                  >
                    {card.n}
                  </div>
                  <h3 className="text-xl font-bold mb-3 relative z-10" style={{ color: "var(--bone)" }}>
                    {card.title}
                  </h3>
                  <p className="relative z-10" style={{ color: "var(--slate)" }}>
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link
                href="/funnel"
                className="font-bold text-lg inline-flex items-center gap-2 transition-colors"
                style={{ color: "var(--mint)" }}
              >
                See inside the funnel →
              </Link>
            </div>
          </div>
        </Section>

        {/* 8. SERVICES TEASER */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--carbon)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2
                className="text-4xl font-bold mb-4"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                Services
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
              {[
                {
                  title: "Pre-launch",
                  sub: "Founding membership sales before you open.",
                  body: "We run the offer, the media, the follow-up, and every phone and text presale from day one through opening plus thirty days. The member count at opening is guaranteed in writing.",
                },
                {
                  title: "Always On",
                  sub: "Monthly lead handling for locations already open.",
                  body: "Every lead contacted in under 3 minutes and followed up for weeks, until they're booked into a first class. Your team closes in the room.",
                },
              ].map((service) => (
                <div
                  key={service.title}
                  className="p-8 rounded-2xl border transition-all duration-200 hover:-translate-y-1 flex flex-col"
                  style={{
                    backgroundColor: "var(--ink)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                  >
                    {service.title}
                  </h3>
                  <p className="mb-5 text-lg font-semibold" style={{ color: "var(--bone)" }}>
                    {service.sub}
                  </p>
                  <p className="mb-8 leading-relaxed flex-1" style={{ color: "var(--slate)" }}>
                    {service.body}
                  </p>
                  <Link href="/services">
                    <Button
                      className="w-full active:scale-[0.98] transition-transform"
                      style={{ backgroundColor: "transparent", border: "1px solid var(--border-subtle)", color: "var(--bone)" }}
                    >
                      Learn more →
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 9. SELLING INSIDE THREE WEEKS */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2
                className="text-4xl font-bold mb-4"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                Selling inside three weeks
              </h2>
              <p className="text-xl" style={{ color: "var(--slate)" }}>
                Kickoff to first pre-sale conversation runs one to three weeks. Every day of that window is build, not waiting.
              </p>
            </div>
            <div className="grid md:grid-cols-5 gap-4 max-w-6xl mx-auto">
              {timelineSteps.map((stepItem, i) => (
                <div
                  key={stepItem.title}
                  className="rounded-2xl p-6 border relative"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-1"
                    style={{ color: "var(--mint)" }}
                  >
                    {i + 1}. {stepItem.when}
                  </div>
                  <h3 className="text-base font-bold mb-2" style={{ color: "var(--bone)" }}>
                    {stepItem.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--slate)" }}>
                    {stepItem.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 10. WORKS INSIDE YOUR SYSTEM */}
        <Section className="py-20 border-b" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Works alongside your system
            </h2>
            <p className="text-lg mb-10 max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--slate)" }}>
              Outreach runs in our CRM. When a lead becomes a member, the outcome gets written into yours, so your front desk sees it like a walk-in. No parallel spreadsheet, no double entry.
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

        {/* 11. FAQ */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2
              className="text-4xl font-bold mb-12 text-center"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              The questions every operator asks
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="rounded-2xl border px-6"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <AccordionTrigger
                    className="text-left text-lg font-bold hover:no-underline"
                    style={{ color: "var(--bone)" }}
                  >
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed" style={{ color: "var(--slate)" }}>
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>

        {/* 12. LAUNCH LAB CTA */}
        <Section className="py-24 border-b" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Stress-test your numbers before you sign.
            </h2>
            <p className="text-lg font-semibold mb-8" style={{ color: "var(--mint)" }}>
              Not ready to apply? Run your numbers first.
            </p>
            <div
              className="rounded-3xl p-8 md:p-12 border mb-8 inline-block w-full max-w-2xl transition-all duration-200 hover:-translate-y-1"
              style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
            >
              <p className="text-xl mb-8" style={{ color: "var(--slate)" }}>
                Calculate your exact break-even, per-location impact, and network annual burn. Then survive the launch simulator.
              </p>
              <Link href="/launch-lab">
                <Button
                  className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                  style={{ backgroundColor: "var(--mint)", color: "#000" }}
                >
                  Open the Launch Lab
                </Button>
              </Link>
            </div>
          </div>
        </Section>

        {/* 13. FINAL CTA */}
        <Section className="py-32 text-center">
          <div className="container mx-auto px-4 md:px-6">
            <h2
              className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Stop paying to stay open.
            </h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto" style={{ color: "var(--slate)" }}>
              We only win when you open full.
            </p>
            <CTAPair placement="final_cta" />
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}
