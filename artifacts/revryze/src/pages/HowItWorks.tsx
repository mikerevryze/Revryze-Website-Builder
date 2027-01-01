import React from "react";
import { Layout } from "@/components/layout/Layout";
import {
  BAND,
  DiscoveryClose,
  H2,
  PageFade,
  PageHero,
  Section,
  SplitHeading,
  WRAP,
  slate,
  blend,
} from "@/components/site";
import { useSEO } from "@/hooks/use-seo";

const timeline = [
  ["Kickoff call — Day 1.", "Target number, offer, timeline, and access to your studio software."],
  [
    "Brand immersion — Week 1.",
    "Voice, pricing, objections, and the local market. Everything our reps need to sound like your studio.",
  ],
  ["Build — Week 1–2.", "Nurture sequences, call scripts, CRM pipelines, and reporting built to your brand."],
  [
    "A2P approval — up to 3 weeks.",
    "A2P 10DLC registration for the texting number. Filed day one, runs in the background.",
  ],
  ["Go live — Week 2–3.", "Leads hit the queue and the phones start."],
];

const mediaOptions = [
  ["We run the media", "strategy, targeting, and spend managed by our team"],
  ["Your vendor runs it", "we work alongside your existing ad partner and feed them what the phones are hearing"],
  ["A preferred partner runs it", "we bring in an ad partner we already work with and manage the relationship"],
];

const Detail = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="border-t border-[#1c2821] py-6 md:py-8 grid md:grid-cols-[1fr_2fr] gap-3 md:gap-10">
    <h3 className="text-xl">{label}</h3>
    <p className="text-lg leading-relaxed" style={slate}>
      {children}
    </p>
  </div>
);

export default function HowItWorks() {
  useSEO(
    "How It Works | Revryze",
    "How Revryze runs founding membership sales before opening and lead handling after opening.",
  );

  return (
    <PageFade>
      <Layout>
        <PageHero title={<>One program for opening soon, one for already open</>}>
          <p>
            Revryze runs the sales function most locations never staff. If you're opening soon, we sell your founding
            memberships. If you're already open, we work every lead that comes in. You can start with either one. Both
            run on the same method, the same US-based closers, and the same flat fee.
          </p>
        </PageHero>

        <Section className={BAND}>
          <article className={WRAP}>
            <h2 className={`${H2} max-w-3xl mb-12`}>Pre-launch — Founding membership sales</h2>
            <Detail label="The problem.">
              The lease gets signed and the meter starts. Rent, build-out, and payroll all run for months before you
              collect a dollar. The only thing that closes that gap is a full roster on day one — and nobody on the
              payroll is built to sell it. The owner is buried in permits and hiring. The staff was brought on to teach
              class. So the presale slides to next week, every week, and the doors open under-membered against full
              rent.
            </Detail>
            <Detail label="What we do.">
              We own the offer, the media, the follow-up, and every phone and text presale from the day we start through
              opening plus thirty days. You handle build-out, hiring, and inspection.
            </Detail>
            <Detail label="The guarantee.">
              We agree on a member count at opening before the engagement starts, and it goes in the agreement. Flat
              fee. No revenue share, no per-lead cost, no percentage of what we sell. A salesperson costs you salary
              whether they hit the number or not. We only look good if you open full.
            </Detail>
            <Detail label="Engagement:">
              12–16 weeks, plus opening +30 days. Selling starts one to three weeks after kickoff.
            </Detail>
          </article>
        </Section>

        <Section className={BAND}>
          <article className={WRAP}>
            <h2 className={`${H2} max-w-3xl mb-12`}>Always On — Monthly lead handling for open studios</h2>
            <Detail label="The problem.">
              A percentage of your members cancel every month, and that number never takes a month off. Nobody on the
              floor is responsible for replacing it. The front desk is checking someone in, the coach is mid-session,
              and the lead that came in at 7:40 on a Tuesday night sits in the CRM until somebody finds time tomorrow.
              By then they've booked somewhere that called back.
            </Detail>
            <Detail label="What we do.">
              We take every lead you generate, reach them in under 3 minutes, follow up for weeks, and book them into a
              first class. Your team sells the membership in the room, where they're strongest. We make sure somebody is
              standing in front of them.
            </Detail>
            <Detail label="Coverage:">
              seven days, nights and weekends included. Flat monthly fee, no per-lead cost, no revenue share.
            </Detail>
          </article>
        </Section>

        <Section className={BAND}>
          <div className={WRAP}>
            <SplitHeading title="How the ads get handled">
              Creative has to look local or it doesn't convert. Not a stock library, not a national brand reel. The
              build, the neighborhood, the owner, the coaches getting hired. That footage comes from your side because
              nobody else can shoot it, and the locations that shoot it outsell the ones that don't. We tell you exactly
              what to capture and what each asset has to do.
            </SplitHeading>
            <p className="text-lg mb-6">Media buying goes one of three ways, your call:</p>
            <div className="grid md:grid-cols-3 gap-3 md:gap-4">
              {mediaOptions.map(([title, body]) => (
                <div key={title} className="rounded-2xl p-6 md:p-8 bg-[#101513]">
                  <h3 className="text-2xl leading-snug mb-3">{title} —</h3>
                  <p className="leading-relaxed" style={slate}>
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section className={BAND}>
          <div className={`${WRAP} -mb-12 md:-mb-16`}>
            <SplitHeading title="Works alongside your system">
              Outreach runs in our CRM. When a lead becomes a member, the outcome gets written into yours, so your front
              desk sees it like a walk-in. No parallel spreadsheet, no double entry.
            </SplitHeading>
          </div>
        </Section>

        <Section className={BAND}>
          <div className={WRAP}>
            <h2 className={`${H2} mb-12 md:mb-16`}>Live inside three weeks</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0">
              {timeline.map(([title, body], index) => (
                <li
                  key={title}
                  className="border-t-2 pt-5 lg:pr-6"
                  style={{ borderColor: blend(index, timeline.length) }}
                >
                  <span className="block text-sm mb-6" style={{ color: "var(--mint)" }}>
                    0{index + 1}
                  </span>
                  <h3 className="text-xl leading-snug mb-2">{title}</h3>
                  <p className="text-sm leading-relaxed" style={slate}>
                    {body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <DiscoveryClose />
      </Layout>
    </PageFade>
  );
}
