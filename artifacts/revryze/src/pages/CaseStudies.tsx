import React, { useRef } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useCountUp } from "@/hooks/use-count-up";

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

function StatPanel({ label, value, color, targetNum }: { label: string, value: string, color: string, targetNum?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCountUp(targetNum || 0, 1500, inView);

  const displayValue = targetNum ? value.replace(targetNum.toString(), count.toString()) : value;

  return (
    <div ref={ref} className="bg-[#171717] rounded-2xl p-8 border border-[#262626] transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
      <div className="text-[#9ca3af] text-xs font-bold tracking-widest uppercase mb-4">{label}</div>
      <div className="font-mono text-5xl md:text-6xl font-bold tracking-tight" style={{ color }}>{displayValue}</div>
    </div>
  );
}

const caseStudies = [
  {
    brand: "Drybar",
    stats: [
      { label: "Founding Members", value: "110", color: "#00F5A0", num: 110 },
      { label: "Prelaunch Days", value: "45", color: "white", num: 45 },
      { label: "Lead-to-Member", value: "12%+", color: "white", num: 12 }
    ],
    narrative: "Drybar locations historically struggled to build strong recurring revenue books before opening, relying instead on day-to-day foot traffic and one-off bookings. We installed the Revryze pre-sale system, overhauled the founding member offer, and drove massive local awareness. The result was 110 recurring members locked in before the doors even opened, immediately covering a significant portion of fixed costs.",
    quote: "The AI-assisted SMS follow-up was faster than anything our team could do manually.",
    author: "Jackie Paynter, Drybar Franchisee"
  },
  {
    brand: "Beem Light Sauna",
    stats: [
      { label: "Avg Members at Launch", value: "170+", color: "#00F5A0", num: 170 },
      { label: "Pre-Open Revenue", value: "$30K+", color: "white", num: 30 },
      { label: "Units Sold", value: "330+", color: "white", num: 330 }
    ],
    narrative: "Beem Light Sauna needed a repeatable playbook to ensure every new franchisee opened profitably. Revryze acts as the dedicated pre-sale arm for the franchisor, deploying the full Conversion Engineering suite across locations. Average locations now open with over 170 members, completely changing the unit economics and accelerating the timeline for franchisees to sign their next leases.",
    quote: "Revryze fundamentally shifted our opening economics. The guarantee makes it a no-brainer for our franchisees.",
    author: "Executive Team, Beem Light Sauna"
  },
  {
    brand: "Swet Studio",
    stats: [
      { label: "Members in 60 Days", value: "170+", color: "#00F5A0", num: 170 },
      { label: "Cost Per Lead", value: "$10.68", color: "white" },
      { label: "Starting Point", value: "40", color: "#ef4444", num: 40 }
    ],
    narrative: "Swet Studio came to Revryze with a stalled pre-sale. With only 40 founding members signed and opening day fast approaching, they were staring down months of cash burn. We immediately took over ad buying, instituted our offer architecture, and managed the phone follow-up. In just 60 days, we scaled them from 40 to over 170 members, completely reversing the trajectory of the launch.",
    quote: "We were paralyzed. Revryze stepped in and just ran the machine. It saved our launch.",
    author: "Founder, Swet Studio"
  }
];

export default function CaseStudies() {
  useSEO("Case Studies | Revryze", "See how Revryze guarantees membership counts for franchise brands like Drybar and Beem Light Sauna.");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout theme="light">
        <Section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">Results that change the math.</h1>
            <p className="text-xl text-gray-600 mb-12">
              Most launches burn cash for 6-12 months. Our partners open at break-even or better. 
              Here is what the Revryze pre-sale machine looks like in reality.
            </p>
          </div>
        </Section>

        {caseStudies.map((study, index) => (
          <React.Fragment key={index}>
            <Section className="bg-white pb-12">
              <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-8">{study.brand}</h2>
              </div>
            </Section>
            
            {/* Dark Results Panel */}
            <Section className="dark bg-[#0a0a0a] py-16 border-y border-[#262626]">
              <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {study.stats.map((stat, sIndex) => (
                    <StatPanel 
                      key={sIndex} 
                      label={stat.label} 
                      value={stat.value} 
                      color={stat.color} 
                      targetNum={stat.num}
                    />
                  ))}
                </div>
              </div>
            </Section>

            {/* Light Narrative */}
            <Section className="bg-white py-16 mb-16">
              <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl">
                  <div>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">{study.narrative}</p>
                  </div>
                  <div className="bg-gray-50 rounded-3xl p-10 border border-gray-100 relative transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                    <div className="text-6xl text-gray-200 absolute top-4 left-6">"</div>
                    <blockquote className="text-2xl font-bold text-gray-900 leading-tight relative z-10 mb-6">
                      {study.quote}
                    </blockquote>
                    <div className="font-semibold text-gray-600">— {study.author}</div>
                  </div>
                </div>
                <div className="mt-12 text-center">
                  <Link href="/apply">
                    <Button variant="outline" className="rounded-full px-8 font-semibold active:scale-[0.98] transition-transform">Get results like these → Apply</Button>
                  </Link>
                </div>
              </div>
            </Section>
          </React.Fragment>
        ))}

        <Section className="py-32 bg-gray-50 text-center border-t border-gray-200">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">Stop paying to stay open.</h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">We guarantee membership counts at opening. Want these numbers for your next location?</p>
            <Link href="/apply">
              <Button size="lg" className="h-16 px-10 rounded-full bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-bold text-xl shadow-xl active:scale-[0.98] transition-transform">
                Apply to Work With Us
              </Button>
            </Link>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}