import { Layout } from "@/components/layout/Layout";
import {
  BAND,
  CTAPair,
  CheckList,
  DiscoveryClose,
  H2,
  PageFade,
  PageHero,
  Section,
  SplitHeading,
  WRAP,
  mint,
  slate,
} from "@/components/site";
import { useSEO } from "@/hooks/use-seo";

const preLaunch = [
  "Founding offer architecture and pricing tiers",
  "Facebook and Instagram ads: strategy, targeting, and spend",
  "CRM build, pipelines, and automations",
  "Community-driven lead generation",
  "Calls, texts, and emails to every lead, closed by US-based reps",
  "Memberships loaded into your studio software",
  "Weekly reporting against the target number",
  "Coverage through opening plus thirty days",
];

const alwaysOn = [
  {
    title: "Booking — you bring the leads, we fill the classes.",
    items: [
      "Calls, texts, and emails to every new lead, starting in under 3 minutes",
      "Nurture sequence written to your brand",
      "Multi-week follow-up on anyone unbooked",
      "Reactivation of aged and cold leads",
      "Bookings written into your studio software",
      "Monthly reporting on every metric",
    ],
  },
  {
    title: "Full Funnel — we run the ads and the bookings.",
    items: [
      "Everything in Booking",
      "Facebook and Instagram ads: strategy, targeting, and spend",
      "Offer and promotion calendar",
      "Creative direction and testing plan",
      "One team accountable for cost per booked class",
      "Monthly performance review",
    ],
  },
];

export default function Services() {
  useSEO("Services | Revryze", "Pre-launch founding membership sales and monthly lead handling for open studios.");

  return (
    <PageFade>
      <Layout>
        <PageHero title={<>We sell memberships.</>}>
          <p className="mb-8">
            We run the Facebook and Instagram ads that bring in your leads, and US-based closers call, text, and email
            every one. Flat fee, no percentage of what we sell.
          </p>
          <CTAPair placement="services_hero" />
        </PageHero>

        <Section className={BAND}>
          <article id="pre-launch" className={`${WRAP} scroll-mt-28 grid lg:grid-cols-2 gap-10 lg:gap-16`}>
            <div>
              <p className="mb-5" style={mint}>
                Pre-launch
              </p>
              <h2 className={`${H2} mb-6`}>Open full. Or open into cash burn.</h2>
              <p className="text-lg leading-relaxed mb-10 max-w-lg" style={slate}>
                Done-for-you founding membership sales, with the member count guaranteed in writing.
              </p>
              <p className="border-t-2 border-[#2BF0A6] pt-5 leading-relaxed max-w-lg">
                Terms: 12–16 week engagement. Flat fee. Member count at opening guaranteed in the agreement.
              </p>
            </div>
            <div className="rounded-2xl p-6 md:p-10 bg-[#101513]">
              <CheckList items={preLaunch} />
            </div>
          </article>
        </Section>

        <Section className={BAND}>
          <article id="always-on" className={`${WRAP} scroll-mt-28 accent-lilac`}>
            <SplitHeading title={<span style={mint}>Always On</span>}>
              Monthly lead handling for locations already open. Two levels — the difference is whether we touch the ads.
            </SplitHeading>
            <div className="grid md:grid-cols-2 gap-3 md:gap-4 mb-10">
              {alwaysOn.map((level) => (
                <div key={level.title} className="rounded-2xl p-6 md:p-10 bg-[#101513]">
                  <h3 className="text-2xl leading-snug mb-8">{level.title}</h3>
                  <CheckList items={level.items} />
                </div>
              ))}
            </div>
            <p className="border-t-2 border-[#C6B2FF] pt-5 leading-relaxed">
              Terms: flat monthly fee. No per-lead cost, no revenue share.
            </p>
          </article>
        </Section>

        <DiscoveryClose />
      </Layout>
    </PageFade>
  );
}
