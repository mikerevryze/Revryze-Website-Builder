import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type ChipKind = 'sms' | 'call' | 'vm' | 'email' | 'booking' | 'close' | 'offer';

function Chip({ kind, text, onClick }: { kind: ChipKind, text: string, onClick?: () => void }) {
  const isOffer = kind === 'offer';
  const isClose = kind === 'close';
  
  let className = "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-card text-foreground cursor-pointer hover:border-primary/50 transition-colors";
  if (isOffer) {
    className = "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-amber-500/20 bg-amber-500/10 text-amber-500 cursor-pointer hover:border-amber-500/50 transition-colors";
  } else if (isClose) {
    className = "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-primary/20 bg-primary/10 text-primary cursor-pointer hover:border-primary/50 transition-colors";
  }

  const Icon = () => {
    switch(kind) {
      case 'sms': return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><line x1="9" y1="10" x2="15" y2="10"></line><line x1="9" y1="14" x2="15" y2="14"></line></svg>;
      case 'call': return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
      case 'vm': return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path><circle cx="15" cy="8" r="1"></circle><circle cx="18" cy="8" r="1"></circle><circle cx="21" cy="8" r="1"></circle></svg>;
      case 'email': return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
      case 'booking': return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
      case 'close': return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
      case 'offer': return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
      default: return null;
    }
  }

  return (
    <button onClick={onClick} className={className}>
      <Icon />
      <span>{text}</span>
    </button>
  );
}

export default function NurtureAnatomy() {
  const [activeMessage, setActiveMessage] = useState<string | null>(null);

  const messages = {
    "sms1": "Hey Jordan, Alex from the studio here. Founding memberships just opened at the lowest rate we will ever offer, and spots are limited. Want me to hold one for you?",
    "sms2": "Jordan, founders lock this rate for life. After we open, everyone else pays more. You won't. Plus founders-only perks and first access. Be part of the original group: [link]",
    "sms3": "Quick update. Founding spots are moving faster than expected and more than two thirds are gone. When the cap hits, pricing steps up and this closes for good: [link]",
    "sms4": "Jordan, founding members shape what this place becomes from day one. There is something powerful about being first. We only do this once: [link]",
    "sms5": "This is it. Current founding prices close this week and we will never offer this rate again! Book here or just reply and I'll reach out personally: [link]",
    "vm": "Hey Jordan, Alex again. Shot you a text about the founders rate, it steps up as spots fill so don't sit on it too long. Text me back whenever, easiest is the link I sent.",
    "sms3_cold": "Jordan, we're putting together the final schedule before opening. Any questions I can answer?",
    "sms_cold": "Checking in one last time, Jordan. Still want to lock a spot?",
    "offer": "Jordan, you've got a short window on something we don't offer publicly. Lock it before Sunday and you qualify for founders status after we open. After Sunday both close: [link]",
    "book_confirm": "Locked in for Thursday at 5:30. It's a quick one, 10 minutes. Talk then. - Alex",
    "book_day": "Looking forward to tomorrow at 5:30, Jordan.",
    "book_hour": "See you in an hour. I'll call you at 5:30 sharp."
  };

  const handleToggle = (id: string) => {
    setActiveMessage(prev => prev === id ? null : id);
  };

  const MessagePanel = ({ id }: { id: string }) => (
    <AnimatePresence>
      {activeMessage === id && (
        <motion.div
          initial={{ opacity: 0, height: 0, marginTop: 0 }}
          animate={{ opacity: 1, height: "auto", marginTop: 12 }}
          exit={{ opacity: 0, height: 0, marginTop: 0 }}
          className="overflow-hidden"
        >
          <div className="bg-[#222] text-white rounded-2xl rounded-tl-sm p-4 text-sm w-fit max-w-xl">
            {messages[id as keyof typeof messages]}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section id="nurture" className="px-6 md:px-12 py-32 bg-background border-y border-border/50">
      <div className="max-w-4xl mx-auto">
        <div className="mb-20">
          <p className="text-xs font-bold tracking-widest uppercase text-primary mb-4">The life of a lead</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            From first text to founding member, including the leads that take 80 days to say yes.
          </h2>
        </div>

        <div className="relative border-l-2 border-border ml-16 pl-8 pb-12 space-y-16">
          
          {/* Phase 1 */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -16 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0 }}
            className="relative"
          >
            <div className="absolute -left-[41px] top-1.5 w-3 h-3 rounded-full bg-border" />
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="w-32 shrink-0">
                <div className="text-sm font-bold text-foreground">Day 1</div>
                <div className="text-xs text-muted-foreground mt-1">The first hour and the first day</div>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2">
                  <Chip kind="sms" text="SMS" onClick={() => handleToggle('sms1')} />
                  <Chip kind="call" text="Call" />
                  <Chip kind="call" text="Call" />
                </div>
                <MessagePanel id="sms1" />
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  Text and dial inside the first minute. A second dial before day one ends.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Phase 2 */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -16 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0 }}
            className="relative"
          >
            <div className="absolute -left-[41px] top-1.5 w-3 h-3 rounded-full bg-border" />
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="w-32 shrink-0">
                <div className="text-sm font-bold text-foreground">Days 2 to 14</div>
                <div className="text-xs text-muted-foreground mt-1">The active nurture</div>
              </div>
              <div className="flex-1">
                <div className="space-y-3">
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[10px] text-muted-foreground/60 uppercase mr-2 w-10">Day 2</span>
                    <Chip kind="call" text="Call" />
                    <Chip kind="call" text="Call" />
                    <Chip kind="sms" text="SMS" onClick={() => handleToggle('sms2')} />
                  </div>
                  <MessagePanel id="sms2" />
                  
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[10px] text-muted-foreground/60 uppercase mr-2 w-10">Day 4</span>
                    <Chip kind="call" text="Call" />
                    <Chip kind="vm" text="Voicemail" onClick={() => handleToggle('vm')} />
                  </div>
                  <MessagePanel id="vm" />

                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[10px] text-muted-foreground/60 uppercase mr-2 w-10">Day 5</span>
                    <Chip kind="sms" text="SMS" onClick={() => handleToggle('sms3')} />
                  </div>
                  <MessagePanel id="sms3" />

                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[10px] text-muted-foreground/60 uppercase mr-2 w-10">Day 6</span>
                    <Chip kind="call" text="Call" />
                  </div>

                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[10px] text-muted-foreground/60 uppercase mr-2 w-10">Day 8</span>
                    <Chip kind="call" text="Call" />
                    <Chip kind="vm" text="Voicemail" onClick={() => handleToggle('vm')} />
                    <Chip kind="sms" text="SMS" onClick={() => handleToggle('sms4')} />
                  </div>
                  <MessagePanel id="sms4" />

                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[10px] text-muted-foreground/60 uppercase mr-2 w-10">Day 10</span>
                    <Chip kind="call" text="Call" />
                  </div>

                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[10px] text-muted-foreground/60 uppercase mr-2 w-10">Day 12</span>
                    <Chip kind="call" text="Call" />
                    <Chip kind="vm" text="Voicemail" onClick={() => handleToggle('vm')} />
                    <Chip kind="sms" text="SMS" onClick={() => handleToggle('sms5')} />
                  </div>
                  <MessagePanel id="sms5" />

                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[10px] text-muted-foreground/60 uppercase mr-2 w-10">Day 14</span>
                    <Chip kind="call" text="Call" />
                  </div>
                </div>

                <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
                  Two dials on day one, two on day two, then a dial every other day through day 14, with texts and voicemail drops mixed in the whole way. Messages escalate only when the lead does not act. Clicking the calendar link at any point exits the drip and books the call.
                </p>

                <div className="flex items-center gap-2 mt-4">
                  <div className="w-8 h-px bg-primary" />
                  <svg width="8" height="12" viewBox="0 0 8 12"><path d="M0 0 L8 6 L0 12" fill="none" stroke="#2BF0A6" strokeWidth="1.5"/></svg>
                  <span className="text-xs text-primary font-medium">Clicked at any point: booking (skip to Phase 5)</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Phase 3 */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -16 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0 }}
            className="relative"
          >
            <div className="absolute -left-[41px] top-1.5 w-3 h-3 rounded-full bg-border" />
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="w-32 shrink-0">
                <div className="text-sm font-bold text-foreground">Day 14+</div>
                <div className="text-xs text-muted-foreground mt-1">Cold nurture</div>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2">
                  <Chip kind="sms" text="SMS" onClick={() => handleToggle('sms3_cold')} />
                  <Chip kind="email" text="Email" />
                  <Chip kind="sms" text="SMS" onClick={() => handleToggle('sms_cold')} />
                </div>
                <MessagePanel id="sms3_cold" />
                <MessagePanel id="sms_cold" />
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  After 14 days without a booking, the lead moves to a cold nurture. Lower frequency, still alive, still owned by the same rep.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Phase 4 */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -16 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0 }}
            className="relative"
          >
            <div className="absolute -left-[41px] top-1.5 w-3 h-3 rounded-full bg-border" />
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="w-32 shrink-0">
                <div className="text-sm font-bold text-foreground">Throughout</div>
                <div className="text-xs text-muted-foreground mt-1">Offer drops and scoop-ups</div>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2">
                  <Chip kind="offer" text="Offer drop" onClick={() => handleToggle('offer')} />
                </div>
                <MessagePanel id="offer" />
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  Every new offer re-enters the entire pipeline, cold leads included. This is what wakes up 60 and 80 day old leads in the final weeks.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Phase 5 */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: -16 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0 }}
            className="relative"
          >
            <div className="absolute -left-[41px] top-1.5 w-3 h-3 rounded-full bg-primary" />
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="w-32 shrink-0">
                <div className="text-sm font-bold text-primary">Booking</div>
                <div className="text-xs text-muted-foreground mt-1">Booking and close</div>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2">
                  <Chip kind="sms" text="Confirm" onClick={() => handleToggle('book_confirm')} />
                  <Chip kind="sms" text="Day before" onClick={() => handleToggle('book_day')} />
                  <Chip kind="sms" text="Hour before" onClick={() => handleToggle('book_hour')} />
                  <Chip kind="call" text="Call" />
                  <Chip kind="close" text="Close" />
                </div>
                <MessagePanel id="book_confirm" />
                <MessagePanel id="book_day" />
                <MessagePanel id="book_hour" />
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  Three reminders from the rep's own number, then the call. About 80% of shows close. A show that doesn't close gets a same-day recap text and a 48-hour follow-up dial, and stays live for every offer drop.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
