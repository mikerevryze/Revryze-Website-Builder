import React, { useState, useEffect, useRef } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type GameState = "email" | "intro" | "setup" | "loop" | "end";

interface StudioConfig {
  type: string;
  avgMembership: number;
  opex: number;
}

interface LeaseConfig {
  type: string;
  rent: number;
  construction: number;
}

interface FundingConfig {
  type: string;
  equity: number;
  financed: number;
  description: string;
}

const studios: StudioConfig[] = [
  { type: "Recovery", avgMembership: 159, opex: 38000 },
  { type: "Fitness", avgMembership: 129, opex: 35000 },
  { type: "Pilates", avgMembership: 189, opex: 42000 },
  { type: "Generic", avgMembership: 99, opex: 30000 },
];

const leases: LeaseConfig[] = [
  { type: "Value", rent: 8000, construction: 120000 },
  { type: "Balanced", rent: 12000, construction: 180000 },
  { type: "Premium", rent: 18000, construction: 250000 },
];

const funding: FundingConfig[] = [
  { type: "SBA 7(a)", equity: 10, financed: 90, description: "10% down, 90% financed. Interest-only during construction." },
  { type: "Self-funded", equity: 100, financed: 0, description: "All cash out of pocket." },
  { type: "Sponsor", equity: 0, financed: 100, description: "Fully backed, high expectations." },
];

export default function Simulator() {
  useSEO("Prelaunch survival simulator | Revryze", "Can you open profitably? Play the franchise launch simulator.");

  const [gameState, setGameState] = useState<GameState>("email");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [emailError, setEmailError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionInFlight = useRef(false);

  const [selectedStudio, setSelectedStudio] = useState<StudioConfig>(studios[1]);
  const [selectedLease, setSelectedLease] = useState<LeaseConfig>(leases[1]);
  const [selectedFunding, setSelectedFunding] = useState<FundingConfig>(funding[0]);

  const [week, setWeek] = useState(1);
  const [maxWeeks, setMaxWeeks] = useState(20);
  const [cash, setCash] = useState(0);
  const [members, setMembers] = useState(0);
  const [strategy, setStrategy] = useState<"DIY" | "Agency" | "Revryze" | null>(null);
  const [adBudget, setAdBudget] = useState(20000);
  const [events, setEvents] = useState<string[]>([]);

  const [adPacing, setAdPacing] = useState(10);
  const [gmHired, setGmHired] = useState(false);
  const [salesHelp, setSalesHelp] = useState(false);
  const [offerPrice, setOfferPrice] = useState(129);

  const startGame = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const currentEmail = email.trim();
    const validationError = !currentEmail
      ? "Email is required."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentEmail)
        ? "Enter a valid email."
        : "";

    console.log("[Revryze Simulator] state", { email: currentEmail, name });
    console.log("[Revryze Simulator] validation result", validationError);
    setEmailError(validationError);
    setSubmitError("");
    if (validationError || submissionInFlight.current) return;

    submissionInFlight.current = true;
    setIsSubmitting(true);
    try {
      const query = new URLSearchParams(window.location.search);
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "simulator",
          fields: {
            formName: "Simulator gate",
            email: currentEmail,
            name: name.trim(),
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
      setGameState("intro");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : String(error));
    } finally {
      submissionInFlight.current = false;
      setIsSubmitting(false);
    }
  };

  const finalizeSetup = () => {
    setCash(100000);
    setOfferPrice(selectedStudio.avgMembership);
    setGameState("loop");
  };

  const runWeek = () => {
    if (cash <= 0) { setGameState("end"); return; }

    let weeklySpend = selectedStudio.opex / 4;
    if (gmHired) weeklySpend += 1500;
    if (salesHelp) weeklySpend += 800;

    let adSpend = adBudget * (adPacing / 100);
    if (adSpend > adBudget) adSpend = adBudget;
    setAdBudget((prev) => Math.max(0, prev - adSpend));
    weeklySpend += adSpend;
    if (strategy === "Agency") weeklySpend += 800;

    let cpl = 35;
    let closeRate = 0.05;
    if (strategy === "Revryze") { cpl = 25; closeRate = 0.12; }
    else if (strategy === "Agency") { cpl = 25; closeRate = 0.05; }

    const priceRatio = offerPrice / selectedStudio.avgMembership;
    if (priceRatio > 1.2) closeRate *= 0.5;
    if (priceRatio < 0.8) closeRate *= 1.5;

    const leads = Math.floor(adSpend / cpl);
    const newMembers = Math.floor(leads * closeRate);

    setMembers((prev) => prev + newMembers);
    setCash((prev) => prev - weeklySpend);

    let eventMsg = "";
    const rand = Math.random();
    if (week === 4 && rand > 0.5) {
      eventMsg = "Permit delays push opening back 1 week. Rent continues.";
      setMaxWeeks((prev) => prev + 1);
    } else if (week === 12 && rand > 0.7) {
      eventMsg = "HVAC installation overrun. -$5,000 cash.";
      setCash((prev) => prev - 5000);
    }

    const log = `Week ${week}: Spent $${Math.floor(weeklySpend).toLocaleString()}. Gained ${newMembers} members. ${eventMsg}`;
    setEvents((prev) => [log, ...prev].slice(0, 5));

    if (week >= maxWeeks) { setGameState("end"); }
    else { setWeek((prev) => prev + 1); }
  };

  const currentMRR = members * offerPrice;
  const isWinner = currentMRR >= selectedStudio.opex;
  const isBankrupt = cash <= 0;

  const ink = "#060807";
  const carbon = "#101513";
  const mint = "#2BF0A6";
  const bone = "#F4F6F4";
  const slate = "#8FA39A";
  const border = "#1c2821";
  const red = "#ef4444";

  return (
    <div
      className="min-h-screen font-display tabular-nums flex flex-col p-4 md:p-8"
      style={{ backgroundColor: ink, color: bone }}
    >
      {/* Header */}
      <header
        className="flex justify-between items-center mb-8 border-b pb-4"
        style={{ borderColor: border }}
      >
        <div className="flex items-center gap-4">
          <Link href="/">
            <span
              className="font-bold tracking-widest text-sm transition-colors"
              style={{ color: mint }}
            >
              ← REVRYZE
            </span>
          </Link>
          <h1
            className="text-xl font-bold tracking-widest uppercase"
            style={{ fontFamily: "var(--app-font-display)", color: mint }}
          >
            Prelaunch Survival Simulator
          </h1>
        </div>
        {gameState === "loop" && (
          <div className="text-xs" style={{ color: slate }}>
            Week {week} / {maxWeeks}
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col max-w-5xl mx-auto w-full">

        {/* EMAIL GATE */}
        {gameState === "email" && (
          <div
            className="max-w-md mx-auto my-auto w-full border p-8 rounded-sm"
            style={{ backgroundColor: carbon, borderColor: border }}
          >
            <h2 className="text-2xl font-bold mb-4" style={{ color: bone }}>Initialize sequence</h2>
            <p className="text-sm mb-6" style={{ color: slate }}>Enter credentials to begin the simulation.</p>
            <form onSubmit={startGame} noValidate className="space-y-4">
              <Input
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Operator name"
                className="rounded-none font-display tabular-nums"
                style={{ backgroundColor: ink, borderColor: border, color: bone } as React.CSSProperties}
              />
              <Input
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value.trim())) {
                    setEmailError("");
                  }
                  setSubmitError("");
                }}
                placeholder="Email address"
                type="email"
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "simulator-email-error" : undefined}
                className="rounded-none font-display tabular-nums"
                style={{ backgroundColor: ink, borderColor: border, color: bone } as React.CSSProperties}
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-none font-bold tracking-widest uppercase h-12"
                style={{ backgroundColor: mint, color: "#000" }}
              >
                {isSubmitting ? "Connecting..." : "Start game"}
              </Button>
              {emailError && (
                <p id="simulator-email-error" className="text-sm" style={{ color: "#ef4444" }} role="alert">
                  {emailError}
                </p>
              )}
              {submitError && (
                <p className="text-sm" style={{ color: "#ef4444" }} role="alert">
                  {submitError}
                </p>
              )}
            </form>
          </div>
        )}

        {/* INTRO */}
        {gameState === "intro" && (
          <div className="max-w-2xl mx-auto my-auto w-full space-y-6">
            <div style={{ color: mint }}>&gt; MISSION BRIEFING</div>
            <p className="text-lg leading-relaxed" style={{ color: bone }}>
              You have signed a commercial lease. The clock has started.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: bone }}>
              You have approximately 20 weeks of construction before you must open your doors. Your goal is to sell enough founding memberships during this window so that your Monthly Recurring Revenue (MRR) covers your Operating Expenses (OpEx) on day one.
            </p>
            <div className="p-6 border my-8 space-y-2" style={{ backgroundColor: carbon, borderColor: border }}>
              <div className="flex justify-between">
                <span style={{ color: slate }}>WIN CONDITION:</span>
                <span style={{ color: mint }}>MRR ≥ OpEx at opening</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: slate }}>LOSE CONDITION:</span>
                <span style={{ color: red }}>Bankruptcy (Cash = $0)</span>
              </div>
            </div>
            <Button
              onClick={() => setGameState("setup")}
              className="rounded-none tracking-widest uppercase"
              style={{ backgroundColor: bone, color: ink }}
            >
              Acknowledge and continue
            </Button>
          </div>
        )}

        {/* SETUP */}
        {gameState === "setup" && (
          <div className="w-full space-y-8 animate-in fade-in">
            <div style={{ color: mint }}>&gt; WEEK 0: CONFIGURATION</div>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Studio type */}
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase" style={{ color: slate }}>Select studio type</div>
                {studios.map((s) => (
                  <button
                    key={s.type}
                    onClick={() => setSelectedStudio(s)}
                    className="w-full text-left p-4 border transition-colors"
                    style={{
                      backgroundColor: selectedStudio.type === s.type ? `${mint}18` : carbon,
                      borderColor: selectedStudio.type === s.type ? mint : border,
                      color: bone,
                    }}
                  >
                    <div className="font-bold mb-2">{s.type}</div>
                    <div className="text-xs" style={{ color: slate }}>Avg: ${s.avgMembership}/mo</div>
                    <div className="text-xs" style={{ color: slate }}>OpEx: ${s.opex.toLocaleString()}/mo</div>
                  </button>
                ))}
              </div>

              {/* Lease */}
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase" style={{ color: slate }}>Select lease</div>
                {leases.map((l) => (
                  <button
                    key={l.type}
                    onClick={() => setSelectedLease(l)}
                    className="w-full text-left p-4 border transition-colors"
                    style={{
                      backgroundColor: selectedLease.type === l.type ? `${mint}18` : carbon,
                      borderColor: selectedLease.type === l.type ? mint : border,
                      color: bone,
                    }}
                  >
                    <div className="font-bold mb-2">{l.type}</div>
                    <div className="text-xs" style={{ color: slate }}>Rent: ${l.rent.toLocaleString()}/mo</div>
                    <div className="text-xs" style={{ color: slate }}>Build: ${l.construction.toLocaleString()}</div>
                  </button>
                ))}
              </div>

              {/* Funding */}
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase" style={{ color: slate }}>Select funding</div>
                {funding.map((f) => (
                  <button
                    key={f.type}
                    onClick={() => setSelectedFunding(f)}
                    className="w-full text-left p-4 border transition-colors"
                    style={{
                      backgroundColor: selectedFunding.type === f.type ? `${mint}18` : carbon,
                      borderColor: selectedFunding.type === f.type ? mint : border,
                      color: bone,
                    }}
                  >
                    <div className="font-bold mb-2">{f.type}</div>
                    <div className="text-xs" style={{ color: slate }}>{f.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t flex justify-end" style={{ borderColor: border }}>
              <Button
                onClick={finalizeSetup}
                className="rounded-none tracking-widest uppercase px-8 h-12"
                style={{ backgroundColor: red, color: bone }}
              >
                Sign lease and start clock
              </Button>
            </div>
          </div>
        )}

        {/* LOOP */}
        {gameState === "loop" && (
          <div className="w-full flex flex-col md:flex-row gap-8 h-full">
            {/* Dashboard */}
            <div className="md:w-1/3 flex flex-col gap-6">
              <div className="border p-6" style={{ backgroundColor: carbon, borderColor: border }}>
                <div className="text-xs tracking-widest uppercase mb-1" style={{ color: slate }}>Cash runway</div>
                <div
                  className="text-3xl font-bold"
                  style={{ color: cash < 20000 ? red : bone, fontVariantNumeric: "tabular-nums" }}
                >
                  ${cash.toLocaleString()}
                </div>
              </div>

              <div className="border p-6" style={{ backgroundColor: carbon, borderColor: border }}>
                <div className="text-xs tracking-widest uppercase mb-1" style={{ color: slate }}>Founding members</div>
                <div className="text-4xl font-bold" style={{ color: mint }}>
                  {members}
                </div>
              </div>

              <div className="border p-6" style={{ backgroundColor: carbon, borderColor: border }}>
                <div className="text-xs tracking-widest uppercase mb-1" style={{ color: slate }}>MRR vs target</div>
                <div className="text-xl font-bold" style={{ color: bone }}>
                  ${currentMRR.toLocaleString()} / <span style={{ color: red }}>${selectedStudio.opex.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 mt-4 rounded" style={{ backgroundColor: border }}>
                  <div
                    className="h-full rounded"
                    style={{
                      width: `${Math.min(100, (currentMRR / selectedStudio.opex) * 100)}%`,
                      backgroundColor: mint,
                    }}
                  ></div>
                </div>
              </div>

              <div
                className="flex-1 border p-4 overflow-hidden flex flex-col"
                style={{ backgroundColor: carbon, borderColor: border }}
              >
                <div className="text-xs tracking-widest uppercase mb-4" style={{ color: slate }}>Event log</div>
                <div className="space-y-2 overflow-y-auto flex-1 text-sm" style={{ color: slate }}>
                  {events.map((e, i) => (
                    <div key={i} className="border-l-2 pl-2" style={{ borderColor: border }}>
                      {e}
                    </div>
                  ))}
                  {events.length === 0 && <div>Awaiting input...</div>}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="md:w-2/3 border p-6 flex flex-col" style={{ backgroundColor: carbon, borderColor: border }}>
              {week === 1 && strategy === null ? (
                <div className="flex-1 flex flex-col justify-center">
                  <div style={{ color: mint }} className="mb-8">&gt; SELECT PRELAUNCH STRATEGY</div>
                  <div className="grid gap-4">
                    {[
                      { key: "DIY" as const, label: "DIY", sub: "You run ads, you make calls. Lowest cost, lowest conversion.", featured: false },
                      { key: "Agency" as const, label: "Marketing/Ad Firm", sub: "$800/wk fee. They run ads, you make calls. Better leads, but they stop at ads. You still close.", featured: false },
                      { key: "Revryze" as const, label: "Pre-launch", sub: "We run ads, we make calls. Highest conversion.", featured: true },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => setStrategy(opt.key)}
                        className="text-left p-6 border transition-colors"
                        style={{
                          borderColor: opt.featured ? mint : border,
                          backgroundColor: opt.featured ? `${mint}08` : ink,
                        }}
                      >
                        <div className="font-bold text-xl mb-2" style={{ color: opt.featured ? mint : bone }}>
                          {opt.label}
                        </div>
                        <div className="text-sm" style={{ color: slate }}>{opt.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex-1 space-y-8">
                  <div style={{ color: mint }}>&gt; DECISION MATRIX: WEEK {week}</div>

                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <div className="text-sm uppercase tracking-widest" style={{ color: slate }}>
                        Ad pacing (budget: ${Math.floor(adBudget).toLocaleString()})
                      </div>
                      <div style={{ color: bone }}>{adPacing}%</div>
                    </div>
                    <div className="flex gap-2">
                      {[5, 10, 15, 25].map((pct) => (
                        <button
                          key={pct}
                          onClick={() => setAdPacing(pct)}
                          className="flex-1 py-2 text-sm border transition-colors"
                          style={{
                            borderColor: adPacing === pct ? bone : border,
                            color: adPacing === pct ? bone : slate,
                          }}
                        >
                          {pct}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <div className="text-sm uppercase tracking-widest" style={{ color: slate }}>Offer price</div>
                      <div style={{ color: bone }}>${offerPrice}/mo</div>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={300}
                      step={10}
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(parseInt(e.target.value))}
                      className="w-full accent-[#2BF0A6]"
                    />
                    <div className="text-xs" style={{ color: slate }}>
                      Avg for {selectedStudio.type} is ${selectedStudio.avgMembership}. Higher price = lower conversion.
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-sm uppercase tracking-widest" style={{ color: slate }}>Hiring (increases burn)</div>
                    <div className="flex gap-4">
                      {[
                        { active: gmHired, toggle: () => setGmHired(!gmHired), label: "GM ($1.5k/wk)" },
                        { active: salesHelp, toggle: () => setSalesHelp(!salesHelp), label: "Sales ($800/wk)" },
                      ].map((btn) => (
                        <button
                          key={btn.label}
                          onClick={btn.toggle}
                          className="flex-1 py-3 text-sm border flex items-center justify-center gap-2 transition-colors"
                          style={{
                            borderColor: btn.active ? mint : border,
                            color: btn.active ? mint : slate,
                          }}
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: btn.active ? mint : border }}
                          ></div>
                          {btn.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 mt-auto">
                    <Button
                      onClick={runWeek}
                      className="w-full rounded-none tracking-widest uppercase h-14 text-lg"
                      style={{ backgroundColor: bone, color: ink }}
                    >
                      Execute week {week}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* END SCREEN */}
        {gameState === "end" && (
          <div className="max-w-3xl mx-auto my-auto w-full text-center space-y-8 animate-in zoom-in">
            {isWinner ? (
              <>
                <div className="text-6xl font-bold mb-4" style={{ color: mint }}>OPENED PROFITABLE.</div>
                <div className="border p-8 inline-block text-left mb-8" style={{ backgroundColor: carbon, borderColor: border }}>
                  <div className="text-sm tracking-widest uppercase mb-4" style={{ color: slate }}>Final stats</div>
                  <div className="font-display tabular-nums text-2xl mb-2" style={{ color: bone }}>Members: <span style={{ color: mint }}>{members}</span></div>
                  <div className="font-display tabular-nums text-2xl mb-2" style={{ color: bone }}>MRR: <span style={{ color: mint }}>${currentMRR.toLocaleString()}</span></div>
                  <div className="font-display tabular-nums text-2xl" style={{ color: bone }}>Cash remaining: ${Math.floor(cash).toLocaleString()}</div>
                </div>
                <p className="text-xl" style={{ color: bone }}>You beat the odds. Want this outcome without the dice rolls? Revryze guarantees it.</p>
              </>
            ) : isBankrupt ? (
              <>
                <div className="text-6xl font-bold mb-4" style={{ color: red }}>BANKRUPT.</div>
                <div className="border p-8 inline-block text-left mb-8" style={{ backgroundColor: carbon, borderColor: border }}>
                  <div className="text-sm tracking-widest uppercase mb-4" style={{ color: slate }}>Final stats</div>
                  <div className="font-display tabular-nums text-2xl mb-2" style={{ color: bone }}>Members: {members}</div>
                  <div className="font-display tabular-nums text-2xl mb-2" style={{ color: bone }}>MRR: ${currentMRR.toLocaleString()}</div>
                  <div className="font-display tabular-nums text-2xl" style={{ color: red }}>Cash remaining: $0</div>
                </div>
                <p className="text-xl" style={{ color: bone }}>This is how most launches actually go. The difference is, this one was only a simulation.</p>
              </>
            ) : (
              <>
                <div className="text-6xl font-bold mb-4" style={{ color: red }}>OPENED EMPTY.</div>
                <div className="border p-8 inline-block text-left mb-8" style={{ backgroundColor: carbon, borderColor: border }}>
                  <div className="text-sm tracking-widest uppercase mb-4" style={{ color: slate }}>Final stats</div>
                  <div className="font-display tabular-nums text-2xl mb-2" style={{ color: bone }}>Members: {members}</div>
                  <div className="font-display tabular-nums text-2xl mb-2" style={{ color: red }}>MRR: ${currentMRR.toLocaleString()}</div>
                  <div className="font-display tabular-nums text-2xl border-t mt-4 pt-4" style={{ color: red, borderColor: border }}>
                    Monthly burn: -${(selectedStudio.opex - currentMRR).toLocaleString()}
                  </div>
                </div>
                <p className="text-xl" style={{ color: bone }}>You survived construction, but you're paying to stay open.</p>
              </>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button
                onClick={() => window.location.reload()}
                variant="outline"
                className="rounded-none tracking-widest uppercase h-14 px-8"
                style={{ borderColor: border, color: bone }}
              >
                Play again
              </Button>
              <Link href="/apply">
                <Button
                  className="rounded-none tracking-widest uppercase h-14 px-8 font-bold"
                  style={{ backgroundColor: mint, color: "#000" }}
                >
                  Apply to work with us
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
