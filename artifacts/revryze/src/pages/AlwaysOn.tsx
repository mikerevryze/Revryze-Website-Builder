import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { RollingNumber } from "@/components/RollingNumber";
import {
  BAND,
  CTAPair,
  CheckList,
  H2,
  PageFade,
  PageHero,
  PillList,
  Section,
  StatCard,
  WRAP,
  display,
  mint,
  slate,
} from "@/components/site";
import { SWET_MEMBERS } from "@/config/site";
import { useSEO } from "@/hooks/use-seo";

// NOTE: This page describes the Always On product, delivered by a dedicated
// booking team. Do NOT add any "US-based" claim on this page.

const statRow = [
  { value: "< 3 min", label: "Speed to lead" },
  { value: "7 days", label: "Coverage, including nights and weekends" },
  { value: "Weeks", label: "Of follow-up" },
  { value: "Flat monthly", label: "No per-lead cost, no revenue share" },
];

const tiers = [
  {
    title: "Booking",
    involvement: "1 / 2",
    tagline: "You bring the leads. We fill the classes.",
    features: [
      "Calls, texts, and emails to new leads, starting in under 3 minutes",
      "Nurture sequence written to your brand",
      "Multi-week follow-up on anyone unbooked",
      "Reactivation of aged and cold leads",
      "Bookings written into your studio software",
      "Monthly reporting",
    ],
    featured: false,
  },
  {
    title: "Full Funnel",
    involvement: "2 / 2",
    tagline: "We run the media and the bookings.",
    features: [
      "Everything in Booking",
      "Media strategy, targeting, and spend",
      "Offer and promotion calendar",
      "Creative direction and testing plan",
      "One team accountable for cost per booked class",
      "Monthly performance review",
    ],
    featured: true,
  },
];

const results = [
  {
    stat: `${SWET_MEMBERS} in 60 days`,
    details: ["$28K+ sold", "20%+ close"],
    body: "Swet Recovery. Open studio under new ownership, stuck at 40 at takeover.",
  },
  {
    stat: "$78K upfront cash",
    details: ["21 paid-in-full memberships", "$3,950 price anchor"],
    body: "Beauty brand. Two-week push, existing database only, no paid ads.",
  },
  {
    stat: "2,233 leads worked",
    details: ["17.5% blended close", "3-day median close"],
    body: "Speed and consistency across a full engagement.",
  },
];

const integrations = ["Mindbody", "ClubReady", "Glofox", "Hapana", "Zenoti"];

export default function AlwaysOn() {
  useSEO(
    "Always On | Revryze",
    "A monthly program for open locations. Every lead reached in under 3 minutes, followed up for weeks, and booked into a first class. Flat monthly fee.",
  );

  return (
    <PageFade>
      <div className="accent-lilac">
        <Layout>
          <PageHero title={<>Every lead worked. Every month.</>}>
            <p className="mb-8">
              Always On is a monthly program for open locations. We take every lead you generate, reach them in under 3
              minutes, follow up for weeks, and book them into a first class. Your team sells the membership in the
              room.
            </p>
            <CTAPair placement="always_on_hero" microcopy={false} />
          </PageHero>

          <Section className="pb-20 md:pb-28">
            <div className={`${WRAP} grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4`}>
              {statRow.map((item) => (
                <StatCard key={item.label} value={item.value} label={item.label} highlight={item.value === "< 3 min"} />
              ))}
            </div>
          </Section>

          <Section className={BAND}>
            <div className={`${WRAP} grid lg:grid-cols-2 gap-8 lg:gap-16`}>
              <h2 className={H2}>Nobody in the building is assigned to sales.</h2>
              <div className="space-y-6 text-lg leading-relaxed" style={slate}>
                <p>Attrition never takes a month off. Members quit every month whether you replace them or not.</p>
                <p>
                  The lead that comes in at 7:40pm on a Tuesday sits in the CRM until someone remembers to check. Your
                  front desk is teaching, checking people in, or closed.
                </p>
                <p>
                  The odds of reaching a lead collapse within the first minutes. After that, you are chasing someone who
                  already booked with the studio that answered.
                </p>
                <p className="text-2xl leading-snug text-[#F4F6F4]" style={display}>
                  Always On puts a dedicated booking team on every lead, every day.
                </p>
              </div>
            </div>
          </Section>

          <Section className={BAND}>
            <div className={WRAP}>
              <h2 className={`${H2} mb-12 md:mb-16`}>Two ways to run it</h2>
              <div className="grid md:grid-cols-2 gap-3 md:gap-4">
                {tiers.map((tier) => (
                  <div
                    key={tier.title}
                    className={`rounded-2xl p-6 md:p-10 bg-[#101513] border ${tier.featured ? "border-[#C6B2FF]" : "border-[#1c2821]"}`}
                  >
                    <p className="text-sm mb-6" style={slate}>
                      Revryze involvement: {tier.involvement}
                    </p>
                    <h3 className="text-3xl mb-3">{tier.title}</h3>
                    <p className="text-lg mb-8" style={mint}>
                      "{tier.tagline}"
                    </p>
                    <CheckList items={tier.features} />
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section className={BAND}>
            <div className={WRAP}>
              <h2 className={`${H2} max-w-3xl mb-12 md:mb-16`}>What it looks like when every lead gets worked</h2>
              <div className="grid md:grid-cols-3 gap-3 md:gap-4">
                {results.map((item) => (
                  <div key={item.stat} className="rounded-2xl p-6 md:p-8 bg-[#101513]">
                    <p className="text-3xl leading-tight tracking-tight mb-6" style={{ ...display, ...mint }}>
                      <RollingNumber value={item.stat} />
                    </p>
                    <ul className="mb-6 space-y-1">
                      {item.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <p className="leading-relaxed" style={slate}>
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section className={BAND}>
            <div className={WRAP}>
              <p className="text-2xl md:text-3xl leading-snug tracking-tight max-w-4xl mb-10" style={display}>
                Outreach runs in our CRM. The outcome gets written into yours, so your front desk sees it like a
                walk-in. No parallel spreadsheet, no double entry.
              </p>
              <PillList items={integrations} />
            </div>
          </Section>

          <Section className={`${BAND} text-center`}>
            <div className={WRAP}>
              <h2 className="text-5xl md:text-7xl leading-[1.05] text-balance mb-10">
                Every lead worked. Every month.
              </h2>
              <CTAPair placement="always_on_final" centered microcopy={false} />
              <p className="mt-14 max-w-2xl mx-auto leading-relaxed" style={slate}>
                Opening a new location? Ask about{" "}
                <Link href="/services" className="underline underline-offset-4" style={{ color: "var(--mint)" }}>
                  Revryze Pre-launch
                </Link>
                , our done-for-you founding membership program with a guaranteed member count at opening.
              </p>
            </div>
          </Section>
        </Layout>
      </div>
    </PageFade>
  );
}
