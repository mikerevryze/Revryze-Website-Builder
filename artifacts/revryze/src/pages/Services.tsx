import React, { useState } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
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

const services = [
  {
    id: "os",
    title: "Prelaunch OS",
    tagline: "The system, in your hands.",
    involvement: "1/3",
    fillWidth: "33.33%",
    description: "For operators with a dedicated sales team who need the machine. We install the complete prelaunch operating system into your CRM.",
    features: [
      "Complete prelaunch OS installed in your CRM",
      "Pre-built pipelines & automations",
      "Proven copy & offer architecture",
      "AI-assisted SMS reply suggestions"
    ],
    cta: "Apply to see if you qualify"
  },
  {
    id: "conversion",
    title: "Conversion Engineering",
    tagline: "We make your team close like ours.",
    involvement: "2/3",
    fillWidth: "66.66%",
    description: "Everything in the Prelaunch OS, plus we actively manage your team's performance. We engineer the close.",
    features: [
      "Everything in Prelaunch OS",
      "Weekly sales conversation reviews",
      "Live working sessions on objection handling",
      "Offer delivery optimization"
    ],
    cta: "Apply to see if you qualify"
  },
  {
    id: "full",
    title: "Revryze Full Deploy",
    tagline: "We run the entire prelaunch.",
    involvement: "3/3",
    fillWidth: "100%",
    description: "The flagship done-for-you service. We own the ads, the follow-up, the phone pre-sales through opening +30 days. The member-count guarantee lives at this tier.",
    popular: true,
    features: [
      "Everything in Conversion Engineering",
      "Revryze owns the ad spend & strategy",
      "Revryze team handles all phone/text pre-sales",
      "Guaranteed member count at opening"
    ],
    cta: "Apply to see if you qualify"
  }
];

export default function Services() {
  useSEO("Services | Revryze", "Prelaunch OS, Conversion Engineering, and Revryze Full Deploy for franchise brands.");
  const [activeTier, setActiveTier] = useState<string | null>("full");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Layout theme="light">
        <Section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">Engineering the Launch.</h1>
              <p className="text-xl text-gray-600">Three ways to work with us, depending on your internal team capabilities. We guarantee membership counts at opening for our fully deployed partners.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {services.map((tier) => (
                <div 
                  key={tier.id}
                  onClick={() => setActiveTier(tier.id)}
                  className={`relative rounded-3xl cursor-pointer transition-all duration-300 overflow-hidden border-2 flex flex-col ${
                    activeTier === tier.id 
                      ? tier.popular ? "bg-[#0a0a0a] text-white border-[#00F5A0] shadow-[0_0_30px_rgba(0,245,160,0.2)] hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(0,245,160,0.3)]" : "bg-[#0a0a0a] text-white border-[#262626] hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg" 
                      : "bg-white border-gray-200 hover:border-gray-400 hover:-translate-y-1 hover:shadow-lg"
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute top-0 inset-x-0 bg-[#00F5A0] text-black text-xs font-bold uppercase tracking-widest text-center py-1.5">
                      Most Popular
                    </div>
                  )}
                  
                  <div className={`p-8 flex-1 flex flex-col ${tier.popular ? "pt-12" : ""}`}>
                    <div className={`text-xs font-bold tracking-widest uppercase mb-2 ${activeTier === tier.id ? "text-[#9ca3af]" : "text-gray-500"}`}>
                      Revryze Involvement: {tier.involvement}
                    </div>
                    
                    {/* Animated Fill Meter */}
                    <div className="h-1.5 w-full bg-gray-200 dark:bg-[#262626] rounded-full overflow-hidden mb-6">
                      <div 
                        className="h-full bg-[#00F5A0] transition-all duration-400 ease-out"
                        style={{ width: activeTier === tier.id ? tier.fillWidth : "0%" }}
                      />
                    </div>

                    <h3 className="text-3xl font-bold mb-2">{tier.title}</h3>
                    <p className={`text-lg font-medium mb-6 ${activeTier === tier.id ? "text-[#00F5A0]" : "text-gray-900"}`}>
                      "{tier.tagline}"
                    </p>
                    
                    <AnimatePresence initial={false}>
                      {activeTier === tier.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex-1 flex flex-col overflow-hidden"
                        >
                          <p className="text-gray-300 mb-8">{tier.description}</p>
                          <ul className="space-y-4 mb-8 flex-1">
                            {tier.features.map((feature, i) => (
                              <li key={i} className="flex items-start gap-3 text-sm">
                                <svg className="w-5 h-5 text-[#00F5A0] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                          <Link href="/apply" className="mt-auto">
                            <Button className={`w-full h-12 rounded-xl font-bold active:scale-[0.98] transition-transform ${tier.popular ? "bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90" : "bg-white text-black hover:bg-gray-100"}`}>
                              {tier.cta}
                            </Button>
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section className="dark bg-[#0a0a0a] py-24 border-y border-[#262626] text-white text-center">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="text-3xl font-bold mb-8">Which tier fits your team?</h2>
            <div className="space-y-6 text-left bg-[#171717] rounded-3xl p-8 border border-[#262626] transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
              <div className="space-y-2 pb-6 border-b border-[#262626]">
                <p className="font-bold text-[#00F5A0]">1. Do you have a dedicated sales team?</p>
                <p className="text-gray-400 text-sm">If no, you need Full Deploy. Without dedicated sellers, a prelaunch fails.</p>
              </div>
              <div className="space-y-2 pb-6 border-b border-[#262626]">
                <p className="font-bold text-[#00F5A0]">2. How many openings in the next 12 months?</p>
                <p className="text-gray-400 text-sm">If multiple, you need the OS or Conversion Engineering to scale internally.</p>
              </div>
              <div className="space-y-2 pb-6 border-b border-[#262626]">
                <p className="font-bold text-[#00F5A0]">3. Have you run a prelaunch before?</p>
                <p className="text-gray-400 text-sm">If no, the learning curve is too expensive. Partner with us.</p>
              </div>
              <div className="pt-4 text-center">
                <Link href="/apply">
                  <Button className="bg-transparent border border-gray-600 text-white hover:bg-gray-800 rounded-full px-8 mt-4 active:scale-[0.98] transition-transform">
                    Find the right fit → Apply
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}