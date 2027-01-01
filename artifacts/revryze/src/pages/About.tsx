import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { BAND, Frame, H2, PILL_MINT, PageFade, PageHero, Section, WRAP, display, slate } from "@/components/site";
import { useSEO } from "@/hooks/use-seo";

const team = [
  {
    name: "Mike Prince",
    title: "Founder & CEO",
    image: "/team/mike-prince.jpg",
    alt: "Mike Prince, Founder and CEO of Revryze",
    imageStyle: {
      objectPosition: "center 25%",
      transform: "scale(1)",
      transformOrigin: "50% 25%",
      filter: "grayscale(100%) contrast(1.05) brightness(0.92)",
    },
    bio: "Mike has spent the last six years inside high-growth boutique fitness and wellness franchises, rising to Senior VP of Operations while helping scale brands from a handful of locations to national footprints. He watched franchisee after franchisee hand the construction window to a marketing agency, collect a few thousand leads, and then open with 22 members — because generating a lead and selling a membership are different jobs, and nobody was doing the second one. Revryze does it: a real sales team working the funnel months before the doors open.",
  },
  {
    name: "Craig Warner",
    title: "Director of Revenue",
    image: "/team/craig-warner.jpg",
    alt: "Craig Warner, Director of Revenue at Revryze",
    imageStyle: {
      objectPosition: "center 25%",
      transform: "translateY(4%) scale(1.1845)",
      transformOrigin: "50% 50%",
      filter: "grayscale(100%) contrast(1.05)",
    },
    bio: "$50M in membership LTV. 120+ locations opened profitable. Craig sold memberships himself in boutique fitness and wellness before he ever sold to a franchisor, which is why the conversation goes differently — he's talking to brands about their lead journey with real data on where it's breaking, not a pitch deck. He owns new business at Revryze, and every deal comes with the number your locations need to hit committed in writing before anyone signs.",
  },
  {
    name: "Matthew Cookhorne",
    title: "Director of Sales Center",
    image: "/matthew-cookhorne-bw.jpg",
    alt: "Matthew Cookhorne, Director of Sales Center at Revryze",
    imageStyle: {
      objectPosition: "center 25%",
      transform: "translateY(10.5%) scale(1.6992)",
      transformOrigin: "50% 24%",
      filter: "grayscale(100%) contrast(1.12) brightness(0.82)",
    },
    bio: "Matthew has spent his career building the operational backbone growing teams need. He launched and ran an independent sales office from the ground up, managed franchise development and candidate evaluation on the franchisor side, and built a centralized pre-opening revenue program for emerging locations before joining Revryze. He runs the Sales Center, owning every conversation from first lead response to signed membership.",
  },
];

const reasons = [
  {
    title: "We carry the number.",
    body: "The member count is guaranteed in writing. Every other vendor sells you effort and hands you the risk.",
  },
  {
    title: "US-based closers.",
    body: "Every pre-sale conversation is handled by a trained rep on a real phone. Not a chatbot.",
  },
  {
    title: "Speed nobody in-house can match.",
    body: "Under 3 minutes to first contact, seven days a week.",
  },
  {
    title: "100+ launches on one methodology.",
    body: "Run across boutique fitness, recovery, and beauty, from single studios to multi-unit franchise groups.",
  },
];

export default function About() {
  useSEO("About | Revryze", "Meet Mike Prince, founder of Revryze. We build pre-sale machines for franchise brands.");

  return (
    <PageFade>
      <Layout>
        <PageHero
          title={
            <>
              Built by operators,
              <br />
              for operators.
            </>
          }
          aside={
            <Frame>
              <img
                src="/mike-prince.jpg"
                alt="Mike Prince, Founder of Revryze"
                className="w-full aspect-[4/5] object-cover"
                style={{ objectPosition: "50% 12%" }}
              />
            </Frame>
          }
        >
          <div className="space-y-5 text-lg">
            <p>
              Revryze exists to fix the launch. We engineer the offers, run the ads, and turn leads into paying members
              before your doors open, working through the 16 week construction window so a location opens with revenue
              already coming in.
            </p>
            <p>
              Revryze comes out of the executive teams that scaled two national health and wellness brands into hundreds
              of locations and three exits. Our founder, Mike Prince, saw the same launch problem every time, and built
              Revryze to fix it.
            </p>
            <p className="text-2xl text-[#F4F6F4] pt-2" style={display}>
              We only win when you open full.
            </p>
            <p>
              <a
                href="mailto:sales@revryze.com"
                className="underline underline-offset-4 hover:text-[#2BF0A6] transition-colors"
              >
                sales@revryze.com
              </a>
            </p>
          </div>
        </PageHero>

        <Section className={BAND}>
          <div className={WRAP}>
            <h2 className={`${H2} mb-12 md:mb-16`}>Who We Are</h2>
            <div className="grid md:grid-cols-3 gap-10 md:gap-6">
              {team.map((member) => (
                <article key={member.name}>
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 bg-[#101513]">
                    <img
                      src={member.image}
                      alt={member.alt}
                      className="w-full h-full object-cover"
                      style={member.imageStyle}
                    />
                  </div>
                  <h3 className="text-2xl mb-1">{member.name}</h3>
                  <p className="mb-4" style={{ color: "var(--mint)" }}>
                    {member.title}
                  </p>
                  <p className="leading-relaxed" style={slate}>
                    {member.bio}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section className={BAND}>
          <div className={WRAP}>
            <h2 className={`${H2} mb-12 md:mb-16`}>Why Revryze</h2>
            <div className="grid md:grid-cols-2 gap-3 md:gap-4 mb-12">
              {reasons.map((item) => (
                <div key={item.title} className="rounded-2xl p-6 md:p-10 bg-[#101513]">
                  <h3 className="text-2xl md:text-3xl leading-snug mb-4">{item.title}</h3>
                  <p className="text-lg leading-relaxed" style={slate}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-lg leading-relaxed max-w-2xl">
              We put a member count in writing, so we only sign locations we believe will hit it. The first call is a
              discovery call, and we decide together whether this is worth doing.
            </p>
          </div>
        </Section>

        <Section className={`${BAND} text-center`}>
          <div className={WRAP}>
            <h2 className="text-5xl md:text-7xl leading-[1.05] text-balance mb-10">Stop paying to stay open.</h2>
            <Link href="/apply" className={PILL_MINT}>
              Apply to work with us
            </Link>
          </div>
        </Section>
      </Layout>
    </PageFade>
  );
}
