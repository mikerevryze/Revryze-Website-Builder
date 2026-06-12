import React, { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const MINT = "#2BF0A6";
const BONE = "#F4F6F4";
const SLATE = "#8FA39A";
const CARBON = "#101513";
const INK = "#060807";
const BORDER = "#1c2821";
const RED = "#ef4444";
const AMBER = "#F0B429";

/* ─── THE RAIL ─── */
function TheRail() {
  const [fill, setFill] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      setFill(maxScroll > 0 ? Math.min(1, scrollTop / maxScroll) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed left-6 top-0 bottom-0 z-30 hidden md:flex flex-col items-center pointer-events-none"
      style={{ width: 2 }}
    >
      <div className="flex-1 w-full" style={{ backgroundColor: BORDER }} />
      <div
        className="absolute top-0 w-full origin-top"
        style={{
          height: `${fill * 100}%`,
          backgroundColor: MINT,
          boxShadow: `0 0 8px 2px ${MINT}88`,
        }}
      />
      <div
        className="absolute w-3 h-3 rounded-full"
        style={{
          top: `calc(${fill * 100}% - 6px)`,
          backgroundColor: MINT,
          boxShadow: `0 0 12px 4px ${MINT}`,
          animation: "rail-pulse 2s ease-in-out infinite",
        }}
      />
    </div>
  );
}

/* ─── STAT CHIP ─── */
function StatChip({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-2xl px-6 py-4 border" style={{ backgroundColor: CARBON, borderColor: BORDER }}>
      <div className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: SLATE }}>
        {label}
      </div>
      <div
        className="font-mono text-3xl font-bold"
        style={{ color: accent ? MINT : BONE, fontVariantNumeric: "tabular-nums" }}
      >
        {value}
      </div>
    </div>
  );
}

/* ─── FUNNEL VISUALIZATION ─── */
const funnelStages = [
  {
    id: "leads",
    label: "Leads captured",
    count: "2,400",
    pct: "100%",
    widthPct: "100%",
    detail:
      "Meta ads targeting owner-adjacent audiences in a 15-mile radius. Cost per lead: $10–$20. Landing page converts at 18–24%. Volume is the raw input to the machine.",
  },
  {
    id: "engaged",
    label: "Engaged conversations",
    count: "960",
    pct: "40%",
    widthPct: "80%",
    detail:
      "Within 60 seconds of form submission, the AI-assisted SMS fires a personalized reply. Speed-to-lead determines whether you get a conversation at all.",
  },
  {
    id: "booked",
    label: "Booked calls",
    count: "480",
    pct: "20%",
    widthPct: "60%",
    detail:
      "The Revryze phone team converts text conversations into scheduled calls. Scripts are engineered for commitment. The call is the path to membership.",
  },
  {
    id: "showed",
    label: "Showed",
    count: "336",
    pct: "14%",
    widthPct: "44%",
    detail:
      "Confirmation sequences, day-before reminders, and same-day texts keep show rates above 70%. Every missed show triggers a re-book sequence.",
  },
  {
    id: "members",
    label: "Founding members",
    count: "252",
    pct: "10.5%",
    widthPct: "30%",
    detail:
      "Phone sales using the Revryze founding-member script. Close rate 10–15%. Urgency is real — founding tiers are capped. No high-pressure tactics needed.",
  },
];

function FunnelViz() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="flex flex-col md:flex-row gap-10 items-start max-w-4xl mx-auto">
      {/* Funnel shape */}
      <div className="flex-shrink-0 w-full md:w-72">
        <div className="flex flex-col gap-1.5 items-center">
          {funnelStages.map((stage, i) => {
            const isActive = active === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => setActive(isActive ? null : stage.id)}
                className="transition-all duration-200 w-full flex justify-center"
                style={{ paddingLeft: `calc((100% - ${stage.widthPct}) / 2)`, paddingRight: `calc((100% - ${stage.widthPct}) / 2)` }}
              >
                <div
                  className="w-full h-14 flex items-center justify-between px-4 rounded transition-all duration-200"
                  style={{
                    backgroundColor: isActive ? MINT : CARBON,
                    border: `1px solid ${isActive ? MINT : BORDER}`,
                    boxShadow: isActive ? `0 0 16px 2px ${MINT}44` : undefined,
                    width: stage.widthPct,
                  }}
                >
                  <span
                    className="text-xs font-bold tracking-wide truncate"
                    style={{ color: isActive ? INK : SLATE }}
                  >
                    {stage.label}
                  </span>
                  <span
                    className="font-mono text-sm font-bold ml-2 flex-shrink-0"
                    style={{ color: isActive ? INK : BONE }}
                  >
                    {stage.pct}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        <div className="text-center mt-4 text-xs font-mono" style={{ color: SLATE }}>
          Tap a stage to expand
        </div>
      </div>

      {/* Detail panel */}
      <div className="flex-1 min-h-[200px]">
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl p-8 border"
              style={{ backgroundColor: CARBON, borderColor: BORDER }}
            >
              {funnelStages.filter((s) => s.id === active).map((s) => (
                <div key={s.id}>
                  <div
                    className="font-mono text-6xl font-bold mb-2"
                    style={{ color: MINT, fontVariantNumeric: "tabular-nums" }}
                  >
                    {s.count}
                  </div>
                  <div className="font-bold text-xl mb-4" style={{ color: BONE }}>
                    {s.label}
                  </div>
                  <p className="leading-relaxed" style={{ color: SLATE }}>
                    {s.detail}
                  </p>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl p-8 border h-full flex items-center justify-center"
              style={{ backgroundColor: CARBON, borderColor: BORDER }}
            >
              <p className="text-center font-mono text-sm" style={{ color: SLATE }}>
                Select a funnel stage to see what happens there.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── PHONE SIMULATION ─── */
type PhoneBeat =
  | "start"
  | "d1_ring"
  | "d1_answer"
  | "d1_voicemail"
  | "d1_rest"
  | "d2"
  | "d4_14"
  | "closed"
  | "lost";

interface BeatNode {
  id: PhoneBeat;
  side: "agent" | "lead" | "system";
  text: string;
  choices?: { label: string; next: PhoneBeat }[];
}

const beatNodes: Record<PhoneBeat, BeatNode> = {
  start: {
    id: "start",
    side: "system",
    text: "Lead submits form at 2:12pm. Our system fires an SMS in 47 seconds.",
    choices: [{ label: "Day 1, minute 1 — first call", next: "d1_ring" }],
  },
  d1_ring: {
    id: "d1_ring",
    side: "agent",
    text: "📞 Calling...",
    choices: [
      { label: "They answer", next: "d1_answer" },
      { label: "Goes to voicemail", next: "d1_voicemail" },
    ],
  },
  d1_answer: {
    id: "d1_answer",
    side: "agent",
    text: '"Hey, this is Marcus from Revryze — reaching out because you just signed up for info on the new Beem location in Brentwood. You interested in locking in a founding-member spot before it fills?"',
    choices: [{ label: "They say yes — tell me more", next: "d1_rest" }],
  },
  d1_voicemail: {
    id: "d1_voicemail",
    side: "agent",
    text: "Leave a concise 15-second voicemail. Immediately fire SMS: \"Hey [Name] — Marcus from Revryze. You signed up for info on the new Beem in Brentwood. Reply YES and I'll send founding member details.\"",
    choices: [{ label: "Proceed to Day 1 follow-up", next: "d1_rest" }],
  },
  d1_rest: {
    id: "d1_rest",
    side: "system",
    text: "Hours 2–8: Two more SMS touchpoints. Provide social proof. Clear next step. No hard sell.",
    choices: [{ label: "Day 2: follow-up call", next: "d2" }],
  },
  d2: {
    id: "d2",
    side: "agent",
    text: '"Hey [Name] — Marcus again. We spoke yesterday about the founding-member offer. Spots are moving. Do you have 8 minutes today to go over the details?"',
    choices: [
      { label: "They book a call", next: "closed" },
      { label: "Not ready yet", next: "d4_14" },
    ],
  },
  d4_14: {
    id: "d4_14",
    side: "system",
    text: "Days 4–14: Automated nurture. Scarcity updates, testimonials, and a final \"founding-member pricing closes soon\" message. Every touchpoint logged in CRM.",
    choices: [
      { label: "They re-engage and book", next: "closed" },
      { label: "Unsubscribed — lost", next: "lost" },
    ],
  },
  closed: {
    id: "closed",
    side: "system",
    text: "CLOSED. Founding member signed. Card on file. Welcome email triggered. CRM tagged. The machine moves to the next lead.",
    choices: [],
  },
  lost: {
    id: "lost",
    side: "system",
    text: "Lead marked LOST. Removed from active sequence. Recycled into 90-day re-engagement — some come back when opening day gets close.",
    choices: [],
  },
};

function PhoneSimulation() {
  const [history, setHistory] = useState<BeatNode[]>([beatNodes.start]);
  const [current, setCurrent] = useState<BeatNode>(beatNodes.start);
  const endRef = useRef<HTMLDivElement>(null);

  const advance = (next: PhoneBeat) => {
    const nextBeat = beatNodes[next];
    setHistory((prev) => [...prev, nextBeat]);
    setCurrent(nextBeat);
  };

  const reset = () => {
    setHistory([beatNodes.start]);
    setCurrent(beatNodes.start);
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history]);

  const isDone = current.id === "closed" || current.id === "lost";

  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
      {/* Phone */}
      <div className="flex justify-center">
        <div
          className="relative flex flex-col overflow-hidden"
          style={{
            width: 280,
            height: 520,
            backgroundColor: INK,
            border: `4px solid ${BORDER}`,
            borderRadius: "2.5rem",
            boxShadow: "0 0 40px rgba(0,0,0,0.6)",
          }}
        >
          <div className="h-8 flex items-center justify-center pt-2" style={{ backgroundColor: "#000" }}>
            <div className="w-20 h-1.5 rounded-full" style={{ backgroundColor: "#222" }} />
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3" style={{ scrollbarWidth: "none" }}>
            {history.map((beat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex ${beat.side === "agent" ? "justify-start" : beat.side === "system" ? "justify-center" : "justify-end"}`}
              >
                {beat.side === "system" ? (
                  <div
                    className="text-center px-3 py-1 rounded-full text-xs"
                    style={{ backgroundColor: BORDER, color: SLATE, maxWidth: "90%" }}
                  >
                    {beat.text.length > 80 ? beat.text.slice(0, 80) + "…" : beat.text}
                  </div>
                ) : (
                  <div
                    className="max-w-[85%] text-xs leading-relaxed px-3 py-2"
                    style={{
                      backgroundColor: beat.side === "agent" ? CARBON : MINT,
                      color: beat.side === "agent" ? BONE : INK,
                      borderRadius: beat.side === "agent" ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
                    }}
                  >
                    {beat.text}
                  </div>
                )}
              </motion.div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="h-6 flex items-center justify-center" style={{ backgroundColor: "#000" }}>
            <div className="w-24 h-1 rounded-full" style={{ backgroundColor: "#333" }} />
          </div>
        </div>
      </div>

      {/* Mission control */}
      <div className="space-y-6">
        <div>
          <div className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: SLATE }}>
            Current beat
          </div>
          <h3
            className="text-2xl font-bold mb-3"
            style={{ fontFamily: "var(--app-font-display)", color: BONE }}
          >
            {current.id === "closed" ? "Closed." : current.id === "lost" ? "Lost." : `Stage: ${current.id.replace(/_/g, " ")}`}
          </h3>
          <p className="leading-relaxed" style={{ color: SLATE }}>
            {current.text}
          </p>
        </div>

        {!isDone && current.choices && current.choices.length > 0 && (
          <div className="space-y-3">
            <div className="text-xs font-bold tracking-widest uppercase" style={{ color: SLATE }}>
              What happens next?
            </div>
            {current.choices.map((choice) => (
              <button
                key={choice.next}
                onClick={() => advance(choice.next)}
                className="w-full text-left px-5 py-4 rounded-xl border font-semibold transition-all active:scale-[0.98]"
                style={{ backgroundColor: CARBON, borderColor: BORDER, color: BONE }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = MINT; e.currentTarget.style.color = MINT; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = BORDER; e.currentTarget.style.color = BONE; }}
              >
                {choice.label} →
              </button>
            ))}
          </div>
        )}

        {isDone && (
          <div className="space-y-4">
            <div
              className="rounded-2xl p-6 border"
              style={{
                backgroundColor: current.id === "closed" ? `${MINT}10` : `${RED}10`,
                borderColor: current.id === "closed" ? MINT : RED,
              }}
            >
              <div
                className="font-mono text-4xl font-bold mb-2"
                style={{ color: current.id === "closed" ? MINT : RED }}
              >
                {current.id === "closed" ? "CLOSED." : "LOST."}
              </div>
              <p className="text-sm" style={{ color: SLATE }}>
                {current.text}
              </p>
            </div>
            <Button
              onClick={reset}
              variant="outline"
              className="w-full rounded-full active:scale-[0.98] transition-transform"
              style={{ borderColor: BORDER, color: BONE, backgroundColor: "transparent" }}
            >
              Run again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── AUDIO PLAYER ─── */
function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) { audioRef.current.pause(); setPlaying(false); }
    else { audioRef.current.play().catch(() => setError(true)); setPlaying(true); }
  };

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="rounded-2xl p-6 border max-w-lg" style={{ backgroundColor: CARBON, borderColor: BORDER }}>
      <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: SLATE }}>
        Real call — sample slice from a live prelaunch
      </div>

      {error ? (
        <p className="text-sm" style={{ color: SLATE }}>
          Audio unavailable. Drop{" "}
          <code style={{ color: MINT }}>real-call.wav</code> in{" "}
          <code style={{ color: MINT }}>artifacts/revryze/public/</code> to enable playback.
        </p>
      ) : (
        <>
          <audio
            ref={audioRef}
            src="/real-call.wav"
            onTimeUpdate={() => {
              if (audioRef.current)
                setProgress((audioRef.current.currentTime / (audioRef.current.duration || 1)) * 100);
            }}
            onLoadedMetadata={() => { if (audioRef.current) setDuration(audioRef.current.duration); }}
            onEnded={() => setPlaying(false)}
            onError={() => setError(true)}
          />

          <div className="flex items-center gap-4">
            <button
              onClick={toggle}
              className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-transform active:scale-90"
              style={{ backgroundColor: MINT, color: INK }}
            >
              {playing ? (
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            <div className="flex-1">
              <div
                className="w-full h-2 rounded-full overflow-hidden mb-1 cursor-pointer"
                style={{ backgroundColor: BORDER }}
                onClick={(e) => {
                  if (!audioRef.current) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = (e.clientX - rect.left) / rect.width;
                  audioRef.current.currentTime = pct * (audioRef.current.duration || 0);
                }}
              >
                <div
                  className="h-full rounded-full"
                  style={{ width: `${progress}%`, backgroundColor: MINT }}
                />
              </div>
              <div className="flex justify-between text-xs font-mono" style={{ color: SLATE }}>
                <span>{fmt((progress / 100) * duration)}</span>
                <span>{fmt(duration)}</span>
              </div>
            </div>
          </div>

          <p className="text-xs mt-3" style={{ color: SLATE }}>
            Names and identifying details omitted.
          </p>
        </>
      )}
    </div>
  );
}

/* ─── CHART DATA ─── */
const timeToCloseData = [
  { day: "Day 1", pct: 28 },
  { day: "Day 2", pct: 42 },
  { day: "Day 3", pct: 19 },
  { day: "Day 4–7", pct: 31 },
  { day: "Day 8–14", pct: 16 },
  { day: "Day 15+", pct: 9 },
];

const weeklyClosedData = [
  { week: "W1", closed: 18 },
  { week: "W2", closed: 27 },
  { week: "W3", closed: 34 },
  { week: "W4", closed: 41 },
  { week: "W5", closed: 38 },
  { week: "W6", closed: 43 },
  { week: "W7", closed: 29 },
  { week: "W8", closed: 52 },
  { week: "W9", closed: 48 },
  { week: "W10", closed: 44 },
  { week: "W11", closed: 61 },
  { week: "W12", closed: 39 },
  { week: "W13", closed: 72 },
];

/* ─── SECTION HEADER ─── */
function SectionHeader({ n }: { n: number }) {
  return (
    <div className="text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-3" style={{ color: SLATE }}>
      <span className="w-8 h-px" style={{ backgroundColor: MINT, display: "inline-block" }} />
      Section {n}
    </div>
  );
}

/* ─── PAGE ─── */
export default function Funnel() {
  useSEO(
    "Inside the funnel | Revryze",
    "See exactly how Revryze engineers prelaunch revenue — the ads, the phone calls, the close rate, and the guarantee."
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <TheRail />
      <Layout>
        <div className="md:pl-10">

          {/* ── S1: HERO ── */}
          <section
            className="pt-24 pb-32 border-b relative overflow-hidden"
            style={{ backgroundColor: INK, borderColor: BORDER }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: `radial-gradient(ellipse 50% 60% at 80% 50%, rgba(43,240,166,0.05) 0%, transparent 70%)` }}
            />
            <div className="container mx-auto px-4 md:px-6 relative z-10">
              <div className="max-w-4xl">
                <div className="text-xs font-bold tracking-widest uppercase mb-8 flex items-center gap-3" style={{ color: SLATE }}>
                  <span className="w-8 h-px" style={{ backgroundColor: MINT, display: "inline-block" }} />
                  Inside the funnel
                </div>

                <h1
                  className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-8"
                  style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                >
                  Your studio opens in 16 weeks. Your revenue starts today.
                </h1>

                <p className="text-xl md:text-2xl mb-12 max-w-2xl" style={{ color: SLATE }}>
                  This page shows exactly how we acquire founding members — the ads, the calls, the close rate, and the math behind the guarantee.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                  <StatChip label="Avg founding members" value="170–300" accent />
                  <StatChip label="Speed to first contact" value="&lt;60s" />
                  <StatChip label="Median close window" value="3.5 days" />
                  <StatChip label="CPL on Meta" value="$10–$20" />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/apply">
                    <Button
                      size="lg"
                      className="h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                      style={{ backgroundColor: MINT, color: INK }}
                    >
                      Apply to work with us
                    </Button>
                  </Link>
                  <Link href="/simulator">
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-14 px-8 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                      style={{ borderColor: BORDER, color: BONE, backgroundColor: "transparent" }}
                    >
                      Play the simulator
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ── S2: THE MACHINE ── */}
          <section className="py-24 border-b" style={{ backgroundColor: CARBON, borderColor: BORDER }}>
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-5xl mx-auto">
                <SectionHeader n={1} />
                <h2
                  className="text-4xl md:text-5xl font-bold mb-6"
                  style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                >
                  Two intake channels. One machine.
                </h2>
                <p className="text-lg mb-16 max-w-2xl" style={{ color: SLATE }}>
                  Leads enter through two proven channels. Everything downstream is engineered — the offer, the timing, the script, the follow-up cadence.
                </p>

                <div className="grid md:grid-cols-3 gap-6 items-center mb-16">
                  <div
                    className="rounded-2xl p-8 border transition-all duration-200 hover:-translate-y-1"
                    style={{ backgroundColor: INK, borderColor: BORDER }}
                  >
                    <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: MINT }}>
                      Channel A
                    </div>
                    <h3
                      className="text-2xl font-bold mb-3"
                      style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                    >
                      Paid social
                    </h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: SLATE }}>
                      Meta campaigns targeting owner-adjacent demographics within a tight geographic radius. Retargeting layers added by week 4.
                    </p>
                    <ul className="space-y-2 text-sm">
                      {["CPL: $10–$20", "LP conversion: 18–24%", "Audience: 30–55, income $75K+"].map((s) => (
                        <li key={s} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: MINT }} />
                          <span style={{ color: SLATE }}>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col items-center gap-3 py-4">
                    <div className="text-xl" style={{ color: SLATE }}>→</div>
                    <div
                      className="rounded-full px-4 py-2 text-xs font-bold tracking-widest uppercase text-center"
                      style={{ backgroundColor: `${MINT}18`, color: MINT }}
                    >
                      Revryze machine
                    </div>
                    <div className="text-xl" style={{ color: SLATE }}>→</div>
                  </div>

                  <div
                    className="rounded-2xl p-8 border transition-all duration-200 hover:-translate-y-1"
                    style={{ backgroundColor: INK, borderColor: BORDER }}
                  >
                    <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: MINT }}>
                      Channel B
                    </div>
                    <h3
                      className="text-2xl font-bold mb-3"
                      style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                    >
                      CDL lists
                    </h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: SLATE }}>
                      Commercial driver license lists for the local market. Outbound SMS and calling to households fitting the ideal-member profile.
                    </p>
                    <ul className="space-y-2 text-sm">
                      {["Reach: 5K–20K households", "Direct, non-ad media", "Layered with zip-code modeling"].map((s) => (
                        <li key={s} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: MINT }} />
                          <span style={{ color: SLATE }}>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl p-6 border" style={{ backgroundColor: INK, borderColor: BORDER }}>
                  <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                    <div
                      className="flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase"
                      style={{ backgroundColor: `${AMBER}18`, color: AMBER }}
                    >
                      Key timing
                    </div>
                    <p style={{ color: SLATE }}>
                      <span style={{ color: BONE, fontWeight: 700 }}>Weeks 1–3 are onboarding, not campaign weeks.</span>{" "}
                      Offer architecture, CRM setup, creative intake, and phone provisioning happen before campaign day one. When the clock starts, leads are already flowing.
                    </p>
                  </div>
                </div>

                <div className="mt-10 flex items-start gap-4 pt-8" style={{ borderTop: `1px solid ${BORDER}` }}>
                  <img
                    src="/mike-prince.jpg"
                    alt="Mike Prince"
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    style={{ border: `1.5px solid ${BORDER}`, objectPosition: "50% 10%" }}
                  />
                  <blockquote className="text-lg italic leading-relaxed" style={{ color: BONE }}>
                    "Nothing matters more to cash flow than the opening."
                    <span className="block text-sm not-italic mt-2 font-semibold" style={{ color: SLATE }}>
                      — Mike Prince, Founder of Revryze
                    </span>
                  </blockquote>
                </div>
              </div>
            </div>
          </section>

          {/* ── S3: FUNNEL QUANTIFIED ── */}
          <section className="py-24 border-b" style={{ borderColor: BORDER }}>
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-5xl mx-auto">
                <SectionHeader n={2} />
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4"
                  style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                >
                  The funnel, quantified.
                </h2>
                <p className="text-lg mb-16 max-w-2xl" style={{ color: SLATE }}>
                  Typical numbers from a single Revryze prelaunch. Every stage is engineered. Tap a band to see what happens there.
                </p>

                <FunnelViz />

                <p className="text-xs text-center mt-8 font-mono" style={{ color: SLATE }}>
                  Sample data from a single client account — composite across multiple simultaneous prelaunches.
                </p>
              </div>
            </div>
          </section>

          {/* ── S4: BE THE LEAD ── */}
          <section className="py-24 border-b" style={{ backgroundColor: CARBON, borderColor: BORDER }}>
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-5xl mx-auto">
                <SectionHeader n={3} />
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4"
                  style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                >
                  Be the lead.
                </h2>
                <p className="text-lg mb-16 max-w-2xl" style={{ color: SLATE }}>
                  Walk through the exact sequence a prospect experiences — from form submission to close. Every touchpoint timed and logged.
                </p>

                <PhoneSimulation />
              </div>
            </div>
          </section>

          {/* ── S5: THE DATA ── */}
          <section className="py-24 border-b" style={{ borderColor: BORDER }}>
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-5xl mx-auto">
                <SectionHeader n={4} />
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4"
                  style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                >
                  The data.
                </h2>
                <p className="text-lg mb-4 max-w-2xl" style={{ color: SLATE }}>
                  Zoom into one 13-week window of one client account: four simultaneous prelaunches, 394 founding members closed.
                </p>
                <p className="font-semibold mb-2" style={{ color: BONE }}>
                  This is one slice of one engagement, not a career total.
                </p>
                <p className="text-xs font-mono mb-12" style={{ color: SLATE }}>
                  Per-opening average: 250–300 members. Multi-market simultaneity compounds results. Sample slice from live prelaunches.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                  <StatChip label="Total closed-won" value="394" accent />
                  <StatChip label="Avg CPL" value="$12.40" />
                  <StatChip label="Avg days to close" value="3.5" />
                  <StatChip label="Close rate" value="10.5%" />
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                  <div className="rounded-3xl p-6 border" style={{ backgroundColor: CARBON, borderColor: BORDER }}>
                    <div className="text-xs font-bold tracking-widest uppercase mb-6" style={{ color: SLATE }}>
                      Weekly closed-won (13 weeks)
                    </div>
                    <div className="h-52">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyClosedData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={BORDER} vertical={false} />
                          <XAxis dataKey="week" stroke={SLATE} axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                          <YAxis stroke={SLATE} axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                          <Tooltip
                            cursor={{ fill: `${MINT}10` }}
                            contentStyle={{ backgroundColor: CARBON, borderColor: BORDER, color: BONE, fontFamily: "monospace", fontSize: 12 }}
                            formatter={(val: number) => [val, "Closed-won"]}
                          />
                          <Bar dataKey="closed" radius={[3, 3, 0, 0]}>
                            {weeklyClosedData.map((_, i) => (
                              <Cell key={i} fill={MINT} opacity={0.5 + (i / weeklyClosedData.length) * 0.5} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-3xl p-6 border" style={{ backgroundColor: CARBON, borderColor: BORDER }}>
                    <div className="text-xs font-bold tracking-widest uppercase mb-6" style={{ color: SLATE }}>
                      Time-to-close distribution
                    </div>
                    <div className="h-52">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={timeToCloseData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={BORDER} vertical={false} />
                          <XAxis dataKey="day" stroke={SLATE} axisLine={false} tickLine={false} tick={{ fontSize: 9 }} />
                          <YAxis stroke={SLATE} axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                          <Tooltip
                            cursor={{ fill: `${MINT}10` }}
                            contentStyle={{ backgroundColor: CARBON, borderColor: BORDER, color: BONE, fontFamily: "monospace", fontSize: 12 }}
                            formatter={(val: number) => [`${val}%`, "% of closes"]}
                          />
                          <Bar dataKey="pct" fill={MINT} opacity={0.8} radius={[3, 3, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="text-xs mt-3 font-mono text-center" style={{ color: SLATE }}>
                      70% of closes happen within 3 days of first contact
                    </p>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold tracking-widest uppercase mb-4 flex items-center gap-3" style={{ color: SLATE }}>
                    <span className="w-4 h-px" style={{ backgroundColor: MINT, display: "inline-block" }} />
                    Hear a real call
                  </div>
                  <AudioPlayer />
                </div>
              </div>
            </div>
          </section>

          {/* ── S6: HANDOFF AND GUARANTEE ── */}
          <section className="py-24 border-b" style={{ backgroundColor: CARBON, borderColor: BORDER }}>
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-5xl mx-auto">
                <SectionHeader n={5} />
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4"
                  style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                >
                  Opening day. And after.
                </h2>
                <p className="text-lg mb-16 max-w-2xl" style={{ color: SLATE }}>
                  The campaign doesn't end when the doors open. Members are handed off with full CRM history. We remain active through day 30.
                </p>

                <div className="grid md:grid-cols-3 gap-6 mb-16">
                  {[
                    { title: "CRM handoff", body: "Every member record is fully populated — call logs, SMS history, notes, and the offer accepted. Your team takes over a warm, documented relationship." },
                    { title: "Day 30 support", body: "We remain active for 30 days post-open. Check-in calls on at-risk members. Reactivation for no-shows. Conversion follow-up for late leads." },
                    { title: "The guarantee", body: "If we don't hit your agreed founding-member target by opening day, we keep running the campaign at no additional cost until we do." },
                  ].map((card) => (
                    <div
                      key={card.title}
                      className="rounded-2xl p-8 border transition-all duration-200 hover:-translate-y-1"
                      style={{ backgroundColor: INK, borderColor: BORDER }}
                    >
                      <div className="w-2 h-2 rounded-full mb-6" style={{ backgroundColor: MINT }} />
                      <h3
                        className="text-xl font-bold mb-3"
                        style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                      >
                        {card.title}
                      </h3>
                      <p className="leading-relaxed" style={{ color: SLATE }}>{card.body}</p>
                    </div>
                  ))}
                </div>

                <div
                  className="rounded-3xl p-10 border text-center"
                  style={{ backgroundColor: INK, borderColor: MINT, boxShadow: `0 0 40px rgba(43,240,166,0.08)` }}
                >
                  <div className="text-xs font-bold tracking-widest uppercase mb-6" style={{ color: MINT }}>
                    The guarantee
                  </div>
                  <p
                    className="text-3xl md:text-4xl font-bold mb-4"
                    style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                  >
                    "We guarantee membership counts at opening."
                  </p>
                  <p style={{ color: SLATE }}>
                    Flat fee. No retainer. No percentage of ad spend. We win when you open full.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ── S6a: CAMPAIGN TIMELINE ── */}
          <section className="py-24 border-b" style={{ borderColor: BORDER }}>
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-5xl mx-auto">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-8"
                  style={{ backgroundColor: `${AMBER}14`, color: AMBER, border: `1px solid ${AMBER}30` }}
                >
                  Campaign timeline
                </div>
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4"
                  style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                >
                  What the 16 weeks look like.
                </h2>
                <p className="text-lg mb-16 max-w-2xl" style={{ color: SLATE }}>
                  The campaign is staged, not random. Every phase is sequenced to maximize close rate before doors open.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    {
                      weeks: "Wk 1–3",
                      label: "Onboarding",
                      color: SLATE,
                      items: [
                        "CRM built out",
                        "Offer architecture finalized",
                        "Creative intake",
                        "Phone system provisioned",
                      ],
                      note: "Campaign day zero hasn't started.",
                    },
                    {
                      weeks: "Wk 4–15",
                      label: "Demand generation",
                      color: MINT,
                      items: [
                        "Meta ads live",
                        "CDL outbound active",
                        "Leads flowing from day 1",
                        "AI-assisted SMS follow-up",
                      ],
                      note: "12 campaign weeks of full pipeline.",
                    },
                    {
                      weeks: "Wk 16–19",
                      label: "Founding-member push",
                      color: AMBER,
                      items: [
                        "Final tier: scarcity real",
                        "Urgency-based close cadence",
                        "Reactivation of warm leads",
                        "Last-call calling blitz",
                      ],
                      note: "The last 4 weeks drive 30%+ of closes.",
                    },
                    {
                      weeks: "Day 0 → +30",
                      label: "Handoff & post-open",
                      color: BONE,
                      items: [
                        "Full CRM handoff",
                        "At-risk member check-ins",
                        "No-show reactivation",
                        "Guarantee backstop active",
                      ],
                      note: "We stay active 30 days past opening.",
                    },
                  ].map((phase, i) => (
                    <div
                      key={i}
                      className="rounded-2xl p-6 border flex flex-col"
                      style={{ backgroundColor: CARBON, borderColor: BORDER }}
                    >
                      <div
                        className="text-xs font-bold tracking-widest uppercase mb-1"
                        style={{ color: phase.color }}
                      >
                        {phase.weeks}
                      </div>
                      <h3
                        className="text-lg font-bold mb-4"
                        style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                      >
                        {phase.label}
                      </h3>
                      <ul className="space-y-2 flex-1 mb-4">
                        {phase.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm">
                            <div
                              className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                              style={{ backgroundColor: phase.color }}
                            />
                            <span style={{ color: SLATE }}>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div
                        className="text-xs font-mono pt-4"
                        style={{ borderTop: `1px solid ${BORDER}`, color: SLATE }}
                      >
                        {phase.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── S6b: THREE-WAY COMPARISON ── */}
          <section className="py-24 border-b" style={{ backgroundColor: CARBON, borderColor: BORDER }}>
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-5xl mx-auto">
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4"
                  style={{ fontFamily: "var(--app-font-display)", color: BONE }}
                >
                  A marketing firm stops at ads.
                </h2>
                <p className="text-lg mb-16 max-w-2xl" style={{ color: SLATE }}>
                  Most agencies drive leads. Leads don't pay your fixed costs — closed members do.
                  The gap between lead and member is where most prelaunches die.
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse min-w-[600px]">
                    <thead>
                      <tr>
                        <th className="text-left py-3 pr-6 text-xs font-bold tracking-widest uppercase" style={{ color: SLATE }}>
                          What they do
                        </th>
                        {[
                          { label: "DIY", color: SLATE },
                          { label: "Marketing/Ad Firm", color: SLATE },
                          { label: "Revryze Full Deploy", color: MINT },
                        ].map((col) => (
                          <th
                            key={col.label}
                            className="text-center py-3 px-4 text-xs font-bold tracking-widest uppercase"
                            style={{ color: col.color }}
                          >
                            {col.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { row: "Runs ads", vals: ["You", "Them", "Revryze"] },
                        { row: "Makes phone calls", vals: ["You", "You", "Revryze"] },
                        { row: "Writes the offer", vals: ["You", "You", "Revryze"] },
                        { row: "Avg close rate", vals: ["~4%", "~5%", "~20%"] },
                        { row: "Guarantee", vals: ["None", "None", "Yes — in writing"] },
                        { row: "Post-open support", vals: ["None", "None", "30 days active"] },
                      ].map((r, rIndex) => (
                        <tr key={rIndex} style={{ borderTop: `1px solid ${BORDER}` }}>
                          <td className="py-4 pr-6 font-medium" style={{ color: BONE }}>
                            {r.row}
                          </td>
                          {r.vals.map((val, ci) => (
                            <td
                              key={ci}
                              className="py-4 px-4 text-center"
                              style={{
                                color: ci === 2 ? MINT : SLATE,
                                fontWeight: ci === 2 ? 700 : 400,
                                backgroundColor: ci === 2 ? `${MINT}08` : undefined,
                              }}
                            >
                              {val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div
                  className="mt-12 rounded-2xl p-6 border text-sm"
                  style={{ backgroundColor: INK, borderColor: `${MINT}40`, color: SLATE }}
                >
                  <span style={{ color: MINT, fontWeight: 700 }}>The gap: </span>
                  A marketing firm hands you a lead list. Revryze hands you 250–300 closed-won members and
                  a CRM with the full conversation history. One of those opens a profitable location.
                </div>
              </div>
            </div>
          </section>

          {/* ── S7: CLOSER ── */}
          <section className="py-32 text-center">
            <div className="container mx-auto px-4 md:px-6">
              <h2
                className="text-4xl md:text-6xl font-bold tracking-tight mb-8"
                style={{ fontFamily: "var(--app-font-display)", color: BONE }}
              >
                Ready to run the funnel?
              </h2>
              <p className="text-xl mb-12 max-w-2xl mx-auto" style={{ color: SLATE }}>
                This isn't a playbook you implement yourself. We run the entire machine. Apply to see if we're a fit.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/apply">
                  <Button
                    size="lg"
                    className="h-16 px-10 rounded-full font-bold text-xl shadow-xl active:scale-[0.98] transition-transform"
                    style={{ backgroundColor: MINT, color: INK }}
                  >
                    Apply to work with us
                  </Button>
                </Link>
                <Link href="/simulator">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-16 px-10 rounded-full font-bold text-xl active:scale-[0.98] transition-transform"
                    style={{ borderColor: BORDER, color: BONE, backgroundColor: "transparent" }}
                  >
                    Play the simulator
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </Layout>
    </motion.div>
  );
}
