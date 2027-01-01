import { useState, useRef } from "react";
import PhoneUI, { Msg } from "../PhoneUI";
import { motion } from "framer-motion";

type Screen = "entry" | "thread" | "booking" | "incoming" | "call" | "member";

type Ev =
  | { t: "sms"; from: "alex" | "jordan"; text: string; urgent?: boolean }
  | { t: "missed" }
  | { t: "wait"; label: string }
  | { t: "note"; label: string }
  | { t: "screen"; name: Screen };

type Beat = {
  mc: string;
  days?: number;
  events: Ev[];
  chips: { label: string; go: string }[];
  terminal?: boolean;
};

const T1_AD = "Hey Jordan, Alex from the studio here. Founding memberships just opened at the lowest rate we will ever offer, and spots are limited. Want me to hold one for you?";
const T1_CDL = "Hey Jordan, Alex from the studio. The owner passed your info along after you stopped by at the popup today. Founding memberships just opened at the lowest rate we will ever offer. Want me to hold one for you?";
const T2 = "Jordan, founders lock this rate for life. After we open, everyone else pays more. You won't. Plus founders-only perks and first access. Be part of the original group: [link]";
const T3 = "Quick update. Founding spots are moving faster than expected and more than two thirds are gone. When the cap hits, pricing steps up and this closes for good: [link]";
const T4 = "Jordan, founding members shape what this place becomes from day one. There is something powerful about being first. We only do this once: [link]";
const T5 = "This is it. Current founding prices close this week and we will never offer this rate again! Book here or just reply and I'll reach out personally: [link]";

const BEATS: Record<string, Beat> = {
  first_ad: {
    mc: "Lead captured. Opportunity created. Round robin assigns you to Alex. From this second, Alex's name, number, and calendar follow you until you buy or the campaign ends. AI reply handling is armed around the clock.",
    events: [
      { t: "screen", name: "thread" },
      { t: "sms", from: "alex", text: T1_AD },
      { t: "screen", name: "incoming" },
    ],
    chips: [
      { label: "Answer it", go: "live1" },
      { label: "Decline", go: "declined" },
    ],
  },
  first_cdl: {
    mc: "Lead captured at the event. First touch is intentionally delayed a few hours. You're still out in the community, and we don't text into a dead moment. Round robin assigns you to Alex, and his name, number, and calendar follow you until you buy or the campaign ends.",
    events: [
      { t: "screen", name: "thread" },
      { t: "wait", label: "A few hours later" },
      { t: "sms", from: "alex", text: T1_CDL },
      { t: "screen", name: "incoming" },
    ],
    chips: [
      { label: "Answer it", go: "live1" },
      { label: "Decline", go: "declined" },
    ],
  },
  live1: {
    mc: "Hey Jordan, it's Alex, I know I am catching you off guard with a quick call. I sent you a text about the studio opening near you. I'm not going to hold you long. Quick question for you: what got you interested?",
    events: [{ t: "screen", name: "call" }],
    chips: [{ label: "Tell Alex what got you interested", go: "live2" }],
  },
  live2: {
    mc: "Alex frames the whole conversation around your answer. If the close is there on touch one, he takes it. If not, the goal is one thing: a booked call.",
    events: [],
    chips: [
      { label: "I'm ready, sign me up", go: "call" },
      { label: "Book a time to talk it through", go: "booking" },
      { label: "Not right now", go: "declined_soft" },
    ],
  },
  declined: {
    mc: "Straight to voicemail. The thread now has a text and a missed call, and the cadence keeps moving.",
    events: [
      { t: "screen", name: "thread" },
      { t: "missed" },
    ],
    chips: [
      { label: 'Reply "yes, hold one"', go: "interested" },
      { label: "Ignore it", go: "ig1" },
      { label: "Reply with a question", go: "rep1" },
    ],
  },
  declined_soft: {
    mc: "No close on touch one, no problem. The nurture keeps running and Alex already knows what you care about.",
    events: [
      { t: "screen", name: "thread" },
      { t: "note", label: "Call ended" },
    ],
    chips: [
      { label: "Ignore the next texts", go: "ig1" },
      { label: "Reply with a question", go: "rep1" },
    ],
  },
  interested: {
    mc: "A reply is the whole goal of text one. The moment the conversation is alive, the link comes out.",
    events: [
      { t: "screen", name: "thread" },
      { t: "sms", from: "jordan", text: "Yes, hold one for me" },
      { t: "sms", from: "alex", text: "Done. A quick 10 minute call gets you exact pricing and locks your rate. Grab a time here: [link]" },
    ],
    chips: [
      { label: "Book the call", go: "booking" },
      { label: "Go quiet", go: "ig1" },
    ],
  },
  rep1: {
    mc: "The AI layer caught the reply instantly and Alex took over. Every conversation routes to one human who already knows the thread.",
    events: [
      { t: "sms", from: "jordan", text: "Is this legit? What does it cost?" },
      { t: "sms", from: "alex", text: "Completely legit. Founders lock a rate that never goes up and nobody after opening will ever see it. Exact numbers depend on which membership fits you, which takes about 10 minutes on a call. Grab a slot here: [link]" },
    ],
    chips: [
      { label: "Book the call", go: "booking" },
      { label: "Go quiet", go: "ig1" },
    ],
  },
  ig1: {
    mc: "You didn't tap the link, so the next message fires. Every text in the sequence holds until you act or the clock runs out. The dials don't stop either way.",
    days: 1,
    events: [
      { t: "wait", label: "1 day later" },
      { t: "sms", from: "alex", text: T2 },
      { t: "missed" },
    ],
    chips: [
      { label: "Tap the link", go: "booking" },
      { label: "Ignore it", go: "ig2" },
      { label: "Reply with a question", go: "rep2" },
    ],
  },
  rep2: {
    mc: "Any reply, any time, exits the drip and puts Alex back in the conversation in under 3 minutes.",
    events: [
      { t: "sms", from: "jordan", text: "How long does the founders rate actually last?" },
      { t: "sms", from: "alex", text: "For life. The day we open, pricing steps up for everyone after you and never comes back down. Ten minutes on a call and I'll show you the exact numbers: [link]" },
    ],
    chips: [
      { label: "Book the call", go: "booking" },
      { label: "Go quiet", go: "ig2" },
    ],
  },
  ig2: {
    mc: "Touch three. Most leads who answer do it between touch two and four. The dials have kept coming the whole way.",
    days: 2,
    events: [
      { t: "wait", label: "2 days later" },
      { t: "sms", from: "alex", text: T3, urgent: true },
      { t: "missed" },
    ],
    chips: [
      { label: "Tap the link", go: "booking" },
      { label: "Ignore it", go: "ig3" },
      { label: "Reply with a question", go: "rep3" },
    ],
  },
  rep3: {
    mc: "Objections get an answer and the same single ask: ten minutes on the calendar.",
    events: [
      { t: "sms", from: "jordan", text: "What happens if the studio never actually opens?" },
      { t: "sms", from: "alex", text: "Fair question. The build is underway and you'll see weekly progress on the studio's own pages. Worth 10 minutes to see if it fits before spots move again: [link]" },
    ],
    chips: [
      { label: "Book the call", go: "booking" },
      { label: "Go quiet", go: "ig3" },
    ],
  },
  ig3: {
    mc: "Touch four shifts from price to identity. Different message, same single ask: book the call.",
    days: 2,
    events: [
      { t: "wait", label: "2 days later" },
      { t: "sms", from: "alex", text: T4 },
    ],
    chips: [
      { label: "Tap the link", go: "booking" },
      { label: "Ignore it", go: "ig4" },
      { label: "Reply with a question", go: "rep4" },
    ],
  },
  rep4: {
    mc: "Persistence with a personality. The thread stays human the whole way down.",
    events: [
      { t: "sms", from: "jordan", text: "Why do you keep texting me lol" },
      { t: "sms", from: "alex", text: "Because the spots are real and I'd rather you grab one than tell me in June you missed it. Either way, here's the link one more time: [link]" },
    ],
    chips: [
      { label: "Book the call", go: "booking" },
      { label: "Go quiet", go: "ig4" },
    ],
  },
  ig4: {
    mc: "Final notice. In the real data, the late campaign push closed leads that had been cold for 60 to 83 days. Nobody coasts out of this pipeline.",
    days: 2,
    events: [
      { t: "wait", label: "2 days later" },
      { t: "sms", from: "alex", text: T5 },
    ],
    chips: [
      { label: "Tap the link", go: "booking" },
      { label: 'Reply "call me"', go: "callme" },
    ],
  },
  callme: {
    mc: "A reply beats a click. Alex sees it in under 3 minutes and the call gets scheduled on the spot.",
    events: [
      { t: "sms", from: "jordan", text: "call me" },
      { t: "sms", from: "alex", text: "On it. Grab whichever time works and I'll call you then: [link]" },
    ],
    chips: [{ label: "Pick a time", go: "booking" }],
  },
  booking: {
    mc: "Every message in the sequence points at one action. This is it.",
    events: [
      { t: "screen", name: "booking" },
      { t: "note", label: "Booking link opened" },
    ],
    chips: [
      { label: "Thursday 5:30", go: "booked" },
      { label: "Friday 12:15", go: "booked" },
      { label: "Saturday 9:00", go: "booked" },
    ],
  },
  booked: {
    mc: "Booked. Three reminders from Alex's own number. This is why roughly 80% of booked calls that show turn into memberships: the reminders get them to show.",
    days: 1,
    events: [
      { t: "screen", name: "thread" },
      { t: "sms", from: "alex", text: "Locked in. It's a quick one, 10 minutes. Talk then. - Alex" },
      { t: "wait", label: "Next morning" },
      { t: "sms", from: "alex", text: "Looking forward to today, Jordan." },
      { t: "wait", label: "1 hour before" },
      { t: "sms", from: "alex", text: "See you in an hour. I'll call you sharp." },
    ],
    chips: [{ label: "Take the call", go: "call" }],
  },
  call: {
    mc: "Alex recommends one membership, built from everything you told him. One option, prescribed with confidence. A confused mind makes no decisions.",
    events: [{ t: "screen", name: "call" }],
    chips: [
      { label: "Lock it in", go: "close" },
      { label: "What are my other options?", go: "options" },
      { label: "I need to think about it", go: "nc1" },
    ],
  },
  options: {
    mc: '"There are a couple other formats, happy to walk you through them. Based on what you told me though, this is the one I\'d put you in."',
    events: [],
    chips: [
      { label: "Take the recommendation", go: "close" },
      { label: "I need to think about it", go: "nc1" },
    ],
  },
  nc1: {
    mc: "A show that doesn't close stays owned. Same-day recap, a check-in dial inside 48 hours, and the lead stays live for every offer drop that follows.",
    days: 11,
    events: [
      { t: "screen", name: "thread" },
      { t: "sms", from: "alex", text: "Great talking, Jordan. No pressure from me. Quick recap: founders rate locked for life, perks stacked, and it steps up as spots fill. I'll check in later this week." },
      { t: "wait", label: "2 days later" },
      { t: "missed" },
      { t: "wait", label: "9 days later" },
      { t: "sms", from: "alex", text: "Jordan, something new just opened up. A different way in that wasn't on the table when we talked, and it still locks founders status. Worth 5 minutes? [link]", urgent: true },
    ],
    chips: [
      { label: "See the new offer", go: "call" },
      { label: "Keep waiting", go: "nc2" },
    ],
  },
  nc2: {
    mc: "The final window. In the real data this is the mechanic that closed leads 60 to 83 days old.",
    days: 5,
    events: [
      { t: "wait", label: "Final week" },
      { t: "sms", from: "alex", text: "Last window, Jordan. Founders closes Sunday night and it does not reopen. Reply \"in\" and I'll hold your spot: [link]", urgent: true },
    ],
    chips: [{ label: 'Reply "in"', go: "replyin" }],
  },
  replyin: {
    mc: "One word is all it takes. Alex handles the rest.",
    events: [
      { t: "sms", from: "jordan", text: "in" },
      { t: "sms", from: "alex", text: "Done. You're locked, Jordan. Welcome to the founders." },
    ],
    chips: [{ label: "See your membership", go: "close" }],
  },
  close: {
    mc: "Founding member. Rate locked for life. The machine did its job.",
    events: [
      { t: "screen", name: "member" },
      { t: "note", label: "You're in." },
    ],
    chips: [],
    terminal: true,
  },
};

if (import.meta.env.DEV) {
  const errors: string[] = [];
  for (const [id, b] of Object.entries(BEATS)) {
    if (!b.terminal && b.chips.length === 0) {
      errors.push(`Beat "${id}" is non-terminal but has no chips`);
    }
    for (const c of b.chips) {
      if (!BEATS[c.go]) errors.push(`Beat "${id}" chip "${c.label}" targets unknown beat "${c.go}"`);
    }
  }
  const reachable = new Set<string>();
  const q = ["first_ad", "first_cdl"];
  while (q.length) {
    const id = q.shift()!;
    if (reachable.has(id) || !BEATS[id]) continue;
    reachable.add(id);
    for (const c of BEATS[id].chips) if (!reachable.has(c.go)) q.push(c.go);
  }
  for (const id of Object.keys(BEATS)) {
    if (!reachable.has(id)) errors.push(`Beat "${id}" is unreachable from entry`);
  }
  if (errors.length) console.error("[BeTheLead] Validation:\n" + errors.map((e) => "  " + e).join("\n"));
}

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function BeTheLead() {
  const [screen, setScreen] = useState<Screen>("entry");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [chips, setChips] = useState<{ label: string; go: string }[]>([]);
  const [mc, setMc] = useState("Select an entry path to start the simulation.");
  const [days, setDays] = useState(0);
  const [done, setDone] = useState(false);

  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearAll = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const reset = () => {
    clearAll();
    setScreen("entry");
    setMessages([]);
    setChips([]);
    setMc("Select an entry path to start the simulation.");
    setDays(0);
    setDone(false);
  };

  const go = (id: string) => {
    const b = BEATS[id];
    if (!b) return;
    clearAll();
    setChips([]);
    setMc(b.mc);
    if (b.days) setDays((d) => d + b.days!);

    let t = 200;
    for (const ev of b.events) {
      const at = t;
      if (ev.t === "sms" && ev.from === "alex") {
        later(() => setMessages((m) => [...m, { kind: "typing" }]), at);
        t += 900;
        const showAt = t;
        later(
          () =>
            setMessages((m) => [
              ...m.filter((x) => x.kind !== "typing"),
              { kind: "sms", from: "alex", text: ev.text, urgent: ev.urgent },
            ]),
          showAt
        );
      } else if (ev.t === "sms") {
        later(
          () => setMessages((m) => [...m, { kind: "sms", from: "jordan", text: ev.text }]),
          at
        );
      } else if (ev.t === "missed") {
        later(() => setMessages((m) => [...m, { kind: "call", outcome: "missed" }]), at);
      } else if (ev.t === "wait") {
        later(
          () => setMessages((m) => [...m, { kind: "chip", text: ev.label, type: "wait" }]),
          at
        );
      } else if (ev.t === "note") {
        later(() => setMessages((m) => [...m, { kind: "chip", text: ev.label }]), at);
      } else if (ev.t === "screen") {
        later(() => setScreen(ev.name), at);
      }
      t += 700;
    }
    later(() => {
      if (b.terminal) {
        setDone(true);
      } else {
        setChips(b.chips);
      }
    }, t + 200);
  };

  const textsReceived = messages.filter((m) => m.kind === "sms" && (m as any).from === "alex").length;
  const callsReceived = messages.filter((m) => m.kind === "call").length + 1;

  return (
    <section id="bethelead" className="px-5 md:px-12 py-20 md:py-28 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl leading-[1.1] text-balance tracking-tight mb-4 text-foreground">Be the lead.</h2>
          <p className="text-xl text-muted-foreground max-w-2xl">Experience the funnel as a consumer. Select an entry path.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
          <div className="w-full lg:w-[400px] shrink-0">
            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0, rotateY: -8, x: -20 }}
              whileInView={prefersReducedMotion ? {} : { opacity: 1, rotateY: 0, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ perspective: 1000 }}
            >
              <PhoneUI
                screen={screen}
                messages={messages}
                chips={chips}
                onChip={go}
                onReset={reset}
              />
            </motion.div>
          </div>

          <div className="flex-1 flex flex-col pt-8 lg:pt-20">
            <div className="text-sm font-display tabular-nums text-primary mb-4 tracking-widest uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Mission Control
            </div>
            <div className="bg-card border border-border p-6 md:p-8 rounded-2xl min-h-[200px]">
              <p className="text-xl md:text-2xl text-foreground leading-relaxed transition-all duration-500">{mc}</p>
            </div>

            {done && (
              <div className="mt-8 bg-card/50 border border-border rounded-xl p-6">
                <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-4">Run Summary</h4>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div>
                    <div className="text-3xl font-bold text-foreground">{textsReceived}</div>
                    <div className="text-sm text-muted-foreground">Texts received</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-foreground">{callsReceived}</div>
                    <div className="text-sm text-muted-foreground">Calls received</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-foreground">{days}</div>
                    <div className="text-sm text-muted-foreground">Simulated days</div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  32% of real founding members closed inside 24 hours. You took {days} {days === 1 ? "day" : "days"}. The machine waited.
                </p>
                <div className="flex gap-4">
                  <button onClick={reset} className="bg-secondary text-foreground px-6 py-3 rounded-full font-semibold hover:bg-secondary/80 transition">
                    Run it again
                  </button>
                  <button
                    onClick={() => document.getElementById("data")?.scrollIntoView({ behavior: "smooth" })}
                    className="bg-primary text-black px-6 py-3 rounded-full font-semibold hover:brightness-110 transition"
                  >
                    See the data →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
