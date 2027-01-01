import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { CLIENT_NAMES_PUBLIC, SHOW_SIMULATOR, SWET_MEMBERS } from "@/config/site";
import { FounderVideo } from "@/components/FounderVideo";
import { HeroCall } from "@/components/HeroCall";
import { HeroPhone, PhoneCord } from "@/components/PhoneCord";
import { StudioClip } from "@/components/StudioClip";
import { RollingNumber } from "@/components/RollingNumber";
import { CTAPair, blend, H2, PillLink, Section, SplitHeading, WRAP, display } from "@/components/site";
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

const offers = [
  {
    title: "Pre-launch",
    who: "For studios opening soon",
    accent: "var(--mint)",
    steps: [
      { label: "Facebook and Instagram ads", body: "We run the ads that bring in your founding-member leads." },
      {
        label: "Calls, texts, and emails",
        body: "US-based closers reach every lead in under 3 minutes and sell them the membership.",
      },
      { label: "By opening day", body: "You open with your member count, guaranteed in writing." },
    ],
    terms: "12 to 16 weeks. Flat fee.",
    href: "/services#pre-launch",
  },
  {
    title: "Always On",
    who: "For studios already open",
    accent: "var(--lilac)",
    steps: [
      { label: "Facebook and Instagram ads", body: "We run your ads for you, or work the leads you already get." },
      {
        label: "Calls, texts, and emails",
        body: "We reach every lead in under 3 minutes and keep following up for weeks.",
      },
      { label: "Every month", body: "New leads booked into a first class, ready for your team to sign up." },
    ],
    terms: "Flat monthly fee.",
    href: "/services#always-on",
  },
];

const timelineSteps = [
  { title: "Kickoff call", when: "Day 1", body: "Target number, offer, timeline, and access to your studio software." },
  { title: "Brand immersion", when: "Week 1", body: "Voice, pricing, objections, and the local market." },
  { title: "Build", when: "Week 1–2", body: "Nurture sequences, call scripts, CRM pipelines, and reporting." },
  {
    title: "A2P approval",
    when: "Up to 3 weeks",
    body: "10DLC registration for the texting number. Filed day one, runs in the background.",
  },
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

export default function Home() {
  useSEO(
    "Revryze | We sell memberships",
    "Facebook and Instagram ads and membership sales for boutique fitness, wellness, and recovery locations opening soon or already open. US-based closers, flat fee, and no revenue share.",
  );

  const [paused, setPaused] = useState(false);
  const [plug, setPlug] = useState<number | null>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const rise = (delay = 0) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay },
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      <Layout>
        {/* 1. HERO: the phone, its cord, and the call it runs into */}
        <section className="relative overflow-hidden">
          <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
          <div className={`${WRAP} relative pt-12 md:pt-16 lg:pt-10 pb-20 md:pb-28`}>
            <div className="relative pt-24 pb-24 sm:pt-0 sm:pb-32 lg:pb-72">
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-8">
                <motion.div {...rise()} className="self-center relative z-10 pr-9 sm:pr-64 lg:pr-0">
                  <h1
                    className="text-[2.75rem] sm:text-6xl xl:text-7xl font-normal tracking-tight leading-[1.02] text-balance mb-6"
                    style={display}
                  >
                    Your next member is on the line.
                  </h1>
                  <p className="text-lg leading-relaxed mb-8 max-w-lg" style={{ color: "var(--slate)" }}>
                    Whether you're opening soon or already open, Revryze fills your boutique fitness, wellness, or
                    recovery studio. We run the Facebook and Instagram ads, and US-based closers call, text, and email
                    every lead. Flat fee, no percentage of what we sell.
                  </p>
                  <CTAPair placement="hero" />
                </motion.div>
                <HeroPhone boxRef={phoneRef} />
              </div>
              <PhoneCord phoneRef={phoneRef} onPlug={setPlug} />
            </div>
            <HeroCall plug={plug} />
          </div>
        </section>

        {/* 2. LOGO CAROUSEL */}
        <Section className="pb-20 md:pb-28 overflow-hidden">
          <p className="text-sm text-center mb-8 px-5" style={{ color: "var(--slate)" }}>
            Trusted by leading franchise brands
          </p>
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
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="carousel-logo"
                      style={logo.height ? { height: logo.height } : undefined}
                      loading="lazy"
                    />
                  ) : (
                    <span
                      className="text-xl md:text-2xl font-bold whitespace-nowrap transition-colors"
                      style={{ color: "var(--slate)" }}
                    >
                      {logo.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* WHAT THE CALL LEADS TO */}
        <StudioClip />

        {/* THE TWO OFFERS, each from ad to outcome */}
        <Section className="pb-24 md:pb-32">
          <div className={WRAP}>
            <h2 className={`${H2} max-w-4xl mb-12 md:mb-16`}>
              Opening soon or already open, we bring in the leads and work every one.
            </h2>
            <div className="grid lg:grid-cols-2 gap-3 md:gap-4">
              {offers.map((offer) => (
                <div
                  key={offer.title}
                  className="rounded-2xl border-t-4 p-6 md:p-10 flex flex-col"
                  style={{ borderColor: offer.accent, backgroundColor: "var(--carbon)" }}
                >
                  <h3 className="text-4xl md:text-5xl font-normal tracking-tight mb-3" style={display}>
                    {offer.title}
                  </h3>
                  <p className="text-lg mb-10">{offer.who}</p>
                  <dl className="flex-1 mb-8">
                    {offer.steps.map((step) => (
                      <div
                        key={step.label}
                        className="border-t py-5 grid sm:grid-cols-[9.5rem_1fr] gap-1 sm:gap-6"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <dt className="font-semibold">{step.label}</dt>
                        <dd className="leading-relaxed" style={{ color: "var(--slate)" }}>
                          {step.body}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex flex-col items-start gap-5">
                    <p>{offer.terms}</p>
                    <PillLink href={offer.href} label={`See ${offer.title}`}>
                      See {offer.title}
                    </PillLink>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. PROVEN RESULTS */}
        <Section className="pb-24 md:pb-32">
          <div className={WRAP}>
            <SplitHeading title="Proven results">Real openings, not projections.</SplitHeading>
            <div className="grid sm:grid-cols-2 gap-3 md:gap-4 mb-10">
              {resultCards.map((cs) => (
                <div
                  key={cs.brand + cs.stat}
                  className="p-6 md:p-8 rounded-2xl border"
                  style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--carbon)" }}
                >
                  <h3 className="text-base font-medium mb-8" style={{ color: "var(--mint)" }}>
                    {cs.brand}
                  </h3>
                  <div className="text-5xl md:text-6xl tracking-tight mb-2" style={display}>
                    <RollingNumber value={cs.stat} />
                  </div>
                  <p className="text-lg mb-4">{cs.label}</p>
                  <p className="leading-relaxed" style={{ color: "var(--slate)" }}>
                    {cs.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <p className="max-w-xl">
                100+ pre-launches run on one methodology across boutique fitness, recovery, and beauty.
              </p>
              <PillLink href="/results">See all results</PillLink>
            </div>
          </div>
        </Section>

        {/* STATS */}
        <Section className="pb-24 md:pb-32">
          <div className={WRAP}>
            <p className="text-2xl md:text-4xl leading-snug tracking-tight max-w-4xl mb-12 md:mb-16" style={display}>
              Member count guaranteed in writing. Flat fee, no rev share. US-based closers answer every lead in under 3
              minutes.{" "}
              <span style={{ color: "var(--slate)" }}>Miss the number and we keep working until we hit it.</span>
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {heroStats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border p-4 md:p-6 min-w-0"
                  style={
                    item.value === "Guaranteed"
                      ? { borderColor: "var(--lilac)", backgroundColor: "var(--lilac)", color: "var(--ink)" }
                      : { borderColor: "var(--mint)" }
                  }
                >
                  <div
                    className="tracking-tight whitespace-nowrap mb-3 text-[1.375rem] sm:text-4xl lg:text-[1.75rem] xl:text-4xl"
                    style={{ ...display, color: item.value === "Guaranteed" ? "var(--ink)" : "var(--mint)" }}
                  >
                    <RollingNumber value={item.value} />
                  </div>
                  <div className="text-sm leading-snug">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 3. THE PROBLEM + 4. COST STATS */}
        <Section className="py-24 md:py-32 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          <div className={WRAP}>
            <p className="text-3xl md:text-5xl leading-[1.2] tracking-tight mb-14 md:mb-20" style={display}>
              You finally get your certificate of occupancy.
              <br />
              Your team is fired up. You unlock the doors.
              <br />
              And no one walks in.
              <br />
              <span style={{ color: "var(--slate)" }}>That is how most studios open.</span>
            </p>
            <p className="text-lg mb-6" style={{ color: "var(--slate)" }}>
              The numbers behind that quiet opening:
            </p>
            <div className="grid md:grid-cols-3 gap-3 md:gap-4 mb-16 md:mb-24">
              {[
                { value: "6–12", label: "months of burn before break-even" },
                { value: "$40K–$80K", label: "lost in the first year of operations" },
                { value: "67%", label: "of membership franchises unprofitable at launch" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl overflow-hidden"
                  style={{ backgroundColor: "var(--carbon)" }}
                >
                  <div className="h-1" style={{ backgroundColor: "var(--failure-red)" }} />
                  <div className="p-6 md:p-8">
                    <div
                      className="text-4xl md:text-5xl tracking-tight mb-4"
                      style={{ ...display, color: "var(--failure-red)" }}
                    >
                      <RollingNumber value={item.value} />
                    </div>
                    <div>{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
            <p
              className="text-3xl md:text-5xl leading-tight tracking-tight text-center text-balance max-w-3xl mx-auto"
              style={display}
            >
              "A weak prelaunch means you pay to stay open."
            </p>
          </div>
        </Section>

        {/* MIKE'S VIDEO */}
        <Section className="pb-24 md:pb-32">
          <div className={`${WRAP} grid lg:grid-cols-2 gap-8 lg:gap-16 items-center`}>
            <h2 className={H2}>
              Your team coaches. <span style={{ color: "var(--mint)" }}>We sell memberships.</span>
            </h2>
            <FounderVideo />
          </div>
        </Section>

        {/* 6. THE GUARANTEE */}
        <Section className="pb-24 md:pb-32">
          <div className={WRAP}>
            <div
              className="rounded-[2rem] p-2 md:p-2.5"
              style={{
                background: "linear-gradient(150deg, var(--bone) 0%, var(--mint) 40%, var(--lilac) 100%)",
              }}
            >
              <div
                className="rounded-[1.5rem] px-6 py-14 md:px-14 md:py-24"
                style={{ backgroundColor: "var(--carbon)" }}
              >
                <h2 className="text-center tracking-tight leading-[1.05] text-balance max-w-5xl mx-auto mb-8 font-normal">
                  <span className="block text-5xl md:text-7xl mb-4" style={display}>
                    We carry the number.
                  </span>
                  <span
                    className="block text-2xl md:text-4xl leading-[1.2]"
                    style={{ ...display, color: "var(--mint)" }}
                  >
                    Every other vendor sells you effort and hands you the risk.
                  </span>
                </h2>
                <p
                  className="text-lg leading-relaxed text-center max-w-2xl mx-auto mb-16 md:mb-20"
                  style={{ color: "var(--slate)" }}
                >
                  We agree on your member count before we start and write it into the agreement. Flat fee. No revenue
                  share, no per-lead cost. If we miss it, that is our problem to fix. Your number is our number.
                </p>
                <div className="grid md:grid-cols-3 gap-8 md:gap-10">
                  {[
                    { title: "Guaranteed in writing", body: "The member count goes in the agreement before we start." },
                    { title: "Flat fee", body: "No revenue share. No per-lead cost. No percentage of what we sell." },
                    {
                      title: "We keep going",
                      body: "Miss the number by opening day and we keep working until we hit it.",
                    },
                  ].map((item, i) => (
                    <div key={item.title} className="border-t-2 pt-5" style={{ borderColor: blend(i, 3) }}>
                      <h3 className="text-2xl font-normal tracking-tight mb-2" style={display}>
                        {item.title}
                      </h3>
                      <p className="leading-relaxed" style={{ color: "var(--slate)" }}>
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* 7. HOW IT WORKS */}
        <Section className="py-24 md:py-32 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          <div className={WRAP}>
            <SplitHeading title="How it works">
              A disciplined, staged approach to acquiring recurring revenue before you open.
            </SplitHeading>
            <ol className="grid md:grid-cols-3 gap-3 md:gap-4 mb-12">
              {[
                {
                  n: 1,
                  title: "Pre-sell during construction",
                  body: "We run the ads and make the calls while you manage the build-out.",
                },
                {
                  n: 2,
                  title: "Open at break-even",
                  body: "Doors open with enough recurring revenue to cover fixed costs immediately.",
                },
                {
                  n: 3,
                  title: "Scale the playbook",
                  body: "Take the proven system and apply it to every new location you open.",
                },
              ].map((card) => (
                <li key={card.n} className="rounded-2xl p-6 md:p-8" style={{ backgroundColor: "var(--carbon)" }}>
                  <span
                    className="w-10 h-10 rounded-full flex items-center justify-center mb-12"
                    style={{ ...display, backgroundColor: blend(card.n - 1, 3), color: "var(--ink)" }}
                  >
                    {card.n}
                  </span>
                  <h3 className="text-2xl font-normal tracking-tight mb-3" style={display}>
                    {card.title}
                  </h3>
                  <p className="leading-relaxed" style={{ color: "var(--slate)" }}>
                    {card.body}
                  </p>
                </li>
              ))}
            </ol>
            <PillLink href="/funnel">See inside the funnel</PillLink>
          </div>
        </Section>

        {/* 9. SELLING INSIDE THREE WEEKS */}
        <Section className="py-24 md:py-32 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          <div className={WRAP}>
            <SplitHeading title="Selling inside three weeks">
              Kickoff to first pre-sale conversation runs one to three weeks. Every day of that window is build, not
              waiting.
            </SplitHeading>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0">
              {timelineSteps.map((stepItem, i) => (
                <li
                  key={stepItem.title}
                  className="border-t-2 pt-5 lg:pr-6"
                  style={{ borderColor: blend(i, timelineSteps.length) }}
                >
                  <p className="text-sm mb-6" style={{ color: "var(--mint)" }}>
                    {stepItem.when}
                  </p>
                  <h3 className="text-xl font-normal tracking-tight mb-2" style={display}>
                    {stepItem.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--slate)" }}>
                    {stepItem.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* 10. WORKS INSIDE YOUR SYSTEM */}
        <Section className="py-24 md:py-32 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          <div className={WRAP}>
            <SplitHeading title="Works alongside your system">
              Outreach runs in our CRM. When a lead becomes a member, the outcome gets written into yours, so your front
              desk sees it like a walk-in. No parallel spreadsheet, no double entry.
            </SplitHeading>
            <ul className="flex flex-wrap gap-3">
              {integrations.map((name) => (
                <li
                  key={name}
                  className="px-6 py-3 md:px-8 md:py-4 rounded-full border text-lg md:text-xl"
                  style={{ ...display, borderColor: "var(--border-subtle)", backgroundColor: "var(--carbon)" }}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* 11. FAQ */}
        <Section className="py-24 md:py-32 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          <div className={`${WRAP} grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16`}>
            <h2 className={H2} style={display}>
              The questions every operator asks
            </h2>
            <Accordion type="single" collapsible>
              {faqItems.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} style={{ borderColor: "var(--border-subtle)" }}>
                  <AccordionTrigger className="text-left text-lg md:text-xl font-normal py-6 hover:no-underline hover:text-[#2BF0A6]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent
                    className="text-base leading-relaxed pb-6 max-w-xl"
                    style={{ color: "var(--slate)" }}
                  >
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>

        {/* 12. LAUNCH LAB CTA */}
        <Section className="pb-24 md:pb-32">
          <div className={WRAP}>
            <div
              className="rounded-[2rem] p-2 md:p-2.5"
              style={{
                background: "linear-gradient(120deg, var(--lilac) 0%, var(--mint) 60%, var(--bone) 100%)",
              }}
            >
              <div
                className="rounded-[1.5rem] p-7 md:p-14 grid lg:grid-cols-2 gap-8 lg:gap-16 lg:items-end"
                style={{ backgroundColor: "var(--carbon)" }}
              >
                <h2 className={H2} style={display}>
                  Stress-test your numbers before you sign.
                </h2>
                <div>
                  <p className="text-lg mb-3" style={{ color: "var(--mint)" }}>
                    Not ready to apply? Run your numbers first.
                  </p>
                  <p className="text-lg leading-relaxed mb-8" style={{ color: "var(--slate)" }}>
                    Calculate your exact break-even, per-location impact, and network annual burn.
                    {SHOW_SIMULATOR && " Then survive the launch simulator."}
                  </p>
                  <PillLink href="/launch-lab">Open the Launch Lab</PillLink>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* 13. FINAL CTA */}
        <Section
          className="relative py-28 md:py-40 text-center border-t overflow-hidden"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
          <div className={`${WRAP} relative`}>
            <h2
              className="text-5xl md:text-7xl font-normal tracking-tight leading-[1.05] text-balance mb-5"
              style={display}
            >
              Full on day 1 and day 1000.
            </h2>
            <p className="text-xl md:text-2xl mb-10" style={{ ...display, color: "var(--mint)" }}>
              We only win when you open full.
            </p>
            <CTAPair placement="final_cta" centered />
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}
