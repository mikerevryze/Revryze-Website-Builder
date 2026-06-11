import React, { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useCountUp } from "@/hooks/use-count-up";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const logos = ["The Tox", "HOTWORX", "Strong Pilates", "Health Hax", "Delta Crown", "Drybar", "Beem Light Sauna", "Swet Studio", "Voda", "Phenomenal"];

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

export default function Home() {
  useSEO(
    "Revryze | Pre-Sale Agency for Franchise Brands",
    "Open with paying members, guaranteed. We sell founding memberships during your 12–16 week construction window."
  );

  const [paused, setPaused] = useState(false);
  const [activeStat, setActiveStat] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStat((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });
  
  const stat1 = useCountUp(150, 1500, statsInView);
  const stat2 = useCountUp(30, 1500, statsInView);
  const stat3 = useCountUp(12, 1500, statsInView);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout theme="light">
        {/* 1. HERO (Light) */}
        <section className="relative pt-24 pb-32 overflow-hidden bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="max-w-2xl">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-6"
                >
                  Open With Paying Members, Guaranteed.
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xl text-gray-600 mb-10 leading-relaxed"
                >
                  We sell founding memberships during your 12–16 week construction window — so your location opens at break-even, not burning cash.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Link href="/apply">
                    <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-bold active:scale-[0.98] transition-transform">
                      Apply to Work With Us
                    </Button>
                  </Link>
                  <Link href="/simulator">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full font-bold border-2 border-gray-200 hover:border-gray-900 hover:bg-transparent active:scale-[0.98] transition-transform">
                      Play the Simulator
                    </Button>
                  </Link>
                </motion.div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="relative lg:ml-auto w-full max-w-md"
              >
                <motion.div 
                  className="absolute inset-0 bg-[#00F5A0]/8 rounded-full blur-[80px]"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                ></motion.div>
                
                <motion.div 
                  ref={statsRef}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  className="dark bg-[#0a0a0a] rounded-3xl p-8 border border-[#262626] shadow-2xl relative z-10 flex flex-col gap-6"
                >
                  <div className={`bg-[#171717] rounded-2xl p-6 border transition-colors ${activeStat === 0 ? 'border-[#00F5A0]' : 'border-[#262626] hover:border-[#404040]'}`}>
                    <div className="text-[#9ca3af] text-xs font-bold tracking-widest uppercase mb-2">Avg. Members at Opening</div>
                    <div className="font-mono text-5xl font-bold text-white tracking-tight text-[#00F5A0]">{stat1}+</div>
                  </div>
                  
                  <div className={`bg-[#171717] rounded-2xl p-6 border transition-colors ${activeStat === 1 ? 'border-[#00F5A0]' : 'border-[#262626] hover:border-[#404040]'}`}>
                    <div className="text-[#9ca3af] text-xs font-bold tracking-widest uppercase mb-2">Pre-Open Revenue</div>
                    <div className="font-mono text-5xl font-bold text-white tracking-tight">${stat2}K+</div>
                  </div>
                  
                  <div className={`bg-[#171717] rounded-2xl p-6 border transition-colors ${activeStat === 2 ? 'border-[#00F5A0]' : 'border-[#262626] hover:border-[#404040]'}`}>
                    <div className="text-[#9ca3af] text-xs font-bold tracking-widest uppercase mb-2">Lead-to-Member Conversion</div>
                    <div className="font-mono text-5xl font-bold text-white tracking-tight">{stat3}%+</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. LOGO CAROUSEL (Light) */}
        <Section className="py-12 bg-gray-50 border-y border-gray-100 overflow-hidden">
          <div className="container mx-auto px-4 text-center mb-8">
            <p className="text-sm font-bold text-gray-400 tracking-widest uppercase">Trusted by leading franchise brands</p>
          </div>
          <div 
            className="overflow-hidden relative group"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div 
              className="flex"
              style={{ 
                width: 'max-content',
                animation: `marquee 30s linear infinite`,
                animationPlayState: paused ? 'paused' : 'running'
              }}
            >
              {logos.concat(logos).map((logo, index) => (
                <div key={index} className="flex-shrink-0 px-12 flex items-center justify-center">
                  <span className="text-xl md:text-2xl font-bold text-gray-400 whitespace-nowrap hover:text-gray-600 transition-colors">
                    {/* LOGO: [Brand] — replace with <img> when owner uploads artifacts/revryze/public/logos/[brand].png */}
                    {logo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 3. THE PROBLEM (Dark) */}
        <Section className="dark bg-[#0a0a0a] text-white py-32 border-b border-[#262626]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Most locations open empty.</h2>
              <p className="text-xl text-[#9ca3af] max-w-2xl mx-auto">The industry accepts massive losses in year one as normal. It shouldn't be.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
              <div className="bg-[#171717] rounded-2xl p-8 border border-[#262626] transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <div className="font-mono text-4xl font-bold text-[#ef4444] mb-4">6–12</div>
                <div className="text-lg font-medium">months of burn before break-even</div>
              </div>
              <div className="bg-[#171717] rounded-2xl p-8 border border-[#262626] transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <div className="font-mono text-4xl font-bold text-[#ef4444] mb-4">$40K–$80K</div>
                <div className="text-lg font-medium">lost in the first year of operations</div>
              </div>
              <div className="bg-[#171717] rounded-2xl p-8 border border-[#262626] transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <div className="font-mono text-4xl font-bold text-[#ef4444] mb-4">67%</div>
                <div className="text-lg font-medium">of membership franchises unprofitable at launch</div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold max-w-3xl mx-auto text-white">
                "A weak prelaunch means you pay to stay open."
              </p>
            </div>
          </div>
        </Section>

        {/* 4. HOW IT WORKS TEASER (Light) */}
        <Section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-xl text-gray-600">A ruthless, staged approach to acquiring recurring revenue.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
              <div className="p-8 border border-gray-200 rounded-3xl relative transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg bg-white">
                <div className="text-5xl font-extrabold text-gray-100 absolute top-4 right-6">1</div>
                <h3 className="text-xl font-bold mb-3 relative z-10">Pre-sell during construction</h3>
                <p className="text-gray-600 relative z-10">We run the ads and make the calls while you manage the build-out.</p>
              </div>
              <div className="p-8 border border-gray-200 rounded-3xl relative transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg bg-white">
                <div className="text-5xl font-extrabold text-gray-100 absolute top-4 right-6">2</div>
                <h3 className="text-xl font-bold mb-3 relative z-10">Open at break-even</h3>
                <p className="text-gray-600 relative z-10">Doors open with enough recurring revenue to cover your fixed costs immediately.</p>
              </div>
              <div className="p-8 border border-gray-200 rounded-3xl relative transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg bg-white">
                <div className="text-5xl font-extrabold text-gray-100 absolute top-4 right-6">3</div>
                <h3 className="text-xl font-bold mb-3 relative z-10">Scale the playbook</h3>
                <p className="text-gray-600 relative z-10">Take the proven system and apply it to every new location you open.</p>
              </div>
            </div>
            <div className="text-center flex flex-col gap-2 items-center">
              <Link href="/how-it-works" className="font-bold text-gray-900 hover:text-black transition-colors text-lg inline-flex items-center gap-2">
                See the Revryze prelaunch timeline →
              </Link>
              <Link href="/funnel" className="font-bold text-[#00F5A0] hover:text-[#00F5A0]/80 transition-colors text-sm inline-flex items-center gap-2 mt-2">
                See exactly how we do it → Inside the Funnel
              </Link>
            </div>
          </div>
        </Section>

        {/* 5. SERVICES TEASER (Light) */}
        <Section className="py-24 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <h3 className="text-2xl font-bold mb-2">Prelaunch OS</h3>
                <p className="text-gray-600 mb-6 font-medium">"The system, in your hands."</p>
                <Link href="/services"><Button variant="outline" className="w-full active:scale-[0.98] transition-transform">Learn More</Button></Link>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <h3 className="text-2xl font-bold mb-2">Conversion Engineering</h3>
                <p className="text-gray-600 mb-6 font-medium">"We make your team close like ours."</p>
                <Link href="/services"><Button variant="outline" className="w-full active:scale-[0.98] transition-transform">Learn More</Button></Link>
              </div>
              <div className="bg-white p-8 rounded-2xl border-2 border-[#00F5A0] shadow-sm relative overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                <div className="absolute top-0 right-0 bg-[#00F5A0] text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-bl-lg">Most Popular</div>
                <h3 className="text-2xl font-bold mb-2">Revryze Full Deploy</h3>
                <p className="text-gray-900 mb-6 font-medium">"We run the entire prelaunch."</p>
                <Link href="/services"><Button className="w-full bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-bold active:scale-[0.98] transition-transform">Learn More</Button></Link>
              </div>
            </div>
          </div>
        </Section>

        {/* 6. CASE STUDY STRIP (Light) */}
        <Section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Proven Results</h2>
              <p className="text-xl text-gray-600">We change the math for leading brands.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <h3 className="text-xl font-bold mb-4">Drybar</h3>
                <div className="font-mono text-3xl font-bold text-[#00F5A0] mb-1">110</div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Founding Members in 45 Days</p>
              </div>
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <h3 className="text-xl font-bold mb-4">Beem Light Sauna</h3>
                <div className="font-mono text-3xl font-bold text-[#00F5A0] mb-1">170+</div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Avg Members at Launch</p>
              </div>
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <h3 className="text-xl font-bold mb-4">Swet Studio</h3>
                <div className="font-mono text-3xl font-bold text-[#00F5A0] mb-1">40 → 170+</div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Members in 60 Days</p>
              </div>
            </div>
            <div className="text-center">
              <Link href="/case-studies" className="font-bold text-[#00F5A0] hover:text-black transition-colors text-lg inline-flex items-center gap-2">
                Read the case studies →
              </Link>
            </div>
          </div>
        </Section>

        {/* 7. CALCULATOR HOOK (Dark) */}
        <Section className="dark bg-[#0a0a0a] text-white py-24 border-y border-[#262626]">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">What does opening empty cost YOU?</h2>
            <div className="bg-[#171717] rounded-3xl p-8 md:p-12 border border-[#262626] mb-8 inline-block w-full max-w-2xl transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
               <p className="text-xl text-[#9ca3af] mb-8">Stop guessing. Calculate your exact break-even number and monthly burn rate.</p>
               <Link href="/how-it-works">
                 <Button className="w-full sm:w-auto h-14 px-8 rounded-full bg-white text-black hover:bg-gray-200 font-bold text-lg active:scale-[0.98] transition-transform">
                   Run your full numbers →
                 </Button>
               </Link>
            </div>
          </div>
        </Section>

        {/* 8. FINAL CTA */}
        <Section className="py-32 bg-white text-center">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8">We guarantee membership counts at opening.</h2>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">We own the ads, the follow-up, the phone sales, and the offer architecture. You focus on construction.</p>
            <Link href="/apply">
              <Button size="lg" className="text-xl h-16 px-10 rounded-full bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-bold shadow-xl active:scale-[0.98] transition-transform">
                Apply to Work With Us
              </Button>
            </Link>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}