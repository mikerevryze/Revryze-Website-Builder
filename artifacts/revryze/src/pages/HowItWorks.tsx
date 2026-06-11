import React, { useState, useEffect } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { useSubmitLead } from "@workspace/api-client-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { motion, useSpring, useTransform } from "framer-motion";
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

function AnimatedNumber({ value }: { value: number }) {
  const reducedMotion = usePrefersReducedMotion();
  const springValue = useSpring(value, { bounce: 0, duration: reducedMotion ? 0 : 500 });
  const displayValue = useTransform(springValue, (current) => Math.round(current).toLocaleString());

  useEffect(() => {
    springValue.set(value);
  }, [value, springValue]);

  return <motion.span>{displayValue}</motion.span>;
}

function BreakEvenCalculator() {
  const [members, setMembers] = useState(40);
  const [avgValue, setAvgValue] = useState(159);
  const [fixedCosts, setFixedCosts] = useState(40000);
  const [openings, setOpenings] = useState(4);
  const [email, setEmail] = useState("");

  const submitLead = useSubmitLead();

  const monthlyRevenue = members * avgValue;
  const monthlyNet = monthlyRevenue - fixedCosts;
  const breakevenMembers = Math.ceil(fixedCosts / avgValue);
  const memberGap = breakevenMembers - members;
  const isProfitable = monthlyNet >= 0;
  const annualImpact = monthlyNet * 12 * openings;

  const revryzeRevenue = 150 * avgValue;
  const revryzeNet = revryzeRevenue - fixedCosts;
  const revryzeAnnualImpact = revryzeNet * 12 * openings;

  const chartData = [
    { name: "Your plan", value: annualImpact, isRevryze: false },
    { name: "Revryze avg", value: revryzeAnnualImpact, isRevryze: true },
  ];

  const handleEmailSubmit = () => {
    if (!email) return;
    submitLead.mutate({ data: { source: "calculator", fields: { email, members, avgValue, fixedCosts, openings } } });
    setEmail("");
  };

  return (
    <div className="border-y py-24" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
          >
            The launch mathematics
          </h2>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: "var(--slate)" }}>
            Model your opening scenario. The numbers don't lie.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
          {/* Controls */}
          <div
            className="rounded-3xl p-8 border space-y-10"
            style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
          >
            {[
              { label: "Members at opening", value: members, min: 0, max: 500, step: 1, color: "var(--mint)", setter: setMembers, prefix: "", suffix: "" },
              { label: "Avg monthly value", value: avgValue, min: 50, max: 500, step: 5, color: "var(--mint)", setter: setAvgValue, prefix: "$", suffix: "" },
              { label: "Monthly fixed costs", value: fixedCosts, min: 0, max: 150000, step: 1000, color: "var(--failure-red)", setter: setFixedCosts, prefix: "$", suffix: "" },
              { label: "Planned openings (12mo)", value: openings, min: 1, max: 50, step: 1, color: "var(--mint)", setter: setOpenings, prefix: "", suffix: "" },
            ].map((s) => (
              <div key={s.label} className="space-y-4">
                <div className="flex justify-between items-end">
                  <label
                    className="text-sm font-bold tracking-widest uppercase"
                    style={{ color: s.color }}
                  >
                    {s.label}
                  </label>
                  <div
                    className="font-mono text-2xl font-bold"
                    style={{ color: "var(--bone)", fontVariantNumeric: "tabular-nums" }}
                  >
                    {s.prefix}{s.value.toLocaleString()}{s.suffix}
                  </div>
                </div>
                <Slider
                  value={[s.value]}
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  onValueChange={(val) => s.setter(val[0])}
                />
              </div>
            ))}
          </div>

          {/* Results */}
          <div className="space-y-6">
            <div
              className="rounded-3xl p-8 border relative overflow-hidden transition-all duration-300"
              style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundColor: isProfitable ? "rgba(43,240,166,0.04)" : "rgba(239,68,68,0.04)",
                }}
              />

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-2"
                    style={{ color: "var(--slate)" }}
                  >
                    Break-even members
                  </div>
                  <div
                    className="font-mono text-4xl font-bold"
                    style={{ color: "var(--bone)", fontVariantNumeric: "tabular-nums" }}
                  >
                    <AnimatedNumber value={breakevenMembers} />
                  </div>
                </div>
                <div>
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-2"
                    style={{ color: "var(--slate)" }}
                  >
                    Status
                  </div>
                  <div
                    className="font-mono text-xl font-bold pt-2 transition-colors duration-300"
                    style={{ color: isProfitable ? "var(--mint)" : "var(--failure-red)" }}
                  >
                    {isProfitable ? "Above by " : "Short by "}
                    <AnimatedNumber value={Math.abs(memberGap)} />
                  </div>
                </div>
              </div>

              <div
                className="mb-8 p-6 rounded-2xl border"
                style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
              >
                <div
                  className="text-xs font-bold tracking-widest uppercase mb-2"
                  style={{ color: "var(--slate)" }}
                >
                  {isProfitable ? "Monthly surplus" : "Monthly burn"}
                </div>
                <div
                  className="font-mono text-5xl md:text-6xl font-bold tracking-tight transition-colors duration-300"
                  style={{
                    color: isProfitable ? "var(--mint)" : "var(--failure-red)",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {isProfitable ? "+" : "-"}$<AnimatedNumber value={Math.abs(monthlyNet)} />
                </div>
              </div>

              <div className="h-48 w-full mt-8">
                <div
                  className="text-xs font-bold tracking-widest uppercase mb-4"
                  style={{ color: "var(--slate)" }}
                >
                  12-month network impact
                </div>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1c2821" vertical={false} />
                    <XAxis dataKey="name" stroke="#8FA39A" axisLine={false} tickLine={false} />
                    <YAxis
                      stroke="#8FA39A"
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      cursor={{ fill: "#1c2821" }}
                      contentStyle={{
                        backgroundColor: "#101513",
                        borderColor: "#1c2821",
                        fontFamily: "monospace",
                        color: "#F4F6F4",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Impact"]}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} isAnimationActive={false}>
                      {chartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            entry.isRevryze
                              ? "#2BF0A6"
                              : entry.value >= 0
                              ? "#4ade80"
                              : "#ef4444"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-8 text-center font-bold text-lg">
                {isProfitable ? (
                  <span style={{ color: "var(--mint)" }}>A strong prelaunch covers fixed costs on day one.</span>
                ) : (
                  <span style={{ color: "var(--bone)" }}>A weak prelaunch means you pay to stay open.</span>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email to save breakdown..."
                className="h-12"
                style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)", color: "var(--bone)" } as React.CSSProperties}
              />
              <Button
                onClick={handleEmailSubmit}
                disabled={!email || submitLead.isPending}
                className="h-12 font-bold px-6 active:scale-[0.98] transition-transform"
                style={{ backgroundColor: "var(--mint)", color: "#000" }}
              >
                {submitLead.isPending ? "Sending..." : "Email me"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  useSEO(
    "How it works | Revryze",
    "Understand the mathematics behind a successful franchise launch and how Revryze guarantees members before opening day."
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout>
        {/* 1. Intro */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
            <h1
              className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              The clock is ticking.
            </h1>
            <p className="text-xl leading-relaxed" style={{ color: "var(--slate)" }}>
              The moment the lease is signed, the game begins. Construction takes 12 to 16 weeks. Rent starts whether you have members or not. If you spend that time just watching walls go up, you lose.
            </p>
          </div>
        </Section>

        {/* 2. Calculator */}
        <Section>
          <BreakEvenCalculator />
        </Section>

        {/* 3. Comparison table */}
        <Section className="py-24 border-b" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <div className="text-center mb-16">
              <h2
                className="text-3xl md:text-5xl font-bold mb-4"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                Three ways to launch
              </h2>
              <p className="text-xl" style={{ color: "var(--slate)" }}>
                The hidden costs of doing it yourself.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="p-6 border-b w-1/4" style={{ borderColor: "var(--border-subtle)" }}></th>
                    <th
                      className="p-6 border-b w-1/4 font-bold text-xl"
                      style={{ borderColor: "var(--border-subtle)", color: "var(--bone)" }}
                    >
                      DIY
                    </th>
                    <th
                      className="p-6 border-b w-1/4 font-bold text-xl"
                      style={{ borderColor: "var(--border-subtle)", color: "var(--bone)" }}
                    >
                      Generic agency
                    </th>
                    <th
                      className="p-6 border-b w-1/4 font-bold text-xl rounded-t-2xl border-x border-t"
                      style={{
                        borderColor: "var(--border-subtle)",
                        color: "var(--mint)",
                        backgroundColor: "var(--ink)",
                      }}
                    >
                      Revryze
                    </th>
                  </tr>
                </thead>
                <tbody style={{ color: "var(--slate)" }}>
                  {[
                    { label: "Who runs ads?", diy: "You", agency: "Agency", ours: "Revryze" },
                    { label: "Who makes phone calls?", diy: "You / GM", agency: "You / GM", ours: "Revryze" },
                    {
                      label: "Close rate",
                      diy: "3–7%",
                      agency: "3–7%",
                      ours: "10–15%+",
                      ourColor: "var(--mint)",
                      badColor: "var(--failure-red)",
                    },
                    {
                      label: "The flaw",
                      diy: "Construction distraction",
                      agency: "Looks good, leaks execution",
                      ours: "None.",
                      last: true,
                    },
                    { label: "Guarantee", diy: "None", agency: "None", ours: "Guaranteed member count", ourColor: "var(--mint)", badColor: "var(--failure-red)" },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td
                        className={`p-6 font-semibold ${i < 4 ? "border-b" : ""}`}
                        style={{ borderColor: "var(--border-subtle)", color: "var(--bone)" }}
                      >
                        {row.label}
                      </td>
                      <td
                        className={`p-6 ${i < 4 ? "border-b" : ""}`}
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: (row as any).badColor && (row.diy === "None" || row.diy === "3–7%") ? "var(--failure-red)" : "var(--slate)",
                        }}
                      >
                        {row.diy}
                      </td>
                      <td
                        className={`p-6 ${i < 4 ? "border-b" : ""}`}
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: (row as any).badColor && (row.agency === "None" || row.agency === "3–7%") ? "var(--failure-red)" : "var(--slate)",
                        }}
                      >
                        {row.agency}
                      </td>
                      <td
                        className={`p-6 border-x ${i < 4 ? "border-b" : ""} ${i === 4 ? "rounded-b-2xl" : ""}`}
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--ink)",
                          color: (row as any).ourColor || "var(--slate)",
                          fontWeight: (row as any).ourColor ? "bold" : undefined,
                        }}
                      >
                        {row.ours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* 4. Timeline */}
        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-6 max-w-3xl mx-auto">
              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                The Revryze prelaunch timeline.
              </h2>
              <p className="text-xl" style={{ color: "var(--slate)" }}>
                Onboarding happens before the campaign clock starts. Lead generation is live from campaign day one.
              </p>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-6 mb-14 text-sm font-mono">
              <span className="flex items-center gap-2" style={{ color: "var(--slate)" }}>
                <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: "var(--border-subtle)" }}></span>
                Onboarding (pre-campaign)
              </span>
              <span className="flex items-center gap-2" style={{ color: "var(--bone)" }}>
                <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: "var(--mint)" }}></span>
                Campaign — leads live from day 1
              </span>
              <span className="flex items-center gap-2" style={{ color: "var(--slate)" }}>
                <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: "var(--slate)" }}></span>
                Post-open
              </span>
            </div>

            {/* Rail */}
            <div className="relative max-w-5xl mx-auto mb-16">
              <div
                className="hidden md:block absolute top-[2.25rem] left-0 right-0 h-0.5"
                style={{ backgroundColor: "var(--border-subtle)" }}
              ></div>
              <motion.div
                className="hidden md:block absolute top-[2.25rem] h-0.5 origin-left"
                style={{ left: "20%", right: "0", backgroundColor: "var(--mint)" }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
              />

              <div className="grid md:grid-cols-5 gap-6 relative z-10">
                {/* Onboarding */}
                <div
                  className="md:col-span-1 p-5 rounded-2xl border relative"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)", opacity: 0.7 }}
                >
                  <div
                    className="w-8 h-8 rounded-full font-bold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 border-4 text-sm"
                    style={{
                      backgroundColor: "var(--border-subtle)",
                      color: "var(--slate)",
                      borderColor: "var(--ink)",
                    }}
                  >
                    0
                  </div>
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-center mt-3 mb-1" style={{ color: "var(--slate)" }}>
                    Weeks 1–3
                  </div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-center mb-2" style={{ color: "var(--border-subtle)" }}>
                    Pre-campaign
                  </div>
                  <h3 className="font-bold text-base mb-2 text-center" style={{ color: "var(--slate)" }}>Onboarding</h3>
                  <ul className="text-xs space-y-1 text-center leading-relaxed" style={{ color: "var(--slate)" }}>
                    <li>Offer architecture</li>
                    <li>CRM and automation setup</li>
                    <li>Phone provisioning</li>
                    <li>Market research</li>
                    <li>Creative intake</li>
                    <li>Founding-member tiers engineered</li>
                  </ul>
                </div>

                {/* Campaign phase 1 */}
                <div
                  className="md:col-span-2 p-6 rounded-2xl border relative transition-all duration-200 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--mint)" }}
                >
                  <div
                    className="w-8 h-8 rounded-full font-bold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 border-4 text-sm"
                    style={{ backgroundColor: "var(--mint)", color: "#000", borderColor: "var(--ink)" }}
                  >
                    1
                  </div>
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-center mt-3 mb-1" style={{ color: "var(--mint)" }}>
                    Campaign weeks 1–12
                  </div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-center mb-2" style={{ color: "var(--border-subtle)" }}>
                    Ads live on day 1
                  </div>
                  <h3 className="font-bold text-xl mb-2 text-center" style={{ color: "var(--bone)" }}>Demand generation</h3>
                  <p className="text-sm text-center" style={{ color: "var(--slate)" }}>
                    Meta ads launch immediately. Leads flow in from day one. Revryze runs phone follow-up and pre-sales at full speed throughout construction.
                  </p>
                </div>

                {/* Campaign phase 2 */}
                <div
                  className="md:col-span-1 p-6 rounded-2xl border relative transition-all duration-200 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <div
                    className="w-8 h-8 rounded-full font-bold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 border-4 text-sm"
                    style={{ backgroundColor: "var(--mint)", color: "#000", borderColor: "var(--ink)" }}
                  >
                    2
                  </div>
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-center mt-3 mb-1" style={{ color: "var(--mint)" }}>
                    Campaign weeks 13–16
                  </div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-center mb-2" style={{ color: "var(--border-subtle)" }}>
                    Final push
                  </div>
                  <h3 className="font-bold text-base mb-2 text-center" style={{ color: "var(--bone)" }}>Founding-member push</h3>
                  <p className="text-xs text-center" style={{ color: "var(--slate)" }}>
                    Scarcity-driven final-tier pricing as opening day approaches.
                  </p>
                </div>

                {/* Post-open */}
                <div
                  className="md:col-span-1 p-5 rounded-2xl border relative transition-all duration-200 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
                >
                  <div
                    className="w-8 h-8 rounded-full font-bold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 border-4 text-sm"
                    style={{ backgroundColor: "var(--slate)", color: "#000", borderColor: "var(--ink)" }}
                  >
                    3
                  </div>
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-center mt-3 mb-1" style={{ color: "var(--slate)" }}>
                    Days 0–30
                  </div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-center mb-2" style={{ color: "var(--border-subtle)" }}>
                    Post-open
                  </div>
                  <h3 className="font-bold text-base mb-2 text-center" style={{ color: "var(--bone)" }}>Conversion and handoff</h3>
                  <p className="text-xs text-center" style={{ color: "var(--slate)" }}>
                    Members handed off with full CRM history. Retention support through day 30.
                  </p>
                </div>
              </div>
            </div>

            {/* Key distinction callout */}
            <div
              className="max-w-2xl mx-auto text-center rounded-2xl border p-6"
              style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
            >
              <p className="font-mono text-sm uppercase tracking-widest mb-2" style={{ color: "var(--slate)" }}>
                Key distinction
              </p>
              <p className="font-semibold" style={{ color: "var(--bone)" }}>
                Setup work happens <em>before</em> the campaign clock starts — not during it. When week 1 begins, ads are already live and leads are already coming in.
              </p>
            </div>
          </div>
        </Section>

        {/* 5. Guarantee */}
        <Section className="py-24 text-center border-b" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2
              className="text-4xl font-bold mb-6"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              What "guaranteed" means
            </h2>
            <div
              className="p-10 rounded-3xl border text-left transition-all duration-200 hover:-translate-y-1"
              style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)" }}
            >
              <p className="text-lg leading-relaxed mb-6" style={{ color: "var(--slate)" }}>
                When we run your full deployment, we agree on a founding-member target based on your break-even numbers and market viability. If we don't hit that number by opening day, we keep working for free until we do.
              </p>
              <p className="text-lg leading-relaxed font-bold" style={{ color: "var(--bone)" }}>
                Flat fee. No retainers. No percentage of revenue.
              </p>
            </div>
          </div>
        </Section>

        {/* 6. CTA */}
        <Section className="py-32 text-center">
          <div className="container mx-auto px-4 md:px-6">
            <h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-8"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              Want these numbers?
            </h2>
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-col sm:flex-row justify-center gap-4 w-full">
                <Link href="/apply">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                    style={{ backgroundColor: "var(--mint)", color: "#000" }}
                  >
                    Apply to work with us
                  </Button>
                </Link>
                <Link href="/simulator">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                    style={{ borderColor: "var(--border-subtle)", color: "var(--bone)", backgroundColor: "transparent" }}
                  >
                    Stress-test in the simulator
                  </Button>
                </Link>
              </div>
              <Link
                href="/funnel"
                className="font-bold text-sm inline-flex items-center gap-2 mt-4 transition-colors"
                style={{ color: "var(--mint)" }}
              >
                See exactly how we do it — Inside the funnel
              </Link>
            </div>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}
