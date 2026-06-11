import React, { useState, useEffect } from "react";
import { useSEO } from "@/hooks/use-seo";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSubmitLead } from "@workspace/api-client-react";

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
  equity: number; // percentage
  financed: number; // percentage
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
  useSEO("Prelaunch Survival Simulator | Revryze", "Can you open profitably? Play the franchise launch simulator.");

  const submitLead = useSubmitLead();
  const [gameState, setGameState] = useState<GameState>("email");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  // Setup state
  const [selectedStudio, setSelectedStudio] = useState<StudioConfig>(studios[1]);
  const [selectedLease, setSelectedLease] = useState<LeaseConfig>(leases[1]);
  const [selectedFunding, setSelectedFunding] = useState<FundingConfig>(funding[0]);

  // Game loop state
  const [week, setWeek] = useState(1);
  const [maxWeeks, setMaxWeeks] = useState(20);
  const [cash, setCash] = useState(0); // initialized after setup
  const [members, setMembers] = useState(0);
  const [strategy, setStrategy] = useState<"DIY" | "Agency" | "Revryze" | null>(null);
  const [adBudget, setAdBudget] = useState(20000);
  const [events, setEvents] = useState<string[]>([]);
  
  // Weekly choices
  const [adPacing, setAdPacing] = useState(10); // % of remaining budget
  const [gmHired, setGmHired] = useState(false);
  const [salesHelp, setSalesHelp] = useState(false);
  const [offerPrice, setOfferPrice] = useState(129); // starting at avg

  const startGame = () => {
    if (!email) return;
    submitLead.mutate({
      data: {
        source: "simulator",
        fields: { email, name }
      }
    });
    setGameState("intro");
  };

  const finalizeSetup = () => {
    // Initial capital based on construction + runway
    let startingCash = selectedLease.construction + (selectedLease.rent * 6);
    if (selectedFunding.type === "SBA 7(a)") {
      startingCash = startingCash * (selectedFunding.equity / 100);
      // Simulating holding the cash or just runway. We'll simplify: 
      // Set cash runway to a standard buffer to make the game playable.
    }
    setCash(100000); // Abstract starting operating runway
    setOfferPrice(selectedStudio.avgMembership);
    setGameState("loop");
  };

  const runWeek = () => {
    if (cash <= 0) {
      setGameState("end");
      return;
    }

    let weeklySpend = selectedStudio.opex / 4; // Rent/admin
    if (gmHired) weeklySpend += 1500;
    if (salesHelp) weeklySpend += 800;
    
    // Ad spend
    let adSpend = adBudget * (adPacing / 100);
    if (adSpend > adBudget) adSpend = adBudget; // safety
    setAdBudget(prev => Math.max(0, prev - adSpend));
    weeklySpend += adSpend;

    if (strategy === "Agency") weeklySpend += 800; // agency fee
    
    // Member acquisition math
    let cpl = 35;
    let closeRate = 0.05;
    
    if (strategy === "Revryze") {
      cpl = 25;
      closeRate = 0.12;
    } else if (strategy === "Agency") {
      cpl = 25;
      closeRate = 0.05;
    }

    // Price penalty
    const priceRatio = offerPrice / selectedStudio.avgMembership;
    if (priceRatio > 1.2) closeRate *= 0.5; // too expensive
    if (priceRatio < 0.8) closeRate *= 1.5; // cheap

    const leads = Math.floor(adSpend / cpl);
    const newMembers = Math.floor(leads * closeRate);

    setMembers(prev => prev + newMembers);
    setCash(prev => prev - weeklySpend);

    // Random events
    let eventMsg = "";
    const rand = Math.random();
    if (week === 4 && rand > 0.5) {
      eventMsg = "Permit delays push opening back 1 week. Rent continues.";
      setMaxWeeks(prev => prev + 1);
    } else if (week === 12 && rand > 0.7) {
      eventMsg = "HVAC installation overrun. -$5,000 cash.";
      setCash(prev => prev - 5000);
    }

    const log = `Week ${week}: Spent $${Math.floor(weeklySpend)}. Gained ${newMembers} members. ${eventMsg}`;
    setEvents(prev => [log, ...prev].slice(0, 5));

    if (week >= maxWeeks) {
      setGameState("end");
    } else {
      setWeek(prev => prev + 1);
    }
  };

  const currentMRR = members * offerPrice;
  const isWinner = currentMRR >= selectedStudio.opex;
  const isBankrupt = cash <= 0;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-mono flex flex-col p-4 md:p-8">
      
      {/* Header */}
      <header className="flex justify-between items-center mb-8 border-b border-[#262626] pb-4">
        <div className="flex items-center gap-4">
          <Link href="/">
            <img src="/favicon.svg" alt="Revryze" className="w-8 h-8 opacity-50 hover:opacity-100 transition-opacity" />
          </Link>
          <h1 className="text-xl font-bold text-[#00F5A0] tracking-widest uppercase">Prelaunch Survival Simulator</h1>
        </div>
        {gameState === "loop" && (
          <div className="text-xs text-[#9ca3af]">Week {week} / {maxWeeks}</div>
        )}
      </header>

      <main className="flex-1 flex flex-col max-w-5xl mx-auto w-full">
        
        {/* EMAIL GATE */}
        {gameState === "email" && (
          <div className="max-w-md mx-auto my-auto w-full bg-[#171717] border border-[#262626] p-8 rounded-sm">
            <h2 className="text-2xl font-bold mb-4">Initialize Sequence</h2>
            <p className="text-[#9ca3af] text-sm mb-6">Enter credentials to begin the simulation.</p>
            <div className="space-y-4">
              <Input 
                value={name} onChange={e => setName(e.target.value)}
                placeholder="Operator Name" 
                className="bg-[#0a0a0a] border-[#262626] rounded-none font-mono text-white focus-visible:ring-[#00F5A0]"
              />
              <Input 
                value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Email Address" type="email"
                className="bg-[#0a0a0a] border-[#262626] rounded-none font-mono text-white focus-visible:ring-[#00F5A0]"
              />
              <Button 
                onClick={startGame} disabled={!email || submitLead.isPending}
                className="w-full rounded-none bg-[#00F5A0] text-black hover:bg-[#00F5A0]/80 font-bold tracking-widest uppercase h-12"
              >
                {submitLead.isPending ? "Connecting..." : "Start Game"}
              </Button>
            </div>
          </div>
        )}

        {/* INTRO */}
        {gameState === "intro" && (
          <div className="max-w-2xl mx-auto my-auto w-full space-y-6">
            <div className="text-[#00F5A0] mb-4">&gt; MISSION BRIEFING</div>
            <p className="text-lg leading-relaxed">You have signed a commercial lease. The clock has started.</p>
            <p className="text-lg leading-relaxed">You have approximately 20 weeks of construction before you must open your doors. Your goal is to sell enough founding memberships during this window so that your Monthly Recurring Revenue (MRR) covers your Operating Expenses (OpEx) on day one.</p>
            <div className="bg-[#171717] p-6 border border-[#262626] my-8 space-y-2">
              <div className="flex justify-between"><span className="text-[#9ca3af]">WIN CONDITION:</span> <span className="text-[#00F5A0]">MRR ≥ OpEx at Opening</span></div>
              <div className="flex justify-between"><span className="text-[#9ca3af]">LOSE CONDITION:</span> <span className="text-[#ef4444]">Bankruptcy (Cash = $0)</span></div>
            </div>
            <Button onClick={() => setGameState("setup")} className="rounded-none bg-white text-black hover:bg-gray-200 tracking-widest uppercase">
              Acknowledge & Continue
            </Button>
          </div>
        )}

        {/* SETUP */}
        {gameState === "setup" && (
          <div className="w-full space-y-8 animate-in fade-in">
            <div className="text-[#00F5A0] mb-4">&gt; WEEK 0: CONFIGURATION</div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase text-[#9ca3af]">Select Studio Type</div>
                {studios.map(s => (
                  <button 
                    key={s.type} onClick={() => setSelectedStudio(s)}
                    className={`w-full text-left p-4 border ${selectedStudio.type === s.type ? 'border-[#00F5A0] bg-[#00F5A0]/10' : 'border-[#262626] bg-[#171717] hover:border-gray-500'}`}
                  >
                    <div className="font-bold mb-2">{s.type}</div>
                    <div className="text-xs text-[#9ca3af]">Avg: ${s.avgMembership}/mo</div>
                    <div className="text-xs text-[#9ca3af]">OpEx: ${s.opex.toLocaleString()}/mo</div>
                  </button>
                ))}
              </div>
              
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase text-[#9ca3af]">Select Lease</div>
                {leases.map(l => (
                  <button 
                    key={l.type} onClick={() => setSelectedLease(l)}
                    className={`w-full text-left p-4 border ${selectedLease.type === l.type ? 'border-[#00F5A0] bg-[#00F5A0]/10' : 'border-[#262626] bg-[#171717] hover:border-gray-500'}`}
                  >
                    <div className="font-bold mb-2">{l.type}</div>
                    <div className="text-xs text-[#9ca3af]">Rent: ${l.rent.toLocaleString()}/mo</div>
                    <div className="text-xs text-[#9ca3af]">Build: ${l.construction.toLocaleString()}</div>
                  </button>
                ))}
              </div>
              
              <div className="space-y-4">
                <div className="text-sm tracking-widest uppercase text-[#9ca3af]">Select Funding</div>
                {funding.map(f => (
                  <button 
                    key={f.type} onClick={() => setSelectedFunding(f)}
                    className={`w-full text-left p-4 border ${selectedFunding.type === f.type ? 'border-[#00F5A0] bg-[#00F5A0]/10' : 'border-[#262626] bg-[#171717] hover:border-gray-500'}`}
                  >
                    <div className="font-bold mb-2">{f.type}</div>
                    <div className="text-xs text-[#9ca3af]">{f.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-[#262626] flex justify-end">
              <Button onClick={finalizeSetup} className="rounded-none bg-[#ef4444] text-white hover:bg-[#ef4444]/80 tracking-widest uppercase px-8 h-12">
                Sign Lease & Start Clock
              </Button>
            </div>
          </div>
        )}

        {/* LOOP */}
        {gameState === "loop" && (
          <div className="w-full flex flex-col md:flex-row gap-8 h-full">
            
            {/* Dashboard (Left) */}
            <div className="md:w-1/3 flex flex-col gap-6">
              <div className="bg-[#171717] border border-[#262626] p-6">
                <div className="text-xs tracking-widest uppercase text-[#9ca3af] mb-1">Cash Runway</div>
                <div className={`text-3xl font-bold ${cash < 20000 ? 'text-[#ef4444]' : 'text-white'}`}>${cash.toLocaleString()}</div>
              </div>
              
              <div className="bg-[#171717] border border-[#262626] p-6">
                <div className="text-xs tracking-widest uppercase text-[#9ca3af] mb-1">Founding Members</div>
                <div className="text-4xl font-bold text-[#00F5A0]">{members}</div>
              </div>

              <div className="bg-[#171717] border border-[#262626] p-6">
                <div className="text-xs tracking-widest uppercase text-[#9ca3af] mb-1">MRR vs Target</div>
                <div className="text-xl font-bold">${currentMRR.toLocaleString()} / <span className="text-[#ef4444]">${selectedStudio.opex.toLocaleString()}</span></div>
                <div className="w-full h-2 bg-[#262626] mt-4">
                  <div className="h-full bg-[#00F5A0]" style={{ width: `${Math.min(100, (currentMRR / selectedStudio.opex) * 100)}%` }}></div>
                </div>
              </div>

              <div className="flex-1 bg-[#171717] border border-[#262626] p-4 overflow-hidden flex flex-col">
                <div className="text-xs tracking-widest uppercase text-[#9ca3af] mb-4">Event Log</div>
                <div className="space-y-2 overflow-y-auto flex-1 text-sm text-gray-400">
                  {events.map((e, i) => (
                    <div key={i} className="border-l-2 border-[#262626] pl-2">{e}</div>
                  ))}
                  {events.length === 0 && <div>Awaiting input...</div>}
                </div>
              </div>
            </div>

            {/* Controls (Right) */}
            <div className="md:w-2/3 bg-[#171717] border border-[#262626] p-6 flex flex-col">
              
              {week === 1 && strategy === null ? (
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-[#00F5A0] mb-8">&gt; SELECT PRELAUNCH STRATEGY</div>
                  <div className="grid gap-4">
                    <button onClick={() => setStrategy("DIY")} className="text-left p-6 border border-[#262626] hover:border-white transition-colors">
                      <div className="font-bold text-xl mb-2">DIY</div>
                      <div className="text-sm text-[#9ca3af]">You run ads, you make calls. Lowest cost, lowest conversion.</div>
                    </button>
                    <button onClick={() => setStrategy("Agency")} className="text-left p-6 border border-[#262626] hover:border-white transition-colors">
                      <div className="font-bold text-xl mb-2">Generic Agency</div>
                      <div className="text-sm text-[#9ca3af]">$800/wk fee. They run ads, you make calls. Better leads, same close rate.</div>
                    </button>
                    <button onClick={() => setStrategy("Revryze")} className="text-left p-6 border border-[#00F5A0] bg-[#00F5A0]/5 hover:bg-[#00F5A0]/10 transition-colors">
                      <div className="font-bold text-xl text-[#00F5A0] mb-2">Revryze Full Deploy</div>
                      <div className="text-sm text-[#9ca3af]">We run ads, we make calls. Highest conversion.</div>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 space-y-8">
                  <div className="text-[#00F5A0]">&gt; DECISION MATRIX: WEEK {week}</div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <div className="text-sm text-[#9ca3af] uppercase tracking-widest">Ad Pacing (Budget: ${Math.floor(adBudget).toLocaleString()})</div>
                      <div>{adPacing}%</div>
                    </div>
                    <div className="flex gap-2">
                      {[5, 10, 15, 25].map(pct => (
                        <button 
                          key={pct} onClick={() => setAdPacing(pct)}
                          className={`flex-1 py-2 text-sm border ${adPacing === pct ? 'border-white text-white' : 'border-[#262626] text-[#9ca3af] hover:border-gray-500'}`}
                        >
                          {pct}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <div className="text-sm text-[#9ca3af] uppercase tracking-widest">Offer Price</div>
                      <div>${offerPrice}/mo</div>
                    </div>
                    <input 
                      type="range" min={50} max={300} step={10} value={offerPrice}
                      onChange={e => setOfferPrice(parseInt(e.target.value))}
                      className="w-full accent-[#00F5A0]"
                    />
                    <div className="text-xs text-[#9ca3af]">Avg for {selectedStudio.type} is ${selectedStudio.avgMembership}. Higher price = lower conversion.</div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-sm text-[#9ca3af] uppercase tracking-widest">Hiring (Increases Burn)</div>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setGmHired(!gmHired)}
                        className={`flex-1 py-3 text-sm border flex items-center justify-center gap-2 ${gmHired ? 'border-[#00F5A0] text-[#00F5A0]' : 'border-[#262626] text-[#9ca3af]'}`}
                      >
                        <div className={`w-3 h-3 rounded-full ${gmHired ? 'bg-[#00F5A0]' : 'bg-[#262626]'}`}></div>
                        GM ($1.5k/wk)
                      </button>
                      <button 
                        onClick={() => setSalesHelp(!salesHelp)}
                        className={`flex-1 py-3 text-sm border flex items-center justify-center gap-2 ${salesHelp ? 'border-[#00F5A0] text-[#00F5A0]' : 'border-[#262626] text-[#9ca3af]'}`}
                      >
                        <div className={`w-3 h-3 rounded-full ${salesHelp ? 'bg-[#00F5A0]' : 'bg-[#262626]'}`}></div>
                        Sales ($800/wk)
                      </button>
                    </div>
                  </div>

                  <div className="pt-8 mt-auto">
                    <Button 
                      onClick={runWeek}
                      className="w-full rounded-none bg-white text-black hover:bg-gray-200 tracking-widest uppercase h-14 text-lg"
                    >
                      Execute Week {week}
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
                <div className="text-6xl font-bold text-[#00F5A0] mb-4">OPENED PROFITABLE.</div>
                <div className="bg-[#171717] border border-[#262626] p-8 inline-block text-left mb-8">
                  <div className="text-[#9ca3af] text-sm tracking-widest uppercase mb-4">Final Stats</div>
                  <div className="font-mono text-2xl mb-2">Members: <span className="text-[#00F5A0]">{members}</span></div>
                  <div className="font-mono text-2xl mb-2">MRR: <span className="text-[#00F5A0]">${currentMRR.toLocaleString()}</span></div>
                  <div className="font-mono text-2xl">Cash Remaining: ${Math.floor(cash).toLocaleString()}</div>
                </div>
                <p className="text-xl">You beat the odds. Want this outcome without the dice rolls? Revryze guarantees it.</p>
              </>
            ) : isBankrupt ? (
              <>
                <div className="text-6xl font-bold text-[#ef4444] mb-4">BANKRUPT.</div>
                <div className="bg-[#171717] border border-[#262626] p-8 inline-block text-left mb-8">
                  <div className="text-[#9ca3af] text-sm tracking-widest uppercase mb-4">Final Stats</div>
                  <div className="font-mono text-2xl mb-2">Members: <span className="text-white">{members}</span></div>
                  <div className="font-mono text-2xl mb-2">MRR: <span className="text-white">${currentMRR.toLocaleString()}</span></div>
                  <div className="font-mono text-2xl">Cash Remaining: <span className="text-[#ef4444]">$0</span></div>
                </div>
                <p className="text-xl">This is how most launches actually go. The difference is, this one was free.</p>
              </>
            ) : (
              <>
                <div className="text-6xl font-bold text-[#ef4444] mb-4">OPENED EMPTY.</div>
                <div className="bg-[#171717] border border-[#262626] p-8 inline-block text-left mb-8">
                  <div className="text-[#9ca3af] text-sm tracking-widest uppercase mb-4">Final Stats</div>
                  <div className="font-mono text-2xl mb-2">Members: <span className="text-white">{members}</span></div>
                  <div className="font-mono text-2xl mb-2">MRR: <span className="text-[#ef4444]">${currentMRR.toLocaleString()}</span></div>
                  <div className="font-mono text-2xl text-[#ef4444] mt-4 pt-4 border-t border-[#262626]">
                    Monthly Burn: -${(selectedStudio.opex - currentMRR).toLocaleString()}
                  </div>
                </div>
                <p className="text-xl">You survived construction, but you're paying to stay open.</p>
              </>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button onClick={() => window.location.reload()} variant="outline" className="rounded-none border-[#262626] text-white hover:bg-[#171717] tracking-widest uppercase h-14 px-8">
                Play Again
              </Button>
              <Link href="/apply">
                <Button className="rounded-none bg-[#00F5A0] text-black hover:bg-[#00F5A0]/80 tracking-widest uppercase h-14 px-8 font-bold">
                  Apply to Work With Us
                </Button>
              </Link>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
