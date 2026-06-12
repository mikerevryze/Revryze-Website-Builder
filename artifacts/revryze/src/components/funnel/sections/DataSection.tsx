import { useState, useRef, useEffect, useCallback } from "react";
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import { cycleBuckets, monthlyLeadAge } from "../../../data/stats";

function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  };

  const skipBack = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, audio.currentTime - 15);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setProgress(audio.currentTime / (audio.duration || 1));
    const onLoad = () => setDuration(audio.duration);
    const onEnd = () => { setPlaying(false); setProgress(0); };
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoad);
    audio.addEventListener("ended", onEnd);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoad);
      audio.removeEventListener("ended", onEnd);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && audioRef.current && !audioRef.current.paused) {
          audioRef.current.pause();
          setPlaying(false);
        }
      },
      { threshold: 0 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleWaveformClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  }, []);

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const barCount = 40;

  return (
    <div id="data-audio" ref={sectionRef} className="bg-card border border-border rounded-2xl p-8 md:p-10">
      <audio ref={audioRef} preload="metadata">
        <source src="/real-call.wav" type="audio/wav" />
        <source src="/real-call.mp3" type="audio/mpeg" />
      </audio>

      <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={skipBack}
            className="w-10 h-10 rounded-full border border-border text-muted-foreground flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors"
            aria-label="Skip back 15 seconds"
            title="Back 15s"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M1 4v6h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3.51 15a9 9 0 1 0 .49-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <text x="12" y="14" textAnchor="middle" fontSize="5.5" fill="currentColor" stroke="none" fontFamily="monospace" fontWeight="bold">15</text>
            </svg>
          </button>
          <button
            data-testid="button-audio-play"
            onClick={toggle}
            className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(43,240,166,0.3)]"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                <rect x="3" y="2" width="4" height="14" rx="1" />
                <rect x="11" y="2" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                <polygon points="4,2 16,9 4,16" />
              </svg>
            )}
          </button>
        </div>

        <div className="flex-1 space-y-3">
          <div
            className="flex items-end gap-1 h-10 cursor-pointer"
            onClick={handleWaveformClick}
            title="Click to seek"
          >
            {Array.from({ length: barCount }).map((_, i) => {
              const heightFactor = 0.3 + 0.7 * Math.abs(Math.sin(i * 0.8 + 1.2));
              const filled = i / barCount <= progress;
              return (
                <div
                  key={i}
                  className="flex-1 rounded-full transition-colors duration-75"
                  style={{
                    height: `${Math.round(heightFactor * 100)}%`,
                    backgroundColor: filled ? "#2BF0A6" : "rgba(43,240,166,0.2)",
                  }}
                />
              );
            })}
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">A real founding membership call from a live prelaunch. Names removed.</p>
            <span className="text-xs font-mono text-muted-foreground tabular-nums shrink-0 ml-4">
              {fmt(progress * duration)} / {duration > 0 ? fmt(duration) : "--:--"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DataSection() {
  return (
    <section id="data" className="px-6 md:px-12 py-32">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-foreground">The machine, measured.</h2>
          <p className="text-xl text-muted-foreground max-w-3xl">
            A 13-week slice from a single client account. Four simultaneous prelaunches, 394 closed-won founding memberships in one window. This is what one engagement looks like when you zoom in.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

          {/* Chart 1 */}
          <div className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-xl">
            <h3 className="text-xl font-bold text-foreground mb-6">Sales cycle distribution</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cycleBuckets} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(143,163,154,0.15)" />
                  <XAxis dataKey="label" stroke="#8FA39A" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8FA39A" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v: number) => `${v}%`} />
                  <Tooltip
                    cursor={{ fill: 'rgba(43,240,166,0.05)' }}
                    contentStyle={{ backgroundColor: '#101513', border: '1px solid rgba(143,163,154,0.3)', borderRadius: '8px', color: '#F4F6F4' }}
                    formatter={(v: number) => [`${Number(v).toFixed(1)}% of closes`, '']}
                  />
                  <Bar dataKey="pct" radius={[4, 4, 0, 0]} isAnimationActive>
                    {cycleBuckets.map((_, i) => (
                      <Cell key={i} fill={i < 3 ? "#2BF0A6" : "rgba(43,240,166,0.45)"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-primary font-medium">Half of all founding memberships close within 3 days of the lead existing. The first hour decides most of them.</p>
            </div>
          </div>

          {/* Chart 2 */}
          <div className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-xl">
            <h3 className="text-xl font-bold text-foreground mb-6">The wake-up effect</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyLeadAge} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="mintGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2BF0A6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2BF0A6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(143,163,154,0.15)" />
                  <XAxis dataKey="month" stroke="#8FA39A" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#8FA39A" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#101513', border: '1px solid rgba(143,163,154,0.3)', borderRadius: '8px', color: '#F4F6F4' }} />
                  <Area type="monotone" dataKey="meanAgeDays" stroke="#2BF0A6" fill="url(#mintGrad)" strokeWidth={3} isAnimationActive />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-primary font-medium">In week 1 we close day-old leads. In the final weeks, deadline pressure closed leads that had been sitting cold for 60 to 83 days.</p>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center mb-8">
          <p className="text-primary font-mono text-sm md:text-base tracking-tight leading-relaxed">
            <span className="font-bold">15%</span> same-day &nbsp;·&nbsp; <span className="font-bold">32%</span> &le;24h &nbsp;·&nbsp; <span className="font-bold">50%</span> &le;3 days &nbsp;·&nbsp; <span className="font-bold">72%</span> &le;1 week &nbsp;·&nbsp; median <span className="font-bold">3.5d</span> &nbsp;·&nbsp; mean <span className="font-bold">7.7d</span> &nbsp;·&nbsp; longest resurrected lead: <span className="font-bold">83 days</span>
          </p>
        </div>

        <p className="text-xs text-muted-foreground text-center mb-16">
          Closed-won records from a live client account, anonymized. One engagement window; excludes 30 records with incomplete or inconsistent date fields.
        </p>

        <div className="mb-6">
          <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-3">Hear the machine</p>
          <AudioPlayer />
        </div>
      </div>
    </section>
  );
}
