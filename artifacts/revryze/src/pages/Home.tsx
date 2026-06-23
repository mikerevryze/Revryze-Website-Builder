import React, { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCountUp } from "@/hooks/use-count-up";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import logoDrybar from "@assets/drybar-Logo_1781741763928.webp";
import logoHotworx from "@assets/Hotworx_1781741763927.webp";
import logoBeem from "@assets/310aaa9b2172ae15e54ccf32b1278a80_1781741763929.webp";
import logoTheTox from "@assets/68c8cfea25bf6d6ebdeee4e1_195768_1781741763931.webp";
import logoSwet from "@assets/SwetStudio_(1)_1781741763930.avif";
import logoVoda from "@assets/voda-Logo_1781741763930.webp";
import logoPhenomenal from "@assets/pbc-Logo_1781741763926.webp";
import logoStrongPilates from "@assets/Strong_Tagline_Horizonal_-_Black_1781742029749.png";

type LogoEntry = { name: string; src?: string };

const logos: LogoEntry[] = [
  { name: "Strong Pilates", src: logoStrongPilates },
  { name: "Drybar", src: logoDrybar },
  { name: "HOTWORX", src: logoHotworx },
  { name: "Beem Light Sauna", src: logoBeem },
  { name: "The Tox", src: logoTheTox },
  { name: "Swet Studio", src: logoSwet },
  { name: "Voda", src: logoVoda },
  { name: "Phenomenal", src: logoPhenomenal },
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

export default function Home() {
  useSEO(
    "Revryze | Pre-sale agency for franchise brands",
    "Most operators think opening day is when revenue begins. Revryze sells founding memberships during construction so you open with paying members, guaranteed."
  );

  const [paused, setPaused] = useState(false);
  const [activeStat, setActiveStat] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStat((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  const stat1 = useCountUp(150, 1500, statsInView);
  const stat2 = useCountUp(35, 1500, statsInView);
  const stat3 = useCountUp(10, 1500, statsInView);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout>
        {/* 1. HERO */}
        <section className="relative pt-24 pb-32 overflow-hidden" style={{ backgroundColor: "var(--ink)" }}>
          {/* Ambient glow */}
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
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="max-w-2xl">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
                  style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                >
                  Most operators think opening day is when revenue begins. We don't.
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xl mb-10 leading-relaxed"
                  style={{ color: "var(--slate)" }}
                >
                  We sell founding memberships during your 12 to 16 week build, so you open with members, cash flow, and a waitlist instead of an empty room.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col sm:flex-row items-center gap-4"
                >
                  <Link href="/apply">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto text-lg h-14 px-8 rounded-full font-bold active:scale-[0.98] transition-transform"
                      style={{ backgroundColor: "var(--mint)", color: "#000" }}
                    >
                      Apply
                    </Button>
                  </Link>
                  <Link
                    href="/funnel"
                    className="text-base font-medium underline-offset-4 hover:underline transition-colors"
                    style={{ color: "var(--slate)" }}
                    onMouseOver={(e) => (e.currentTarget.style.color = "var(--mint)")}
                    onMouseOut={(e) => (e.currentTarget.style.color = "var(--slate)")}
                  >
                    See how it works →
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="relative lg:ml-auto w-full max-w-md"
              >
                <div
                  ref={statsRef}
                  className="rounded-3xl p-8 border shadow-2xl relative z-10 flex flex-col gap-6"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  {[
                    { label: "Founding members per opening", value: `${stat1}–300`, accent: stat1 >= 150 },
                    { label: "Median lead-to-sale", value: "3.5 days", accent: false },
                    { label: "Average ROI on engagement", value: `${stat3}×+`, accent: false },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="rounded-2xl p-6 border transition-all duration-500"
                      style={{
                        backgroundColor: "var(--ink)",
                        borderColor: activeStat === i ? "var(--mint)" : "var(--border-subtle)",
                        boxShadow: activeStat === i ? "0 0 12px rgba(43,240,166,0.12)" : undefined,
                      }}
                    >
                      <div
                        className="text-xs font-bold tracking-widest uppercase mb-2"
                        style={{ color: "var(--slate)" }}
                      >
                        {item.label}
                      </div>
                      <div
                        className="font-mono text-5xl font-bold tracking-tight"
                        style={{
                          color: activeStat === i ? "var(--mint)" : "var(--bone)",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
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
            <p
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: "var(--slate)" }}
            >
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
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="carousel-logo"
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

        {/* 3. THE PROBLEM */}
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

        {/* 4. HOW IT WORKS TEASER */}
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
                <div
                  key={card.n}
                  className="p-8 border rounded-3xl relative transition-all duration-200 hover:-translate-y-1"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--carbon)",
                  }}
                >
                  <div
                    className="text-5xl font-extrabold absolute top-4 right-6 select-none"
                    style={{ color: "var(--border-subtle)", fontFamily: "var(--app-font-display)" }}
                  >
                    {card.n}
                  </div>
                  <h3
                    className="text-xl font-bold mb-3 relative z-10"
                    style={{ color: "var(--bone)" }}
                  >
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

        {/* 5. SERVICES TEASER */}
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
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
              {[
                { title: "Prelaunch OS", sub: "The system, in your hands." },
                { title: "Conversion Engineering", sub: "We make your team close like ours." },
                { title: "Revryze Full Deploy", sub: "We run the entire prelaunch.", featured: true },
              ].map((tier) => (
                <div
                  key={tier.title}
                  className="p-8 rounded-2xl border transition-all duration-200 hover:-translate-y-1 relative overflow-hidden"
                  style={{
                    backgroundColor: "var(--ink)",
                    borderColor: tier.featured ? "var(--mint)" : "var(--border-subtle)",
                    boxShadow: tier.featured ? "0 0 24px rgba(43,240,166,0.1)" : undefined,
                  }}
                >
                  {tier.featured && (
                    <div
                      className="absolute top-0 right-0 text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-bl-lg"
                      style={{ backgroundColor: "var(--mint)", color: "#000" }}
                    >
                      Most popular
                    </div>
                  )}
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                  >
                    {tier.title}
                  </h3>
                  <p className="mb-6 font-medium" style={{ color: "var(--slate)" }}>
                    "{tier.sub}"
                  </p>
                  <Link href="/services">
                    <Button
                      className="w-full active:scale-[0.98] transition-transform"
                      style={
                        tier.featured
                          ? { backgroundColor: "var(--mint)", color: "#000" }
                          : {
                              backgroundColor: "transparent",
                              border: "1px solid var(--border-subtle)",
                              color: "var(--bone)",
                            }
                      }
                    >
                      Learn more
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 6. CASE STUDY STRIP */}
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
                We change the math for leading brands.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
              {[
                { brand: "Strong Pilates", stat: "300", label: "Members at launch", detail: "", tag: "" },
                { brand: "Drybar", stat: "110", label: "Founding members in 45 days", detail: "", tag: "" },
                { brand: "Beem Light Sauna", stat: "170+", label: "Avg members at launch", detail: "across 50+ openings", tag: "" },
                { brand: "Swet Studio", stat: "40 to 170+", label: "150 memberships sold in 60 days", detail: "", tag: "Relaunch" },
              ].map((cs) => (
                <div
                  key={cs.brand}
                  className="p-8 rounded-2xl border transition-all duration-200 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <h3
                      className="text-xl font-bold"
                      style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                    >
                      {cs.brand}
                    </h3>
                    {cs.tag && (
                      <span
                        className="flex-shrink-0 text-xs font-bold tracking-widest uppercase px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: "var(--border-subtle)", color: "var(--slate)" }}
                      >
                        {cs.tag}
                      </span>
                    )}
                  </div>
                  <div
                    className="font-mono text-3xl font-bold mb-1"
                    style={{ color: "var(--mint)", fontVariantNumeric: "tabular-nums" }}
                  >
                    {cs.stat}
                  </div>
                  <p
                    className="text-sm font-bold uppercase tracking-widest"
                    style={{ color: "var(--slate)" }}
                  >
                    {cs.label}
                  </p>
                  {cs.detail && (
                    <p className="text-xs mt-2" style={{ color: "var(--slate)" }}>
                      {cs.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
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

        {/* 7. CALCULATOR HOOK */}
        <Section className="py-24 border-b" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <h2
              className="text-4xl md:text-5xl font-bold mb-8"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Stress-test your numbers before you sign.
            </h2>
            <div
              className="rounded-3xl p-8 md:p-12 border mb-8 inline-block w-full max-w-2xl transition-all duration-200 hover:-translate-y-1"
              style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
            >
              <p className="text-xl mb-8" style={{ color: "var(--slate)" }}>
                Calculate your exact break-even, per-location impact, and network annual burn — then survive the launch simulator.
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

        {/* 8. FINAL CTA */}
        <Section className="py-32 text-center">
          <div className="container mx-auto px-4 md:px-6">
            <h2
              className="text-4xl md:text-6xl font-bold tracking-tight mb-8"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              We guarantee membership counts at opening.
            </h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto" style={{ color: "var(--slate)" }}>
              We own the ads, the follow-up, the phone sales, and the offer architecture. You focus on construction.
            </p>
            <Link href="/apply">
              <Button
                size="lg"
                className="text-xl h-16 px-10 rounded-full font-bold shadow-xl active:scale-[0.98] transition-transform"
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
