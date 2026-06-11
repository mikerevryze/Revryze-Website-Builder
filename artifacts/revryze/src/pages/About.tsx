import React from "react";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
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

export default function About() {
  useSEO("About | Revryze", "Meet Mike Prince, Founder of Revryze. We build pre-sale machines for franchise brands.");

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
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">Built by operators,<br/>for operators.</h1>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  <p>
                    As SVP of Operations & Finance, I scaled two national health and wellness brands from a single location to over 50+ units, successfully exiting three times.
                  </p>
                  <p>
                    Along the way, I saw the same problem over and over: operators signing expensive leases, surviving the brutal construction process, and then opening their doors to an empty room.
                  </p>
                  <p>
                    They accepted massive first-year burn as a cost of doing business. It drove me crazy.
                  </p>
                  <p>
                    I built Revryze to fix the launch problem. We engineer the offers, run the ads, and actually close the leads over the phone during the 12-16 week construction window. 
                  </p>
                  <p className="font-bold text-gray-900 text-xl pt-4">
                    "We only win when you open full."
                  </p>
                </div>
                <div className="mt-12 space-y-4">
                  <p className="font-semibold text-gray-900">Mike Prince</p>
                  <p className="text-gray-500">Founder, Revryze</p>
                  <p className="text-gray-500">Charlotte, NC</p>
                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <a href="mailto:sales@revryze.com" className="text-gray-900 font-medium hover:text-[#00F5A0] transition-colors">sales@revryze.com</a>
                    <span className="hidden sm:inline text-gray-300">|</span>
                    <a href="tel:9803693243" className="text-gray-900 font-medium hover:text-[#00F5A0] transition-colors">(980) 369-3243</a>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                {/* Photo Placeholder */}
                <div className="aspect-[3/4] w-full max-w-md mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-300 border border-gray-200 shadow-2xl relative group">
                  {/* PHOTO: Mike Prince headshot */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-gray-400 font-mono text-sm tracking-widest uppercase">Mike Prince</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Operator Credibility Stat Row */}
        <Section className="dark bg-[#0a0a0a] py-24 border-y border-[#262626]">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-[#171717] rounded-2xl p-8 border border-[#262626] text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <div className="text-[#9ca3af] text-xs font-bold tracking-widest uppercase mb-4">Locations Scaled</div>
                <div className="font-mono text-6xl font-bold text-white tracking-tight text-[#00F5A0]">50+</div>
              </div>
              
              <div className="bg-[#171717] rounded-2xl p-8 border border-[#262626] text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <div className="text-[#9ca3af] text-xs font-bold tracking-widest uppercase mb-4">Successful Exits</div>
                <div className="font-mono text-6xl font-bold text-white tracking-tight">3</div>
              </div>
              
              <div className="bg-[#171717] rounded-2xl p-8 border border-[#262626] text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#00F5A0]/40 hover:shadow-lg">
                <div className="text-[#9ca3af] text-xs font-bold tracking-widest uppercase mb-4">Franchise Ops Experience</div>
                <div className="font-mono text-6xl font-bold text-white tracking-tight">12 yrs</div>
              </div>
            </div>
          </div>
        </Section>
        
        <Section className="py-24 bg-white text-center">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-4xl font-bold mb-8">Stop paying to stay open.</h2>
            <Link href="/apply">
              <Button size="lg" className="h-14 px-8 rounded-full bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-bold text-lg active:scale-[0.98] transition-transform">
                Apply to Work With Us
              </Button>
            </Link>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}