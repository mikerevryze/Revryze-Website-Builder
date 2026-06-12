import { useLocation } from "wouter";
import logoIcon from "@assets/_R__icon_1781188314918.png";

export default function FinalCTA() {
  const currentYear = new Date().getFullYear();
  const [, navigate] = useLocation();

  return (
    <section id="cta" className="relative flex flex-col items-center justify-center px-6 md:px-12 pt-32 pb-12 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" style={{ maskImage: 'radial-gradient(ellipse at center, black, transparent 70%)' }}></div>

      <div className="max-w-4xl text-center space-y-12 relative z-10 mb-32">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground leading-[1.1]">
          Your next opening doesn't have to start at <span className="text-primary">zero.</span>
        </h2>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-8">
          <button
            onClick={() => navigate("/apply")}
            className="bg-primary text-primary-foreground font-bold px-8 py-4 rounded-md text-lg hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(43,240,166,0.3)]"
          >
            Apply to work with us
          </button>
          <button
            onClick={() => {
              document.getElementById('bethelead')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-muted-foreground hover:text-primary font-medium text-lg transition-colors flex items-center gap-2 px-6 py-4"
          >
            Run the funnel again <span className="text-xl">→</span>
          </button>
        </div>
      </div>

      <footer className="w-full max-w-6xl border-t border-border pt-8 mt-auto flex flex-col md:flex-row items-center justify-center gap-4 text-muted-foreground text-sm font-mono">
        <img src={logoIcon} alt="Revryze Icon" className="h-6 w-auto grayscale opacity-50" />
        <div>Revryze · Pre-sales as a service · {currentYear}</div>
      </footer>
    </section>
  );
}
