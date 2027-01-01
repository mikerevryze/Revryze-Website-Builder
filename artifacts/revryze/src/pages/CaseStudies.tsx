import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import {
  BAND,
  CTAPair,
  H2,
  PILL_OUTLINE,
  PageFade,
  PageHero,
  Section,
  StatCard,
  WRAP,
  mint,
  slate,
} from "@/components/site";
import { CLIENT_NAMES_PUBLIC, SWET_MEMBERS } from "@/config/site";
import { useSEO } from "@/hooks/use-seo";

const caseStudies = [
  {
    brand: CLIENT_NAMES_PUBLIC ? "Strong Pilates" : "Boutique fitness franchise",
    tag: "Flagship pre-launch",
    stats: [
      { label: "Members at open", value: "305" },
      { label: "Blended close", value: "17.5%" },
      { label: "Median close", value: "3 days" },
    ],
    narrative:
      "2,233 leads worked through the full pre-open window. Half of all closes happened within three days of first contact. The location opened with 305 founding members.",
  },
  {
    brand: "Recovery / sauna",
    tag: "Two openings",
    stats: [
      { label: "Opening one", value: "301" },
      { label: "Opening two", value: "223" },
      { label: "Close rate", value: "12%" },
    ],
    narrative: "Founding memberships sold and paid before the doors opened at both locations.",
  },
  {
    brand: "Drybar Ballantyne",
    tag: "Fourth location",
    stats: [
      { label: "Sold in 8 weeks", value: "110" },
      { label: "Presale conversion", value: "12%+" },
      { label: "Vs historical", value: "2x" },
    ],
    narrative:
      "An experienced multi-unit owner who had done this three times. Presale conversion still went from under 5% to more than 12%, and the location hit founding goals ahead of schedule.",
  },
  {
    brand: "Swet Recovery",
    tag: "Relaunch",
    stats: [
      { label: "Members in 60 days", value: SWET_MEMBERS },
      { label: "Revenue sold", value: "$28K+" },
      { label: "Close rate", value: "20%+" },
    ],
    narrative: "Bought at 40 members. Rebuilt on a tiered founding-member model and past 170 inside sixty days.",
  },
];

export default function CaseStudies() {
  useSEO(
    "Results | Revryze",
    "Real openings, not projections. 305, 301, 223, and 110 founding members sold before the doors opened. 100+ pre-launches on one methodology.",
  );

  return (
    <PageFade>
      <Layout>
        <PageHero title={<>Results that change the math.</>}>
          <p className="mb-5">
            Real openings, not projections. Every number came off a real lead list a real team had to work.
          </p>
          <p style={mint}>100+ pre-launches on one methodology.</p>
        </PageHero>

        {caseStudies.map((study) => (
          <Section key={study.brand} className={BAND}>
            <div className={WRAP}>
              <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 lg:items-end mb-10 md:mb-12">
                <div>
                  <p className="mb-4" style={mint}>
                    {study.tag}
                  </p>
                  <h2 className={H2}>{study.brand}</h2>
                </div>
                <p className="text-lg leading-relaxed max-w-lg" style={slate}>
                  {study.narrative}
                </p>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 md:gap-4 mb-10">
                {study.stats.map((stat, i) => (
                  <StatCard key={stat.label} value={stat.value} label={stat.label} large highlight={i === 0} />
                ))}
              </div>
              <Link href="/apply" className={`${PILL_OUTLINE} text-[#F4F6F4]`}>
                Get results like these
              </Link>
            </div>
          </Section>
        ))}

        <Section className={`${BAND} text-center`}>
          <div className={WRAP}>
            <h2 className="text-5xl md:text-7xl leading-[1.05] text-balance mb-5">Stop paying to stay open.</h2>
            <p className="text-xl mb-10" style={slate}>
              We guarantee membership counts at opening.
            </p>
            <CTAPair placement="results_final" centered microcopy={false} />
          </div>
        </Section>
      </Layout>
    </PageFade>
  );
}
