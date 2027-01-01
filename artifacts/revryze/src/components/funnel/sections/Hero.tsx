import { PILL_MINT, PILL_OUTLINE, Arrow, StatCard } from "@/components/site";
import { headline } from "@/data/stats";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative px-5 md:px-12 pt-12 md:pt-20 pb-20 md:pb-28">
      <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto space-y-6">
        <h1 className="text-[2.75rem] sm:text-6xl lg:text-7xl leading-[1.04] text-balance text-foreground">
          Your studio opens in 16 weeks.<br />
          <span className="text-primary">Your revenue starts today.</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
          Revryze sells founding memberships while your location is still under construction. You open with members, cash flow, and a waitlist instead of an empty room.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2 pb-10">
          <button
            data-testid="button-walk-funnel"
            onClick={() => scrollTo('machine')}
            className={PILL_MINT}
          >
            Walk the funnel
          </button>
          <button
            data-testid="button-be-lead"
            onClick={() => scrollTo('bethelead')}
            className={`group ${PILL_OUTLINE}`}
          >
            Be the lead <Arrow />
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 md:gap-4">
          <StatCard highlight value="150–300" label="founding members per opening, before the doors open" />
          <StatCard value={`${headline.medianCycleDays.toFixed(1)} days`} label="median time from lead to sale" />
          <StatCard value={headline.roiRange} label="average ROI on a prelaunch engagement" />
        </div>
      </div>
    </section>
  );
}
