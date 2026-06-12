import { StatChip } from "../StatChip";
import { headline } from "../../../data/stats";
import logoFull from "@assets/Revryze-01_(2)_1781188314917.png";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] flex flex-col justify-center px-6 md:px-12 py-24">
      <nav className="absolute top-0 left-0 right-0 p-6 md:p-12 flex justify-between items-center z-40">
        <img src={logoFull} alt="Revryze" className="h-8 md:h-10 w-auto" />
      </nav>

      <div className="max-w-5xl space-y-8 mt-16 md:mt-0">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight text-foreground">
          Your studio opens in 16 weeks.<br />
          <span className="text-primary">Your revenue starts today.</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl">
          Revryze sells founding memberships while your location is still under construction. You open with members, cash flow, and a waitlist instead of an empty room.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center pt-8 pb-12">
          <button
            data-testid="button-walk-funnel"
            onClick={() => scrollTo('problem')}
            className="bg-primary text-primary-foreground font-bold px-8 py-4 rounded-md text-lg hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(43,240,166,0.3)]"
          >
            Walk the funnel
          </button>
          <button
            data-testid="button-be-lead"
            onClick={() => scrollTo('bethelead')}
            className="text-primary hover:text-primary/80 font-medium text-lg transition-colors flex items-center gap-2"
          >
            Be the lead <span className="text-xl">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-12 border-t border-border/50">
          <div className="flex flex-col space-y-2 border-l-2 border-primary/30 pl-6">
            <div className="text-5xl text-foreground font-bold tracking-tight tabular-nums">
              250–300
            </div>
            <p className="text-base text-muted-foreground leading-snug">founding members per opening, before the doors open</p>
          </div>

          <div className="flex flex-col space-y-2 border-l-2 border-primary/30 pl-6">
            <div className="text-5xl text-foreground font-bold tracking-tight">
              <StatChip value={headline.medianCycleDays} decimals={1} suffix=" days" />
            </div>
            <p className="text-base text-muted-foreground leading-snug">median time from lead to sale</p>
          </div>

          <div className="flex flex-col space-y-2 border-l-2 border-primary/30 pl-6">
            <div className="text-5xl text-foreground font-bold tracking-tight tabular-nums">
              {headline.roiRange}
            </div>
            <p className="text-base text-muted-foreground leading-snug">average ROI on a prelaunch engagement</p>
          </div>
        </div>
      </div>
    </section>
  );
}
