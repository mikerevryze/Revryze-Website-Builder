import { Arrow, PILL_OUTLINE } from "@/components/site";

const logoIcon = "/revryze-icon.png";

export default function FinalCTA() {
  const currentYear = new Date().getFullYear();

  return (
    <section id="cta" className="relative flex flex-col items-center justify-center px-5 md:px-12 pt-20 md:pt-32 pb-12 overflow-hidden border-t border-border">
      <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="max-w-4xl text-center space-y-10 relative z-10 mb-20 md:mb-28">
        <h2 className="text-5xl md:text-7xl text-foreground leading-[1.05] text-balance">
          Your next opening doesn't have to start at <span className="text-primary">zero.</span>
        </h2>

        <div className="flex justify-center">
          <button
            onClick={() => {
              document.getElementById('bethelead')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`group ${PILL_OUTLINE}`}
          >
            Run the funnel again <Arrow />
          </button>
        </div>
      </div>

      <footer className="w-full max-w-6xl border-t border-border pt-8 mt-auto flex flex-col md:flex-row items-center justify-center gap-4 text-muted-foreground text-sm font-display tabular-nums">
        <img src={logoIcon} alt="Revryze Icon" className="h-6 w-auto grayscale opacity-50" />
        <div>Revryze · Pre-sales as a service · {currentYear}</div>
      </footer>
    </section>
  );
}
