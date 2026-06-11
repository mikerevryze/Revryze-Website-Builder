import React, { useState, useEffect } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { useSubmitLead } from "@workspace/api-client-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion, useSpring, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

function Section({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <motion.section
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4 }}
      className={className}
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

  // Computations
  const monthlyRevenue = members * avgValue;
  const monthlyNet = monthlyRevenue - fixedCosts;
  const breakevenMembers = Math.ceil(fixedCosts / avgValue);
  const memberGap = breakevenMembers - members;
  const isProfitable = monthlyNet >= 0;
  const annualImpact = monthlyNet * 12 * openings;
  
  // Revryze comparison (assume 150 members)
  const revryzeRevenue = 150 * avgValue;
  const revryzeNet = revryzeRevenue - fixedCosts;
  const revryzeAnnualImpact = revryzeNet * 12 * openings;

  const chartData = [
    { name: 'Your Plan', value: annualImpact, isRevryze: false },
    { name: 'Revryze Avg', value: revryzeAnnualImpact, isRevryze: true }
  ];

  const handleEmailSubmit = () => {
    if (!email) return;
    submitLead.mutate({
      data: {
        source: "calculator",
        fields: { email, members, avgValue, fixedCosts, openings }
      }
    });
    setEmail(""); // clear input, we can show a small success state if we want
  };

  return (
    <div className="bg-[#0a0a0a] border-y border-[#262626] text-white py-24 font-sans">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">The Launch Mathematics</h2>
          <p className="text-xl text-[#9ca3af] max-w-2xl mx-auto">Model your opening scenario. The numbers don't lie.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Controls (Left) */}
          <div className="bg-[#171717] rounded-3xl p-8 border border-[#262626] space-y-10">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-sm font-bold tracking-widest uppercase text-[#9ca3af]">Members at Opening</label>
                <div className="font-mono text-2xl font-bold">{members}</div>
              </div>
              <Slider 
                value={[members]} min={0} max={500} step={1} 
                onValueChange={(val) => setMembers(val[0])}
                className="[&>[role=slider]]:border-[#00F5A0] [&>[role=track]]:bg-[#262626] [&>[role=track]>[data-orientation=horizontal]]:bg-[#00F5A0]"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-sm font-bold tracking-widest uppercase text-[#9ca3af]">Avg Monthly Value ($)</label>
                <div className="font-mono text-2xl font-bold">${avgValue}</div>
              </div>
              <Slider 
                value={[avgValue]} min={50} max={500} step={5} 
                onValueChange={(val) => setAvgValue(val[0])}
                className="[&>[role=slider]]:border-[#00F5A0] [&>[role=track]]:bg-[#262626] [&>[role=track]>[data-orientation=horizontal]]:bg-[#00F5A0]"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-sm font-bold tracking-widest uppercase text-[#ef4444]">Monthly Fixed Costs ($)</label>
                <div className="font-mono text-2xl font-bold text-[#ef4444]">${fixedCosts.toLocaleString()}</div>
              </div>
              <Slider 
                value={[fixedCosts]} min={0} max={150000} step={1000} 
                onValueChange={(val) => setFixedCosts(val[0])}
                className="[&>[role=slider]]:border-[#ef4444] [&>[role=track]]:bg-[#262626] [&>[role=track]>[data-orientation=horizontal]]:bg-[#ef4444]"
              />
              <p className="text-xs text-gray-500">Rent, debt service, admin payroll, software.</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-sm font-bold tracking-widest uppercase text-[#9ca3af]">Planned Openings (12mo)</label>
                <div className="font-mono text-2xl font-bold">{openings}</div>
              </div>
              <Slider 
                value={[openings]} min={1} max={50} step={1} 
                onValueChange={(val) => setOpenings(val[0])}
                className="[&>[role=slider]]:border-[#00F5A0] [&>[role=track]]:bg-[#262626] [&>[role=track]>[data-orientation=horizontal]]:bg-[#00F5A0]"
              />
            </div>
          </div>

          {/* Results (Right) */}
          <div className="space-y-6">
            <div className="bg-[#171717] rounded-3xl p-8 border border-[#262626] relative overflow-hidden transition-all duration-300">
              {isProfitable ? (
                <div className="absolute inset-0 bg-[#00F5A0] opacity-5 mix-blend-screen pointer-events-none"></div>
              ) : (
                <div className="absolute inset-0 bg-[#ef4444] opacity-5 mix-blend-screen pointer-events-none"></div>
              )}
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="text-xs font-bold tracking-widest uppercase text-[#9ca3af] mb-2">Break-even Members</div>
                  <div className="font-mono text-4xl font-bold"><AnimatedNumber value={breakevenMembers} /></div>
                </div>
                <div>
                  <div className="text-xs font-bold tracking-widest uppercase text-[#9ca3af] mb-2">Status</div>
                  <div className={`font-mono text-xl font-bold pt-2 transition-colors duration-300 ${isProfitable ? 'text-[#00F5A0]' : 'text-[#ef4444]'}`}>
                    {isProfitable ? `Above by ` : `Short by `}
                    <AnimatedNumber value={Math.abs(memberGap)} />
                  </div>
                </div>
              </div>
              
              <div className="mb-8 p-6 rounded-2xl border border-[#262626] bg-[#0a0a0a]">
                <div className="text-xs font-bold tracking-widest uppercase text-[#9ca3af] mb-2">
                  {isProfitable ? "Monthly Surplus" : "Monthly Burn"}
                </div>
                <div className={`font-mono text-5xl md:text-6xl font-bold tracking-tight transition-colors duration-300 ${isProfitable ? 'text-[#00F5A0]' : 'text-[#ef4444]'}`}>
                  {isProfitable ? "+" : "-"}$<AnimatedNumber value={Math.abs(monthlyNet)} />
                </div>
              </div>

              <div className="h-48 w-full mt-8">
                <div className="text-xs font-bold tracking-widest uppercase text-[#9ca3af] mb-4">12-Month Network Impact</div>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                    <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
                    <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} tickFormatter={(val) => `$${(val/1000).toFixed(0)}k`} />
                    <Tooltip 
                      cursor={{fill: '#262626'}}
                      contentStyle={{ backgroundColor: '#171717', borderColor: '#262626', fontFamily: 'monospace', color: '#fff' }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'Impact']}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} isAnimationActive={false}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.isRevryze ? '#00F5A0' : (entry.value >= 0 ? '#4ade80' : '#ef4444')} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-8 text-center font-bold text-lg">
                {isProfitable ? (
                  <span className="text-[#00F5A0] transition-colors">A strong prelaunch covers fixed costs on day one.</span>
                ) : (
                  <span className="text-white transition-colors">A weak prelaunch means you pay to stay open.</span>
                )}
              </div>
            </div>

            {/* Email capture */}
            <div className="flex gap-2">
              <Input 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email to save breakdown..." 
                className="bg-[#171717] border-[#262626] h-12 text-white focus-visible:ring-[#00F5A0]" 
              />
              <Button 
                onClick={handleEmailSubmit}
                disabled={!email || submitLead.isPending}
                className="h-12 bg-white text-black hover:bg-gray-200 font-bold px-6 active:scale-[0.98] transition-transform"
              >
                {submitLead.isPending ? "Sending..." : "Email Me"}
              </Button>
            </div>
            <p className="text-xs text-gray-500 font-mono text-center">Revryze guarantees membership counts at openings.</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  useSEO("How It Works | Revryze", "Understand the mathematics behind a successful franchise launch and how Revryze guarantees members before opening day.");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout theme="light">
        {/* 1. Setup (Light) */}
        <Section className="py-24 bg-white text-center">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">The clock is ticking.</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              The moment the lease is signed, the game begins. Construction takes 12 to 16 weeks. Rent starts whether you have members or not. If you spend that time just watching walls go up, you lose.
            </p>
          </div>
        </Section>

        {/* 2. Calculator (Dark) */}
        <Section className="">
          <BreakEvenCalculator />
        </Section>

        {/* 3. Comparison (Dark) */}
        <Section className="dark bg-[#0a0a0a] text-white py-24 pb-32">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Three Ways to Launch</h2>
              <p className="text-gray-400 text-xl">The hidden costs of "doing it yourself".</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="p-6 border-b border-[#262626] w-1/4"></th>
                    <th className="p-6 border-b border-[#262626] w-1/4 font-bold text-xl">DIY</th>
                    <th className="p-6 border-b border-[#262626] w-1/4 font-bold text-xl">Generic Agency</th>
                    <th className="p-6 border-b border-[#262626] w-1/4 font-bold text-xl text-[#00F5A0] bg-[#171717] rounded-t-2xl border-x border-t">Revryze</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  <tr>
                    <td className="p-6 border-b border-[#262626] font-semibold text-white">Who runs ads?</td>
                    <td className="p-6 border-b border-[#262626]">You</td>
                    <td className="p-6 border-b border-[#262626]">Agency</td>
                    <td className="p-6 border-b border-[#262626] bg-[#171717] border-x">Revryze</td>
                  </tr>
                  <tr>
                    <td className="p-6 border-b border-[#262626] font-semibold text-white">Who makes phone calls?</td>
                    <td className="p-6 border-b border-[#262626]">You / GM</td>
                    <td className="p-6 border-b border-[#262626]">You / GM</td>
                    <td className="p-6 border-b border-[#262626] bg-[#171717] border-x">Revryze</td>
                  </tr>
                  <tr>
                    <td className="p-6 border-b border-[#262626] font-semibold text-white">Close Rate</td>
                    <td className="p-6 border-b border-[#262626] text-[#ef4444]">3–7%</td>
                    <td className="p-6 border-b border-[#262626] text-[#ef4444]">3–7%</td>
                    <td className="p-6 border-b border-[#262626] bg-[#171717] border-x text-[#00F5A0] font-bold">10–15%+</td>
                  </tr>
                  <tr>
                    <td className="p-6 border-b border-[#262626] font-semibold text-white">The Flaw</td>
                    <td className="p-6 border-b border-[#262626]">Construction distraction</td>
                    <td className="p-6 border-b border-[#262626]">"Looks good on paper, leaks execution"</td>
                    <td className="p-6 border-b border-[#262626] bg-[#171717] rounded-b-2xl border-x border-b">None.</td>
                  </tr>
                  <tr>
                    <td className="p-6 font-semibold text-white">Guarantee</td>
                    <td className="p-6 text-[#ef4444]">None</td>
                    <td className="p-6 text-[#ef4444]">None</td>
                    <td className="p-6 text-[#00F5A0] font-bold">Guaranteed Member Count</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* 4. Timeline (Light) */}
        <Section className="py-24 bg-white border-y border-gray-200">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-6 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4">The Revryze prelaunch timeline.</h2>
              <p className="text-xl text-gray-600">Onboarding happens before the campaign clock starts. Lead generation is live from campaign day one.</p>
            </div>

            {/* Phase legend */}
            <div className="flex flex-wrap justify-center gap-6 mb-14 text-sm font-mono">
              <span className="flex items-center gap-2 text-gray-400"><span className="w-3 h-3 rounded-full bg-gray-300 inline-block"></span>Onboarding (pre-campaign)</span>
              <span className="flex items-center gap-2 text-gray-700"><span className="w-3 h-3 rounded-full bg-[#00F5A0] inline-block"></span>Campaign — leads live from day 1</span>
              <span className="flex items-center gap-2 text-gray-500"><span className="w-3 h-3 rounded-full bg-gray-500 inline-block"></span>Post-open</span>
            </div>

            {/* Progress rail */}
            <div className="relative max-w-5xl mx-auto mb-16">
              {/* Track */}
              <div className="hidden md:block absolute top-[2.25rem] left-0 right-0 h-0.5 bg-gray-100"></div>
              {/* Animated fill — starts after the onboarding node (≈20% in) and fills the rest */}
              <motion.div
                className="hidden md:block absolute top-[2.25rem] h-0.5 bg-[#00F5A0] origin-left"
                style={{ left: "20%", right: "0" }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
              />

              <div className="grid md:grid-cols-5 gap-6 relative z-10">
                {/* ONBOARDING — dimmed, pre-campaign */}
                <div className="md:col-span-1 bg-gray-50 p-5 rounded-2xl border border-gray-200 relative opacity-70">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 font-bold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 border-4 border-white text-sm">0</div>
                  <div className="font-mono text-xs font-bold text-gray-400 mb-1 uppercase tracking-widest text-center mt-3">Weeks 1–3</div>
                  <div className="font-mono text-[10px] font-bold text-gray-300 mb-2 uppercase tracking-widest text-center">Pre-campaign</div>
                  <h3 className="font-bold text-base mb-2 text-center text-gray-500">Onboarding</h3>
                  <ul className="text-gray-400 text-xs space-y-1 text-center leading-relaxed">
                    <li>Offer architecture</li>
                    <li>CRM & automation setup</li>
                    <li>Phone provisioning</li>
                    <li>Market research</li>
                    <li>Creative intake</li>
                    <li>Founding-member tiers engineered</li>
                  </ul>
                </div>

                {/* CAMPAIGN PHASE 1 */}
                <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm relative transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                  <div className="w-8 h-8 rounded-full bg-[#00F5A0] text-black font-bold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 border-4 border-white text-sm">1</div>
                  <div className="font-mono text-xs font-bold text-[#00F5A0] mb-1 uppercase tracking-widest text-center mt-3">Campaign Weeks 1–12</div>
                  <div className="font-mono text-[10px] font-bold text-gray-300 mb-2 uppercase tracking-widest text-center">Ads live on day 1</div>
                  <h3 className="font-bold text-xl mb-2 text-center">Demand Generation</h3>
                  <p className="text-gray-600 text-sm text-center">Meta ads launch immediately. Leads flow in from day one. Revryze runs phone follow-up and pre-sales at full speed throughout construction.</p>
                </div>

                {/* CAMPAIGN PHASE 2 */}
                <div className="md:col-span-1 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm relative transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                  <div className="w-8 h-8 rounded-full bg-[#00F5A0] text-black font-bold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 border-4 border-white text-sm">2</div>
                  <div className="font-mono text-xs font-bold text-[#00F5A0] mb-1 uppercase tracking-widest text-center mt-3">Campaign Weeks 13–16</div>
                  <div className="font-mono text-[10px] font-bold text-gray-300 mb-2 uppercase tracking-widest text-center">Final push</div>
                  <h3 className="font-bold text-base mb-2 text-center">Founding-Member Push</h3>
                  <p className="text-gray-600 text-xs text-center">Scarcity-driven final-tier pricing as opening day approaches.</p>
                </div>

                {/* POST-OPEN */}
                <div className="md:col-span-1 bg-gray-50 p-5 rounded-2xl border border-gray-200 shadow-sm relative transition-all duration-200 hover:-translate-y-1 hover:border-gray-400/40 hover:shadow-lg">
                  <div className="w-8 h-8 rounded-full bg-gray-500 text-white font-bold flex items-center justify-center absolute -top-4 left-1/2 -translate-x-1/2 border-4 border-white text-sm">3</div>
                  <div className="font-mono text-xs font-bold text-gray-400 mb-1 uppercase tracking-widest text-center mt-3">Days 0–30</div>
                  <div className="font-mono text-[10px] font-bold text-gray-300 mb-2 uppercase tracking-widest text-center">Post-open</div>
                  <h3 className="font-bold text-base mb-2 text-center text-gray-600">Conversion & Handoff</h3>
                  <p className="text-gray-400 text-xs text-center">Members handed off with full CRM history. Retention and show-rate support through day 30.</p>
                </div>
              </div>
            </div>

            {/* Callout */}
            <div className="max-w-2xl mx-auto text-center bg-gray-50 rounded-2xl border border-gray-200 p-6">
              <p className="font-mono text-sm text-gray-500 uppercase tracking-widest mb-2">Key distinction</p>
              <p className="text-gray-800 font-semibold">Setup work happens <em>before</em> the campaign clock starts — not during it. When week 1 begins, ads are already live and leads are already coming in.</p>
            </div>
          </div>
        </Section>

        {/* 5. Guarantee (Light) */}
        <Section className="py-24 bg-gray-50 text-center">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2 className="text-4xl font-extrabold mb-6">What "Guaranteed" Means</h2>
            <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-xl text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-2xl">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                When we run your full deployment, we agree on a founding member target based on your breakeven numbers and market viability. If we don't hit that number by opening day, we keep working for free until we do.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed font-bold">
                Flat fee. No retainers. No percentage of revenue.
              </p>
            </div>
          </div>
        </Section>

        {/* CTA */}
        <Section className="py-32 bg-white text-center">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">Want these numbers?</h2>
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-col sm:flex-row justify-center gap-4 w-full">
                <Link href="/apply">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 rounded-full bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-bold text-lg active:scale-[0.98] transition-transform">
                    Apply to Work With Us
                  </Button>
                </Link>
                <Link href="/simulator">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg border-2 border-gray-200 active:scale-[0.98] transition-transform">
                    Stress-test in the Simulator
                  </Button>
                </Link>
              </div>
              <Link href="/funnel" className="font-bold text-[#00F5A0] hover:text-[#00F5A0]/80 transition-colors text-sm inline-flex items-center gap-2 mt-4">
                See exactly how we do it → Inside the Funnel
              </Link>
            </div>
          </div>
        </Section>

      </Layout>
    </motion.div>
  );
}