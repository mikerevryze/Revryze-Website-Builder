import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const phases = [
  {
    id: 1,
    time: "Onboarding runway",
    name: "Onboarding runway",
    sub: "~2–3 weeks before Week −16",
    desc: "Offer architecture, compliance and number provisioning, market research, and GM alignment. Creative intake happens before launch: you produce the assets, we hand you the brief covering what to shoot, which hooks convert, and the approval flow so nothing runs without your sign-off. Founding pricing is the lowest rate the studio will ever offer. As memberships sell, the rate steps up, and once the studio opens, founding pricing closes for good and never comes back. The price structure creates the urgency. The team just has to tell the truth about it.",
    metric: "Offer architecture, creative brief, and rep ready before day one.",
    what: "Internal setup, market research, offer engineering, creative brief delivery.",
    memberSees: "Nothing yet. The machine is loading.",
    ownerDoes: "Creative brief review, pricing sign-off, GM alignment call.",
  },
  {
    id: 2,
    time: "Week −16",
    name: "Engine on, day one",
    sub: "Runs through Week −5",
    desc: "Ads are live on day one of the engagement. CDL motion live. Speed-to-lead and the full nurture machine running from the very first lead.",
    metric: "$16–20 paid CPL. CDLs closing at 3.5× paid rate.",
    what: "Paid social live. CDL outreach live. CRM, rep, and AI layer running from lead 1.",
    memberSees: "Ads in feed. A text from Alex in under 3 minutes of clicking.",
    ownerDoes: "CDL motion, partnerships, events, QR drops. Daily pipeline check-ins.",
  },
  {
    id: 3,
    time: "Weeks −5 to −2",
    name: "The drop",
    sub: "Second urgency wave",
    desc: "A new membership tier drops mid-campaign to create a second urgency wave and wake the fence-sitters. Leads that have been warming for weeks suddenly have a new reason to act, or lose the window.",
    metric: "Second urgency wave. Dormant leads re-engaging.",
    what: "New tier launch. Reactivation sequences to cold leads.",
    memberSees: "A new option they haven't seen. A reason to reconsider.",
    ownerDoes: "Amplify CDL motion. Push the new tier through community channels.",
  },
  {
    id: 4,
    time: "Final 2 weeks",
    name: "The scoop-up",
    sub: "Countdown to opening",
    desc: "Countdown messaging against a hard close date, with conversion windows shaped to the concept. Leads that went cold 60 to 80 days earlier come back and buy in this window. In the sample data, the final stretch produced the single biggest week of the campaign.",
    metric: "Oldest lead closed in the final push: 83 days. Final-week buyers had been in the pipeline almost 3 weeks on average.",
    what: "Deadline messaging. Scarcity sequences. Every lead touched one final time.",
    memberSees: "Urgency. A deadline that is real. A door about to close.",
    ownerDoes: "Push walk-in traffic. Final CDL push. Watch the dashboard.",
  },
  {
    id: 5,
    time: "Opening → Day +30",
    name: "The tail",
    sub: "Full handoff window",
    desc: "Every lead pushed into the studio; walk-ins and first-class visitors convert at founding rates while the door is still open. Then full handoff: every conversation, call recording, and data point transfers to the owner's team. The opening converts the pipeline into the member roster.",
    metric: "Post-open conversion window. Warm book transferred.",
    what: "In-studio conversion push. First-class-to-founding-member window.",
    memberSees: "The physical space, finally. A chance to convert at the founders rate.",
    ownerDoes: "Receive the warm book. Every lead, call, and conversation.",
  },
];

const offers = [
  {
    id: 1,
    title: "Launch offers (week 16, day one)",
    detail: "Founding pricing enters the market on day one: the lowest rate the studio will ever offer, with perks stacked on top for founding members. As memberships sell, the rate steps up. These stay in market through the full campaign."
  },
  {
    id: 2,
    title: "Mid-campaign drops (timing varies)",
    detail: "New offers enter the market throughout the engagement. Some are planned plays from the playbook, some get deployed on judgment when the demand read calls for it: a lull in sales, a pattern of leads asking for something that does not exist yet, pacing behind target. Every drop gives reps a true, new reason to reach out to every lead in the system, including the ones who went quiet weeks ago."
  },
  {
    id: 3,
    title: "Conversion plays (situational)",
    detail: "Depending on the brand and the market, additional plays get deployed late in the campaign. One example: a low-friction intro offer purchasable straight from the ad that rolls into a founding membership, the toe in the water before the pool. The specific play differs by concept. The playbook adapts to what their members actually buy, and the late-campaign window always gets worked."
  },
  {
    id: 4,
    title: "Deadline blitz (final week)",
    detail: "Countdown messaging against a hard close date. This is where the wake-up effect shows up in the data: the blitz closed leads that were 60 to 83 days old. In the sample data, this was the highest-volume week of the entire campaign."
  },
  {
    id: 5,
    title: "Opening transition (day 0 to 30)",
    detail: "Late buyers and walk-ins convert at founding rates while the window is still open. Then the offer structure hands off to the studio's standard pricing."
  }
];

export default function Timeline() {
  const [activePhase, setActivePhase] = useState(phases[0]);
  const [activeOffer, setActiveOffer] = useState<number | null>(null);

  return (
    <section id="timeline" className="px-6 md:px-12 py-32 bg-card/20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">The campaign, week by week.</h2>
        <blockquote className="border-l-2 border-muted-foreground pl-4 text-xl italic text-muted-foreground mb-16 max-w-2xl">
          "Cash flow before the doors even open."
        </blockquote>

        <div className="mb-12 overflow-x-auto pb-6">
          <div className="flex items-start min-w-[700px] relative pt-4">
            <div className="absolute top-[18px] left-0 right-0 h-px bg-border z-0" />
            {phases.map((phase) => (
              <div
                key={phase.id}
                className="flex-1 relative z-10 flex flex-col items-center cursor-pointer group px-2"
                onClick={() => setActivePhase(phase)}
              >
                <div className={`w-5 h-5 rounded-full border-4 transition-all duration-300 mb-4 ${activePhase.id === phase.id ? 'bg-primary border-primary shadow-[0_0_15px_rgba(43,240,166,0.5)] scale-125' : 'bg-card border-muted-foreground group-hover:border-primary/50'}`} />
                <div className={`text-xs font-bold tracking-wider text-center transition-colors leading-tight mb-1 ${activePhase.id === phase.id ? 'text-primary' : 'text-muted-foreground'}`}>
                  {phase.time}
                </div>
                <div className={`text-xs text-center transition-colors leading-tight ${activePhase.id === phase.id ? 'text-foreground' : 'text-muted-foreground/60'}`}>
                  {phase.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePhase.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-xl mb-16"
          >
            <div className="flex flex-col gap-8">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8">
                <div className="flex-1 space-y-3">
                  <div className="text-xs font-bold tracking-widest uppercase text-muted-foreground">{activePhase.sub}</div>
                  <h3 className="text-3xl font-bold text-foreground">{activePhase.name}</h3>
                  <p className="text-xl text-muted-foreground leading-relaxed">{activePhase.desc}</p>
                </div>
                <div className="w-full md:w-1/3 bg-background/50 rounded-xl p-6 border border-border/50 flex flex-col justify-center shrink-0">
                  <div className="text-xs uppercase tracking-widest text-primary mb-2 font-bold">Key metric</div>
                  <div className="text-foreground font-medium">{activePhase.metric}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-border pt-8">
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-bold">What's running</div>
                  <p className="text-sm text-foreground/80 leading-relaxed">{activePhase.what}</p>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-bold">The member sees</div>
                  <p className="text-sm text-foreground/80 leading-relaxed">{activePhase.memberSees}</p>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 font-bold">The owner does</div>
                  <p className="text-sm text-foreground/80 leading-relaxed">{activePhase.ownerDoes}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 border border-border rounded-2xl p-8 bg-card/50">
          <div className="text-xs font-bold tracking-widest uppercase text-primary mb-6">Offer arc</div>
          
          <div className="flex flex-wrap gap-3 mb-6 relative">
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px bg-border/50 z-0"></div>
            {offers.map(offer => (
              <button
                key={offer.id}
                onClick={() => setActiveOffer(activeOffer === offer.id ? null : offer.id)}
                className={`relative z-10 px-4 py-2 text-sm font-medium rounded-full transition-all border ${
                  activeOffer === offer.id 
                    ? 'bg-primary text-black border-primary' 
                    : 'bg-card text-muted-foreground border-border hover:border-primary/50'
                }`}
              >
                {offer.title}
              </button>
            ))}
          </div>
          
          <AnimatePresence mode="wait">
            {activeOffer && (
              <motion.div
                key={activeOffer}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-background/80 border border-border/50 rounded-xl p-6 mt-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {offers.find(o => o.id === activeOffer)?.detail}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-xs text-muted-foreground mt-6">
            Every new offer resets the clock. A lead that ignored the first offer gets a real reason to hear from us again.
          </p>
        </div>

      </div>
    </section>
  );
}
