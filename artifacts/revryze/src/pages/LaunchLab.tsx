import React, { useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Layout } from "@/components/layout/Layout";
import { useSEO } from "@/hooks/use-seo";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { track } from "@/lib/analytics";
import { SHOW_SIMULATOR } from "@/config/site";
import { BAND, H2, PILL_MINT, PageHero, Section } from "@/components/site";

const INK = "#060807";
const CARBON = "#101513";
const MINT = "#2BF0A6";
const BONE = "#F4F6F4";
const SLATE = "#8FA39A";
const BORDER = "#1c2821";
const RED = "#ef4444";
const AMBER = "#F0B429";

function fmt(n: number) {
  if (Math.abs(n) >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (Math.abs(n) >= 1_000) return `$${Math.round(n / 1_000)}K`;
  return `$${Math.round(n).toLocaleString()}`;
}

function Calculator() {
  const [members, setMembers] = useState(120);
  const [avgValue, setAvgValue] = useState(120);
  const [fixedCosts, setFixedCosts] = useState(18000);
  const [openings, setOpenings] = useState(1);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const submissionInFlight = useRef(false);

  const mrr = members * avgValue;
  const monthlyNet = mrr - fixedCosts;
  const annualPerOpening = monthlyNet * 12;
  const annualNetwork = annualPerOpening * openings;
  const isSurplus = monthlyNet >= 0;
  const atBreakEven = Math.abs(monthlyNet) < 100;

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      setEmailError("");
    }
    setSendError("");
  };

  const handleEmailSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const currentEmail = email.trim();
    const validationError = !currentEmail
      ? "Email is required."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentEmail)
        ? "Enter a valid email."
        : "";

    console.log("[Revryze Launch Lab] state", {
      email: currentEmail,
      members,
      avgValue,
      fixedCosts,
      openings,
    });
    console.log("[Revryze Launch Lab] validation result", validationError);

    setEmailError(validationError);
    setSendError("");
    if (validationError || submissionInFlight.current) return;

    submissionInFlight.current = true;
    setIsSending(true);
    try {
      const query = new URLSearchParams(window.location.search);
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "calculator",
          fields: {
            formName: "Launch Lab numbers",
            email: currentEmail,
            members,
            avgValue,
            fixedCosts,
            openings,
            sourcePage: window.location.pathname,
            utmSource: query.get("utm_source") ?? "",
            utmMedium: query.get("utm_medium") ?? "",
            utmCampaign: query.get("utm_campaign") ?? "",
          },
        }),
      });
      const responseText = await response.text();
      if (!response.ok) {
        throw new Error(responseText || `HTTP ${response.status} ${response.statusText}`);
      }

      track("launchlab_email_submit", { form_name: "launch_lab_numbers" });
      setSent(true);
    } catch (error) {
      setSendError(error instanceof Error ? error.message : String(error));
    } finally {
      submissionInFlight.current = false;
      setIsSending(false);
    }
  };

  const inputs = [
    {
      id: "members",
      label: "Founding members at opening",
      value: members,
      set: setMembers,
      min: 0,
      max: 400,
      step: 5,
      display: members.toString(),
      unit: "members",
    },
    {
      id: "avgValue",
      label: "Average monthly membership value",
      value: avgValue,
      set: setAvgValue,
      min: 40,
      max: 400,
      step: 5,
      display: `$${avgValue}`,
      unit: "/mo",
    },
    {
      id: "fixedCosts",
      label: "Fixed monthly costs",
      value: fixedCosts,
      set: setFixedCosts,
      min: 5000,
      max: 80000,
      step: 500,
      display: fmt(fixedCosts),
      unit: "/mo",
    },
    {
      id: "openings",
      label: "Locations opening in 12 months",
      value: openings,
      set: setOpenings,
      min: 1,
      max: 20,
      step: 1,
      display: openings.toString(),
      unit: openings === 1 ? "location" : "locations",
    },
  ];

  return (
    <div>
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Inputs */}
        <div className="space-y-8">
          {inputs.map((inp) => (
            <div key={inp.id}>
              <div className="flex items-baseline justify-between mb-3 gap-2">
                <label className="text-sm" style={{ color: SLATE }}>
                  {inp.label}
                </label>
                <span
                  className="font-display tabular-nums text-xl flex-shrink-0"
                  style={{ color: BONE, fontVariantNumeric: "tabular-nums" }}
                >
                  {inp.display}
                  <span className="text-sm font-normal ml-1" style={{ color: SLATE }}>
                    {inp.unit}
                  </span>
                </span>
              </div>
              <Slider
                value={[inp.value]}
                onValueChange={([v]) => inp.set(v)}
                min={inp.min}
                max={inp.max}
                step={inp.step}
              />
            </div>
          ))}
        </div>

        {/* Outputs */}
        <div className="space-y-4">
          {/* MRR */}
          <div className="rounded-2xl p-6 border" style={{ backgroundColor: INK, borderColor: BORDER }}>
            <div className="text-sm mb-2" style={{ color: SLATE }}>
              Monthly recurring revenue
            </div>
            <div
              className="font-display tabular-nums text-4xl sm:text-5xl break-all"
              style={{ color: BONE, fontVariantNumeric: "tabular-nums" }}
            >
              {fmt(mrr)}
            </div>
            <div className="text-xs mt-1" style={{ color: SLATE }}>
              {members} members × {fmt(avgValue).replace("$", "")} /mo
            </div>
          </div>

          {/* Monthly net */}
          <div
            className="rounded-2xl p-6 border"
            style={{
              backgroundColor: INK,
              borderColor: atBreakEven ? AMBER : isSurplus ? MINT : RED,
              boxShadow: atBreakEven ? `0 0 20px ${AMBER}18` : isSurplus ? `0 0 20px ${MINT}18` : `0 0 20px ${RED}18`,
            }}
          >
            <div className="text-sm mb-2" style={{ color: SLATE }}>
              Monthly net {isSurplus ? "(surplus)" : "(burn)"}
            </div>
            <div
              className="font-display tabular-nums text-4xl sm:text-5xl break-all"
              style={{
                color: atBreakEven ? AMBER : isSurplus ? MINT : RED,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {isSurplus ? "+" : "−"}
              {fmt(Math.abs(monthlyNet))}
            </div>
            <div className="text-xs mt-1" style={{ color: SLATE }}>
              {fmt(mrr)} MRR − {fmt(fixedCosts)} fixed costs
            </div>
          </div>

          {/* Per-opening annual impact */}
          <div className="rounded-2xl p-6 border" style={{ backgroundColor: CARBON, borderColor: BORDER }}>
            <div className="text-sm mb-2" style={{ color: SLATE }}>
              Per-opening annual impact
            </div>
            <div
              className="font-display tabular-nums text-3xl sm:text-4xl break-all"
              style={{
                color: annualPerOpening >= 0 ? BONE : RED,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {annualPerOpening >= 0 ? "+" : "−"}
              {fmt(Math.abs(annualPerOpening))}
            </div>
            <div className="text-xs mt-1" style={{ color: SLATE }}>
              Monthly net × 12 months
            </div>
          </div>

          {/* Network total (only interesting at >1 opening) */}
          {openings > 1 && (
            <div
              className="rounded-2xl p-6 border"
              style={{
                backgroundColor: CARBON,
                borderColor: annualNetwork >= 0 ? `${MINT}60` : `${RED}60`,
              }}
            >
              <div className="text-sm mb-2" style={{ color: SLATE }}>
                Network annual impact ({openings} locations)
              </div>
              <div
                className="font-display tabular-nums text-3xl sm:text-4xl break-all"
                style={{
                  color: annualNetwork >= 0 ? MINT : RED,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {annualNetwork >= 0 ? "+" : "−"}
                {fmt(Math.abs(annualNetwork))}
              </div>
              <div className="text-xs mt-1" style={{ color: SLATE }}>
                Per-opening impact × {openings} openings
              </div>
            </div>
          )}

          {/* Diagnosis */}
          {!isSurplus && (
            <div
              className="rounded-xl p-4 text-sm"
              style={{ backgroundColor: `${RED}12`, border: `1px solid ${RED}40`, color: RED }}
            >
              <span className="font-bold">Burning {fmt(Math.abs(monthlyNet))}/mo.</span> You need{" "}
              {Math.ceil(fixedCosts / avgValue)} members to break even. You're{" "}
              {Math.ceil(fixedCosts / avgValue) - members} members short.
            </div>
          )}
          {isSurplus && !atBreakEven && (
            <div
              className="rounded-xl p-4 text-sm"
              style={{ backgroundColor: `${MINT}10`, border: `1px solid ${MINT}40`, color: MINT }}
            >
              <span className="font-bold">Opening at surplus.</span> {members - Math.ceil(fixedCosts / avgValue)}{" "}
              members above break-even. This is what we engineer for every client.
            </div>
          )}
        </div>
      </div>

      {/* Email capture */}
      <div className="mt-10 rounded-2xl border p-6" style={{ backgroundColor: INK, borderColor: BORDER }}>
        <label className="block text-sm mb-3" style={{ color: SLATE }}>
          Email me my numbers
        </label>
        {sent ? (
          <p className="text-sm font-bold" style={{ color: MINT }}>
            Sent. Check your inbox.
          </p>
        ) : (
          <form onSubmit={handleEmailSubmit} noValidate className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="you@yourfranchise.com"
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "launch-lab-email-error" : undefined}
              className="flex-1 h-11 rounded-full border px-5 text-sm"
              style={{
                backgroundColor: INK,
                borderColor: BORDER,
                color: BONE,
              }}
            />
            <Button
              type="submit"
              disabled={isSending}
              className="rounded-full font-semibold px-6 h-11 active:scale-[0.98] transition-transform"
              style={{ backgroundColor: MINT, color: INK }}
            >
              {isSending ? "Sending…" : "Email me my numbers"}
            </Button>
          </form>
        )}
        {emailError && !sent && (
          <p id="launch-lab-email-error" className="mt-2 text-xs" style={{ color: RED }} role="alert">
            {emailError}
          </p>
        )}
        {sendError && (
          <p className="mt-2 text-xs" style={{ color: "#ef4444" }}>
            {sendError}
          </p>
        )}
      </div>

      <div className="mt-10 text-center">
        <Link href="/apply" className={PILL_MINT}>
          Apply to work with us
        </Link>
      </div>
    </div>
  );
}

function SimulatorTab() {
  type Phase = "pick" | "running" | "win" | "lose";
  type Strategy = "DIY" | "Agency" | "Revryze";

  const [phase, setPhase] = useState<Phase>("pick");
  const [strategy, setStrategy] = useState<Strategy | null>(null);
  const [week, setWeek] = useState(0);
  const [members, setMembersState] = useState(0);
  const [budget, setBudget] = useState(10000);

  const strategies: {
    key: Strategy;
    label: string;
    sub: string;
    weeklySpend: number;
    leadRate: number;
    closeRate: number;
  }[] = [
    {
      key: "DIY",
      label: "DIY",
      sub: "You run the ads and make the calls. Low cost, low conversion.",
      weeklySpend: 400,
      leadRate: 4,
      closeRate: 0.07,
    },
    {
      key: "Agency",
      label: "Marketing/Ad Firm",
      sub: "They run the ads. You still make the calls. Better leads, same close rate.",
      weeklySpend: 1200,
      leadRate: 9,
      closeRate: 0.07,
    },
    {
      key: "Revryze",
      label: "Pre-launch",
      sub: "We run the ads and close the members. Highest conversion.",
      weeklySpend: 2200,
      leadRate: 14,
      closeRate: 0.2,
    },
  ];

  const FIXED = 1200;
  const TARGET = 100;
  const MAX_WEEKS = 16;

  function pickStrategy(s: Strategy) {
    setStrategy(s);
    setPhase("running");
    setWeek(0);
    setMembersState(0);
    setBudget(10000);
  }

  function advanceWeek() {
    if (!strategy) return;
    const strat = strategies.find((s) => s.key === strategy)!;
    const newLeads = strat.leadRate + Math.round((Math.random() - 0.5) * 2);
    const closed = Math.round(newLeads * strat.closeRate);
    const newBudget = budget - strat.weeklySpend - FIXED;
    const newMembers = members + closed;
    const newWeek = week + 1;

    setMembersState(newMembers);
    setBudget(newBudget);
    setWeek(newWeek);

    if (newMembers >= TARGET) {
      setPhase("win");
      return;
    }
    if (newBudget <= 0 || newWeek >= MAX_WEEKS) {
      setPhase("lose");
      return;
    }
  }

  function reset() {
    setPhase("pick");
    setStrategy(null);
  }

  const strat = strategy ? strategies.find((s) => s.key === strategy)! : null;
  const pct = Math.min(100, Math.round((members / TARGET) * 100));

  return (
    <div className="rounded-3xl border overflow-hidden" style={{ backgroundColor: INK, borderColor: BORDER }}>
      <div
        className="px-6 py-4 border-b flex items-center gap-3"
        style={{ borderColor: BORDER, backgroundColor: CARBON }}
      >
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: RED }} />
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: AMBER }} />
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: MINT }} />
        <span className="text-xs font-display tabular-nums ml-2" style={{ color: SLATE }}>
          launch_simulator.exe
        </span>
      </div>

      <div className="p-6 md:p-10 font-display tabular-nums min-h-[400px]">
        {phase === "pick" && (
          <div>
            <div className="text-xs mb-6" style={{ color: MINT }}>
              &gt; CONFIGURE LAUNCH STRATEGY
            </div>
            <p className="text-sm mb-8" style={{ color: SLATE }}>
              You have $10,000 and 16 weeks. Target: 100 founding members before you run out of runway. Fixed costs:
              $1,200/wk. Choose your go-to-market strategy.
            </p>
            <div className="space-y-4">
              {strategies.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => pickStrategy(opt.key)}
                  className="w-full text-left rounded-xl p-4 border transition-all duration-150 hover:-translate-y-0.5"
                  style={{ backgroundColor: CARBON, borderColor: BORDER, color: BONE }}
                >
                  <div className="font-bold mb-1">{opt.label}</div>
                  <div className="text-xs" style={{ color: SLATE }}>
                    {opt.sub}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === "running" && strat && (
          <div>
            <div className="text-xs mb-6" style={{ color: MINT }}>
              &gt; WEEK {week} / {MAX_WEEKS} // {strat.label.toUpperCase()}
            </div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="rounded-xl p-4" style={{ backgroundColor: CARBON }}>
                <div className="text-xs mb-1" style={{ color: SLATE }}>
                  Members
                </div>
                <div className="text-3xl font-bold" style={{ color: MINT, fontVariantNumeric: "tabular-nums" }}>
                  {members}
                  <span className="text-sm font-normal ml-1" style={{ color: SLATE }}>
                    / {TARGET}
                  </span>
                </div>
              </div>
              <div className="rounded-xl p-4" style={{ backgroundColor: CARBON }}>
                <div className="text-xs mb-1" style={{ color: SLATE }}>
                  Runway
                </div>
                <div
                  className="text-3xl font-bold"
                  style={{ color: budget > 2000 ? BONE : RED, fontVariantNumeric: "tabular-nums" }}
                >
                  ${Math.max(0, budget).toLocaleString()}
                </div>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex justify-between text-xs mb-2" style={{ color: SLATE }}>
                <span>Progress</span>
                <span>{pct}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: BORDER }}>
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${pct}%`, backgroundColor: MINT }}
                />
              </div>
            </div>

            <button
              onClick={advanceWeek}
              className="w-full py-3 rounded-full font-semibold transition-all active:scale-[0.98]"
              style={{ backgroundColor: MINT, color: INK }}
            >
              Advance to Week {week + 1} →
            </button>
          </div>
        )}

        {phase === "win" && (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🎯</div>
            <div className="text-2xl font-bold mb-2" style={{ color: MINT }}>
              Location opens full.
            </div>
            <div className="text-sm mb-2" style={{ color: BONE }}>
              {members} founding members in {week} weeks with {strat?.label}.
            </div>
            {strat?.key !== "Revryze" && (
              <p className="text-sm mt-4 mb-6" style={{ color: SLATE }}>
                Imagine this result guaranteed, with Revryze running the machine.
              </p>
            )}
            <button onClick={reset} className="text-sm underline" style={{ color: SLATE }}>
              Play again
            </button>
          </div>
        )}

        {phase === "lose" && (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">💸</div>
            <div className="text-2xl font-bold mb-2" style={{ color: RED }}>
              {budget <= 0 ? "Out of runway." : "Time expired."}
            </div>
            <div className="text-sm mb-2" style={{ color: BONE }}>
              {members} members. {TARGET - members} short after {week} weeks.
            </div>
            <p className="text-sm mt-4 mb-6" style={{ color: SLATE }}>
              This is the gap Revryze closes. Guaranteed membership count, or we keep working.
            </p>
            <div className="flex flex-col gap-3 items-center">
              <button onClick={reset} className="text-sm underline" style={{ color: SLATE }}>
                Try a different strategy
              </button>
              <Link href="/apply">
                <Button
                  size="sm"
                  className="rounded-full font-bold active:scale-[0.98]"
                  style={{ backgroundColor: MINT, color: INK }}
                >
                  Talk to Revryze
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function LaunchLab() {
  useSEO(
    "Launch Lab | Revryze",
    SHOW_SIMULATOR
      ? "Stress-test your franchise launch before you sign anything. Break-even calculator and launch simulator."
      : "Stress-test your franchise launch before you sign anything. Break-even calculator.",
  );

  const [activeTab, setActiveTab] = useState<"math" | "sim">("math");

  const tabs: { id: "math" | "sim"; label: string }[] = [
    { id: "math", label: "Launch math" },
    { id: "sim", label: "Survival simulator" },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      <Layout>
        {/* Header */}
        <PageHero
          title={
            <>
              Stress-test your launch
              <br />
              before you sign anything.
            </>
          }
        >
          <p className="mb-4" style={{ color: MINT }}>
            Launch Lab
          </p>
          <p>
            {SHOW_SIMULATOR
              ? "Run your real numbers in the calculator, then survive the simulator."
              : "Run your real numbers in the calculator."}{" "}
            Know exactly what you're walking into.
          </p>
        </PageHero>

        {/* Tab bar: only needed when there is more than one tool */}
        {SHOW_SIMULATOR && (
          <div className="sticky top-24 z-30 px-5 flex justify-center">
            <div
              className="flex gap-1 p-1.5 rounded-full border"
              style={{ backgroundColor: CARBON, borderColor: BORDER, boxShadow: "0 12px 32px rgba(0,0,0,0.35)" }}
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={activeTab === tab.id}
                  className="rounded-full px-5 h-11 text-sm font-semibold whitespace-nowrap transition-colors"
                  style={{
                    color: activeTab === tab.id ? INK : BONE,
                    backgroundColor: activeTab === tab.id ? MINT : "transparent",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tab content */}
        {activeTab === "math" && (
          <Section className={SHOW_SIMULATOR ? "py-16 md:py-24" : BAND}>
            <div className="max-w-6xl mx-auto px-5 md:px-8">
              <h2 className={`${H2} mb-4`}>Break-even calculator.</h2>
              <p className="text-lg mb-16 max-w-2xl" style={{ color: SLATE }}>
                Set your inputs. See your exact monthly surplus or burn, per-location and across your entire network. No
                guessing.
              </p>
              <Calculator />
            </div>
          </Section>
        )}

        {SHOW_SIMULATOR && activeTab === "sim" && (
          <Section className="py-16 md:py-24">
            <div className="max-w-6xl mx-auto px-5 md:px-8">
              <h2 className={`${H2} mb-4`}>Survival simulator.</h2>
              <p className="text-lg mb-12 max-w-2xl" style={{ color: SLATE }}>
                $10,000. 16 weeks. 100-member target. Pick a strategy and find out if you make it.
              </p>
              <div className="max-w-2xl mx-auto">
                <SimulatorTab />
              </div>
            </div>
          </Section>
        )}

        {/* Closer */}
        <Section className={`${BAND} text-center`}>
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <h2 className="text-5xl md:text-7xl leading-[1.05] text-balance mb-6">The numbers don't lie.</h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto" style={{ color: SLATE }}>
              If you can't reach break-even on day one without us, talk to us now, not six months in.
            </p>
            <Link href="/apply" className={PILL_MINT}>
              Apply to work with us
            </Link>
          </div>
        </Section>
      </Layout>
    </motion.div>
  );
}
