import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { BookCallLink } from "@/components/BookCallLink";
import { CTA_MICROCOPY_DEFAULT } from "@/content/site";
import { useSEO } from "@/hooks/use-seo";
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

const CheckList = ({ items }: { items: string[] }) => (
  <ul className="space-y-4">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3 leading-relaxed" style={{ color: "var(--bone)" }}>
        <span className="mt-1 font-bold" style={{ color: "var(--mint)" }}>✓</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

function ClosingBlock() {
  return (
    <Section className="py-24 text-center">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <p className="text-xl md:text-2xl leading-relaxed mb-10" style={{ color: "var(--bone)" }}>
          We don't take every location. We put a member count in writing, so we only sign locations we believe will hit it. The first call is a discovery call — we look at the market, the build timeline, the price point, and the operator, and decide together whether this is worth doing.
        </p>
        <Link href="/apply">
          <Button size="lg" className="h-14 px-8 rounded-full font-bold text-lg" style={{ backgroundColor: "var(--mint)", color: "#000" }}>
            Book a discovery call →
          </Button>
        </Link>
        <p className="mt-5 leading-relaxed" style={{ color: "var(--slate)" }}>
          {CTA_MICROCOPY_DEFAULT}
        </p>
      </div>
    </Section>
  );
}

export default function Services() {
  useSEO("Services | Revryze", "Pre-launch founding membership sales and monthly lead handling for open studios.");

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      <Layout>
        <Section className="pt-28 pb-20 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-5xl text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>
              We sell memberships.
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto mb-10" style={{ color: "var(--slate)" }}>
              That is the whole company. US-based closers on the phone, working your offer, filling your room. Flat fee, no percentage of what we sell.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <BookCallLink placement="services_hero">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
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
          </div>
        </Section>

        <Section className="py-24 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="container mx-auto px-4 md:px-6 max-w-6xl grid lg:grid-cols-2 gap-8 items-stretch">
            <article id="pre-launch" className="rounded-3xl border p-8 md:p-10 flex flex-col scroll-mt-28" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
              <p className="text-sm font-bold tracking-widest uppercase mb-3" style={{ color: "var(--mint)" }}>Pre-launch</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>Open full. Or open into cash burn.</h2>
              <p className="text-xl leading-relaxed mb-8" style={{ color: "var(--slate)" }}>
                Done-for-you founding membership sales, with the member count guaranteed in writing.
              </p>
              <CheckList items={[
                "Founding offer architecture and pricing tiers",
                "Media strategy, targeting, and spend",
                "CRM build, pipelines, and automations",
                "Community-driven lead generation",
                "All phone and text presales, closed by US-based reps",
                "Memberships loaded into your studio software",
                "Weekly reporting against the target number",
                "Coverage through opening plus thirty days",
              ]} />
              <p className="mt-auto pt-10 font-semibold leading-relaxed" style={{ color: "var(--mint)" }}>
                Terms: 12–16 week engagement. Flat fee. Member count at opening guaranteed in the agreement.
              </p>
            </article>

            <article id="always-on" className="rounded-3xl border p-8 md:p-10 flex flex-col scroll-mt-28" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--mint)" }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}>Always On</h2>
              <p className="text-xl leading-relaxed mb-8" style={{ color: "var(--slate)" }}>
                Monthly lead handling for locations already open. Two levels — the difference is whether we touch the ads.
              </p>
              <div className="space-y-9">
                <div>
                  <h3 className="text-xl font-bold mb-5" style={{ color: "var(--mint)" }}>Booking — you bring the leads, we fill the classes.</h3>
                  <CheckList items={[
                    "Text and call on every new lead in under 3 minutes",
                    "Nurture sequence written to your brand",
                    "Multi-week follow-up on anyone unbooked",
                    "Reactivation of aged and cold leads",
                    "Bookings written into your studio software",
                    "Monthly reporting on every metric",
                  ]} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-5" style={{ color: "var(--mint)" }}>Full Funnel — we run the media and the bookings.</h3>
                  <CheckList items={[
                    "Everything in Booking",
                    "Media strategy, targeting, and spend",
                    "Offer and promotion calendar",
                    "Creative direction and testing plan",
                    "One team accountable for cost per booked class",
                    "Monthly performance review",
                  ]} />
                </div>
              </div>
              <p className="mt-auto pt-10 font-semibold leading-relaxed" style={{ color: "var(--mint)" }}>
                Terms: flat monthly fee. No per-lead cost, no revenue share.
              </p>
            </article>
          </div>
        </Section>
        <ClosingBlock />
      </Layout>
    </motion.div>
  );
}