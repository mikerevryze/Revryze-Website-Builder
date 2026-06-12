import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const stages = [
  {
    id: 1,
    label: "Leads captured",
    subline: "~2,000+ per location",
    widthPct: 100,
    heading: "Leads captured",
    body: (
      <div className="space-y-6">
        <p>Two sources feed this number. Paid social campaigns targeted to the trade area, and community leads the owner generates at popup events and through local business partnerships.</p>
        <blockquote className="border-l-2 border-muted-foreground pl-4 text-lg italic text-muted-foreground">
          "You supply the ad creative. We supply the direction: what to shoot, which angles convert, what to kill. Every asset gets your approval before it runs. Your brand stays in your hands."
        </blockquote>
        <p>Paid campaigns start on day one of the engagement. Budget ramps daily based on close rate, not impressions. Typical cost per lead lands between $16 and $20.</p>
        <p>Community leads come with a target list of 50 to 100 local businesses, outreach scripts, and QR capture flows for events. These leads close at roughly 3.5x the rate of paid leads.</p>
      </div>
    )
  },
  {
    id: 2,
    label: "Engaged conversations",
    subline: "texts and calls",
    widthPct: 72,
    heading: "Engaged conversations",
    body: (
      <div className="space-y-6">
        <p>Every lead gets a text and a phone call within the first minute. A real rep, not an autoresponder. Community leads get an intentional delay of a few hours so the first touch does not land while they are still out at the event.</p>
        <div className="bg-[#222] text-white p-4 rounded-2xl rounded-tl-sm w-fit max-w-[85%] text-sm leading-relaxed">
          Hey Jordan, Alex from the studio here. Founding memberships just opened at the lowest rate we will ever offer, and spots are limited. Want me to hold one for you?
        </div>
        <p className="text-sm text-muted-foreground/70 italic">The first text never includes a link. Links in a first touch get flagged as spam or ignored. Text one has one job: get a reply. The link comes once the conversation is alive.</p>
        <div className="bg-[#222] text-white p-4 rounded-2xl rounded-tl-sm w-fit max-w-[85%] text-sm leading-relaxed">
          Hey Jordan, tried you twice this week. Totally get it if the timing's off. One thing worth knowing before spots move again: founders keep their rate for life. 10 minutes on my calendar and you'll have everything you need: [link]
        </div>
        <div className="bg-card border border-border/50 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span className="text-xs text-muted-foreground uppercase tracking-wider">What the call sounds like</span>
          </div>
          <p className="text-sm">Hey Jordan, it's Alex, I know I am catching you off guard with a quick call. I sent you a text about the studio opening near you. I'm not going to hold you long. Quick question for you: what got you interested?</p>
        </div>
        <p className="text-sm text-muted-foreground">Calls open with a question, and the rep frames the whole conversation around the answer. If the close is there on touch one, the rep takes it. If not, the call's job is a booked appointment.</p>
        <p>Calls continue through the entire life of the lead. An AI conversation layer catches replies around the clock and the assigned rep takes over the moment a conversation starts.</p>
        <p>Texts and calls run together through the whole life of the lead. The thread never goes quiet for long.</p>
      </div>
    )
  },
  {
    id: 3,
    label: "Booked calls",
    subline: "calendar link is the spine",
    widthPct: 48,
    heading: "Booked calls",
    body: (
      <div className="space-y-6">
        <p>Every nurture message points at one action: book a call with your rep. Each message waits for a calendar click, and only escalates when the lead does not act. Wait windows run 1 day, then roughly 2 days between touches.</p>
        <EscalationStrip />
        <p className="text-sm text-muted-foreground mt-2">One lead, one rep. The same name, the same number, and the same calendar link from first text to close.</p>
      </div>
    )
  },
  {
    id: 4,
    label: "Showed",
    subline: "reminders drive show rate",
    widthPct: 30,
    heading: "Showed",
    body: (
      <div className="space-y-6">
        <p>Text reminders are the show-rate lever. Confirmation at booking, reminder the day before, reminder an hour out, all from the rep's own number.</p>
        <p>Of booked calls that show, roughly 80% end in a founding membership.</p>
        <p>Not everyone closes on the first call. A show that doesn't buy goes straight into rep follow-up: a same-day recap text, a check-in dial within 48 hours, and they stay live in the pipeline for every offer drop that follows. In the real data, leads that sat for 60 to 83 days still closed when the right offer landed.</p>
      </div>
    )
  },
  {
    id: 5,
    label: "Founding members",
    subline: "250 to 300 before the doors open",
    widthPct: 16,
    heading: "Founding members",
    body: (
      <div className="space-y-6">
        <p>Founding pricing is the lowest rate the studio will ever offer. As memberships sell, the rate steps up, and once the studio opens, founding pricing closes for good and never comes back. The price structure creates the urgency. The team just has to tell the truth about it.</p>
        <p>The close is prescriptive. The rep has been asking questions since the first conversation, and on the call they recommend one membership built around those answers. One option, presented with confidence. A confused mind makes no decisions, so we never hand a lead decision fatigue.</p>
        <p>After purchase, the member enters the owner's community pipeline: build updates, social proof, early access. That communication holds 250 people who bought a membership to a studio that does not exist yet.</p>
        <p>Leads don't expire. Every new offer that enters the market goes out to the whole pipeline, including people who went quiet weeks ago. The wake-up effect in the data section is this mechanic working.</p>
      </div>
    )
  }
];

function EscalationStrip() {
  const [openId, setOpenId] = useState<number | null>(null);
  
  const touches = [
    { id: 1, label: "Touch 1: Intro and rate hold", text: "Hey Sarah, Alex from the studio here. Founding memberships just opened at the lowest rate we will ever offer, and spots are limited. Want me to hold one for you?" },
    { id: 2, label: "Touch 2: Rate locked for life", text: "Sarah, founders lock this rate for life. After we open, everyone else pays more. You won't. Plus founders-only perks and first access. Be part of the original group: [link]" },
    { id: 3, label: "Touch 3: Over two thirds of spots gone", text: "Quick update. Founding spots are moving faster than expected and more than two thirds are gone. When the cap hits, pricing steps up and this closes for good: [link]" },
    { id: 4, label: "Touch 4: Founders shape the studio", text: "Sarah, founding members shape what this place becomes from day one. There is something powerful about being first. We only do this once: [link]" },
    { id: 5, label: "Touch 5: Final notice", text: "This is it. Current founding prices close this week and we will never offer this rate again! Book here or just reply and I'll reach out personally: [link]" },
  ];

  return (
    <div className="flex flex-col gap-2">
      {touches.map((t) => (
        <div key={t.id} className="bg-card border border-border rounded-lg overflow-hidden">
          <button 
            onClick={() => setOpenId(openId === t.id ? null : t.id)}
            className="w-full text-left px-4 py-3 text-sm font-medium text-foreground hover:bg-white/5 transition-colors flex justify-between items-center"
          >
            <span>{t.label}</span>
            <span className="text-muted-foreground">{openId === t.id ? "−" : "+"}</span>
          </button>
          <AnimatePresence>
            {openId === t.id && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-1 text-sm text-muted-foreground bg-card/50">
                  <div className="bg-[#222] text-white p-3 rounded-2xl rounded-tl-sm w-fit max-w-[90%] text-sm leading-relaxed mt-2">
                    {t.text}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function FunnelSection() {
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const active = stages.find(s => s.id === activeStageId)!;

  return (
    <section id="funnel" className="px-6 md:px-12 py-32 bg-card/20">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-xs font-bold tracking-widest uppercase text-primary mb-4">The funnel, quantified</p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            One location.<br />Before the doors open.
          </h2>
          <blockquote className="border-l-2 border-muted-foreground pl-4 text-xl italic text-muted-foreground max-w-2xl">
            "Until the doors open, they're buying air. Our job is to make air feel tangible."
          </blockquote>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          
          <div className="hidden lg:flex flex-col w-[190px] shrink-0 mt-0">
            {stages.map((stage) => (
              <div key={stage.id} className="flex items-center justify-end pr-4 text-right" style={{ height: stage.id === stages.length ? 80 : 82 }}>
                <div className="flex flex-col">
                  <span className="text-[15px] font-semibold text-foreground leading-tight">{stage.label}</span>
                  <span className="text-xs text-muted-foreground">{stage.subline}</span>
                </div>
                <div className="w-[16px] h-[2px] bg-border/50 ml-4 shrink-0"></div>
              </div>
            ))}
          </div>

          <div className="w-full lg:w-[300px] shrink-0">
            <div className="flex flex-col items-center gap-[2px]">
              {stages.map((stage, idx) => {
                const isSelected = activeStageId === stage.id;
                const maxW = 300;
                const stageW = Math.round((stage.widthPct / 100) * maxW);
                const prevW = idx > 0 ? Math.round((stages[idx - 1].widthPct / 100) * maxW) : stageW;

                return (
                  <motion.div
                    key={stage.id}
                    initial={prefersReducedMotion ? {} : { opacity: 0 }}
                    animate={prefersReducedMotion ? {} : { opacity: 1 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="w-full flex flex-col items-center cursor-pointer select-none"
                    onClick={() => setActiveStageId(stage.id)}
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                  >
                    <svg
                      width="100%"
                      viewBox={`0 0 ${maxW} 80`}
                      preserveAspectRatio="none"
                      className="overflow-visible"
                    >
                      <polygon
                        points={`
                          ${(maxW - prevW) / 2},0
                          ${(maxW + prevW) / 2},0
                          ${(maxW + stageW) / 2},80
                          ${(maxW - stageW) / 2},80
                        `}
                        fill="#2BF0A6"
                        fillOpacity={isSelected ? 1 : 0.6}
                        stroke={isSelected ? "#2BF0A6" : "rgba(43,240,166,0.3)"}
                        strokeWidth={isSelected ? 2 : 1}
                        style={{ transition: "fill-opacity 0.2s, stroke 0.2s, stroke-width 0.2s" }}
                      />
                    </svg>
                  </motion.div>
                );
              })}
            </div>
            <p className="text-center text-xs text-muted-foreground mt-6 tracking-wider">
              Representative single-location funnel. Select a band.
            </p>
          </div>

          <div className="flex-1 w-full flex flex-col min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-card border border-border rounded-2xl p-8 md:p-10 shadow-xl"
              >
                <h3 className="text-3xl font-bold text-foreground mb-8">{active.heading}</h3>
                <div className="text-lg text-muted-foreground leading-relaxed">
                  {active.body}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
