import React, { useRef, useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";
import { Play, Pause, RotateCcw } from "lucide-react";

import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useCountUp } from "@/hooks/use-count-up";

function Section({ children, id, index }: { children: React.ReactNode; id?: string; index: number }) {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <motion.section
      id={id}
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4 }}
      className="relative min-h-[50vh] py-24 flex flex-col justify-center"
    >
      <div className="container mx-auto px-4 md:px-12 relative z-10">
        {children}
      </div>
    </motion.section>
  );
}

export default function Funnel() {
  useSEO("Inside the Funnel | Revryze", "A real look inside the machine Revryze runs before a location opens.");
  
  const { scrollYProgress } = useScroll();
  const railHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const reducedMotion = usePrefersReducedMotion();

  // Section 1 Count Ups
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const membersCount = useCountUp(300, 1500, heroInView);
  const daysCount = useCountUp(3.5, 1500, heroInView);
  const roiCount = useCountUp(10, 1500, heroInView);

  // Section 4 Simulation State
  const [simEntry, setSimEntry] = useState<"ad" | "popup" | null>(null);
  const [simStep, setSimStep] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(false);

  useEffect(() => {
    let timer: any;
    if (isAutoplay && simEntry && simStep < 4) {
      timer = setTimeout(() => {
        setSimStep(prev => prev + 1);
      }, 3000);
    }
    if (simStep >= 4) setIsAutoplay(false);
    return () => clearTimeout(timer);
  }, [isAutoplay, simStep, simEntry]);

  // Section 5 Stats
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true });
  const stat1 = useCountUp(15, 1500, statsInView);
  const stat2 = useCountUp(32, 1500, statsInView);
  const stat3 = useCountUp(72, 1500, statsInView);

  const chartData = [
    { name: "Day 0", value: 15 },
    { name: "Day 1", value: 17 },
    { name: "Days 2-3", value: 12 },
    { name: "Days 4-7", value: 28 },
    { name: "Days 8-14", value: 15 },
    { name: "Days 15+", value: 13, isLate: true },
  ];

  // Section 6 Audio Player
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioState, setAudioState] = useState<'loading' | 'ready' | 'missing'>('loading');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [location] = useLocation();

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
  }, [location]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setAudioState('ready');
    };
    const handleError = () => setAudioState('missing');
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('error', handleError, true);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    // Initial check if already loaded
    if (audio.readyState >= 1) handleLoadedMetadata();

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('error', handleError, true);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => {
    if (audioState !== 'ready') return;
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skipBack = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 15);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Layout theme="dark">
      <div className="bg-[#0a0a0a] text-white min-h-screen relative overflow-hidden font-sans">
        
        {/* The Rail */}
        <div className="hidden md:block fixed left-8 top-0 bottom-0 w-px bg-[#262626] z-0">
          <motion.div 
            className="absolute top-0 left-0 right-0 bg-[#00F5A0]" 
            style={{ height: railHeight }} 
          />
        </div>

        {/* Section 1: Hero */}
        <Section index={1}>
          <div className="max-w-4xl pt-20" ref={heroRef}>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              This is what 16 weeks of prelaunch looks like.
            </h1>
            <p className="text-xl text-[#9ca3af] mb-12">
              A real look inside the machine Revryze runs before a location opens.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#171717] p-6 rounded-2xl border border-[#262626] hover:-translate-y-1 transition-transform">
                <div className="font-mono text-4xl font-bold text-[#00F5A0] mb-2">{membersCount}+</div>
                <div className="text-sm font-medium">founding members per opening</div>
                <div className="text-xs text-gray-500 mt-2">sample slice from live prelaunches</div>
              </div>
              <div className="bg-[#171717] p-6 rounded-2xl border border-[#262626] hover:-translate-y-1 transition-transform">
                <div className="font-mono text-4xl font-bold text-white mb-2">{daysCount} days</div>
                <div className="text-sm font-medium">median lead-to-sale</div>
              </div>
              <div className="bg-[#171717] p-6 rounded-2xl border border-[#262626] hover:-translate-y-1 transition-transform">
                <div className="font-mono text-4xl font-bold text-white mb-2">{roiCount}×</div>
                <div className="text-sm font-medium">ROI on prelaunch spend</div>
              </div>
            </div>
          </div>
        </Section>

        {/* Section 2: Where leads come from */}
        <Section index={2}>
          <div className="max-w-5xl">
            <h2 className="text-3xl font-bold mb-10">Where leads come from.</h2>
            <div className="grid md:grid-cols-2 gap-8 relative">
              <div className="bg-[#171717] p-8 rounded-3xl border border-[#262626]">
                <h3 className="text-xl font-bold mb-4 text-[#00F5A0]">Paid Social</h3>
                <p className="text-[#9ca3af] mb-4">Meta ads at $16–20 cost per lead. The brand supplies creative assets; Revryze directs targeting, offers, and spend pacing.</p>
                <div className="text-sm font-mono bg-[#0a0a0a] p-3 rounded-lg border border-[#262626]">
                  Ads go live on day 1, week 1 of the campaign — the day after onboarding ends.
                </div>
              </div>
              <div className="bg-[#171717] p-8 rounded-3xl border border-[#262626]">
                <h3 className="text-xl font-bold mb-4 text-[#00F5A0]">Community-Driven Leads (CDL)</h3>
                <p className="text-[#9ca3af] mb-4">Owner-led local presence: popup events, partner gym partnerships, local business cross-promos.</p>
                <div className="text-sm font-mono bg-[#0a0a0a] p-3 rounded-lg border border-[#262626]">
                  Highly qualified, local intent.
                </div>
              </div>
            </div>
            
            {/* Animated SVG Lines */}
            <div className="flex justify-center mt-12 mb-8 h-32 relative opacity-50">
              <svg width="200" height="120" viewBox="0 0 200 120" className="overflow-visible">
                <path d="M 40 0 C 40 60, 100 60, 100 120" fill="none" stroke="#00F5A0" strokeWidth="2" strokeDasharray="4 4" className="animate-[dash_20s_linear_infinite]" />
                <path d="M 160 0 C 160 60, 100 60, 100 120" fill="none" stroke="#00F5A0" strokeWidth="2" strokeDasharray="4 4" className="animate-[dash_20s_linear_infinite]" />
              </svg>
            </div>
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes dash {
                to { stroke-dashoffset: -1000; }
              }
            `}} />
          </div>
        </Section>

        {/* Section 3: The funnel, visualized */}
        <Section index={3}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">The funnel, visualized.</h2>
            <div className="text-sm text-gray-500 mb-8 uppercase tracking-widest font-bold">Sample slice — live prelaunch data across multiple simultaneous openings</div>
            
            <div className="flex bg-[#171717] rounded-full h-2 mb-12 overflow-hidden border border-[#262626] max-w-sm mx-auto">
              <div className="bg-[#00F5A0] w-[70%]" title="70% Paid Social"></div>
              <div className="bg-white w-[30%]" title="30% CDL"></div>
            </div>
            <div className="flex justify-center gap-4 text-xs font-mono text-gray-500 mb-12">
              <span className="flex items-center gap-2"><div className="w-2 h-2 bg-[#00F5A0] rounded-full"></div> Paid (70%)</span>
              <span className="flex items-center gap-2"><div className="w-2 h-2 bg-white rounded-full"></div> CDL (30%)</span>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="w-full bg-[#171717] border border-[#262626] py-6 rounded-2xl">
                <div className="font-mono text-2xl font-bold">~2,000+ Leads</div>
                <div className="text-sm text-[#9ca3af]">Captured via paid ads and community events</div>
              </div>
              <div className="w-[85%] bg-[#171717] border border-[#262626] py-6 rounded-2xl">
                <div className="font-mono text-2xl font-bold">~800 Engaged</div>
                <div className="text-sm text-[#9ca3af]">Responded to initial outreach or follow-up sequence</div>
              </div>
              <div className="w-[70%] bg-[#171717] border border-[#262626] py-6 rounded-2xl">
                <div className="font-mono text-2xl font-bold">~400 Booked</div>
                <div className="text-sm text-[#9ca3af]">Scheduled a discovery call or consultation</div>
              </div>
              <div className="w-[55%] bg-[#171717] border border-[#262626] py-6 rounded-2xl">
                <div className="font-mono text-2xl font-bold">~300 Showed</div>
                <div className="text-sm text-[#9ca3af]">Attended the call or appointment</div>
              </div>
              <div className="w-[45%] bg-[#00F5A0]/10 border border-[#00F5A0] py-6 rounded-2xl shadow-[0_0_30px_rgba(0,245,160,0.15)] relative">
                <div className="absolute -inset-1 bg-[#00F5A0] opacity-20 blur-xl rounded-full pointer-events-none"></div>
                <div className="font-mono text-2xl font-bold text-[#00F5A0] relative z-10">250–300 Founding Members</div>
                <div className="text-sm text-[#00F5A0]/80 relative z-10">Converted to paid membership before opening day</div>
              </div>
            </div>
          </div>
        </Section>

        {/* Section 4: Be the Lead */}
        <Section index={4}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Be the Lead</h2>
            
            {!simEntry ? (
              <div className="flex flex-col items-center justify-center min-h-[400px]">
                <p className="text-xl mb-8">Choose how you enter the funnel:</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button onClick={() => setSimEntry("ad")} size="lg" className="h-16 px-8 rounded-full bg-[#171717] text-white border border-[#262626] hover:border-[#00F5A0] hover:bg-[#0a0a0a]">
                    I saw an ad
                  </Button>
                  <Button onClick={() => setSimEntry("popup")} size="lg" className="h-16 px-8 rounded-full bg-[#171717] text-white border border-[#262626] hover:border-[#00F5A0] hover:bg-[#0a0a0a]">
                    I met the owner at a popup event
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Phone UI */}
                <div className="mx-auto w-[280px] h-[580px] bg-black border-[8px] border-[#262626] rounded-[40px] relative overflow-hidden shadow-2xl flex flex-col">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#262626] rounded-b-xl z-20"></div>
                  
                  <div className="flex-1 p-4 pt-10 flex flex-col gap-3 overflow-y-auto bg-gray-900/20">
                    <AnimatePresence>
                      {simStep >= 0 && (
                        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="bg-[#171717] p-3 rounded-2xl rounded-tl-sm text-sm border border-[#262626]">
                          <span className="text-[#00F5A0] font-bold text-xs block mb-1">SMS</span>
                          Hi there! This is Sarah from the new studio 🙌 We're opening soon and you came up as someone who might love founding membership pricing since you {simEntry === 'ad' ? 'saw our ad' : 'met the owner'}.
                        </motion.div>
                      )}
                      {simStep >= 0 && (
                        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.5}} className="bg-white text-black p-3 rounded-2xl text-sm font-medium flex items-center gap-2">
                          <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">📞</span>
                          Incoming Call...
                        </motion.div>
                      )}
                      {simStep >= 1 && (
                        <>
                          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-2xl text-sm flex items-center gap-2 mt-2">
                            Missed call (2h ago)
                          </motion.div>
                          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.2}} className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-2xl text-sm flex items-center gap-2">
                            Missed call (1h ago)
                          </motion.div>
                        </>
                      )}
                      {simStep >= 2 && (
                        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-2xl text-sm flex items-center gap-2 mt-2">
                          2 Missed calls (Day 2)
                        </motion.div>
                      )}
                      {simStep >= 3 && (
                        <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="bg-[#171717] p-3 rounded-2xl text-sm border border-[#262626] mt-2">
                          <span className="text-white font-bold text-xs block mb-1">🎙 Voicemail</span>
                          Voicemail from Studio Name (0:23)
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Narration Panel */}
                <div className="bg-[#171717] p-8 rounded-3xl border border-[#262626]">
                  <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#262626]">
                    <div className="font-mono text-[#00F5A0]">Step {simStep + 1} of 4</div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => setIsAutoplay(!isAutoplay)} className="border-[#262626] text-white">
                        {isAutoplay ? "Pause" : "Autoplay"}
                      </Button>
                      <Button size="sm" onClick={() => setSimStep(p => Math.min(p + 1, 4))} disabled={simStep >= 4} className="bg-[#00F5A0] text-black hover:bg-[#00F5A0]/80">
                        Next →
                      </Button>
                    </div>
                  </div>

                  <div className="min-h-[200px]">
                    {simStep === 0 && (
                      <motion.div initial={{opacity:0}} animate={{opacity:1}}>
                        <h3 className="text-2xl font-bold mb-4">Day 1, Minute 1 — "Speed to Lead"</h3>
                        <p className="text-[#9ca3af] leading-relaxed">The moment your lead comes in, three things fire simultaneously: text, call, and email. Speed-to-lead research shows contact rates drop 80% after the first 5 minutes. This is why.</p>
                      </motion.div>
                    )}
                    {simStep === 1 && (
                      <motion.div initial={{opacity:0}} animate={{opacity:1}}>
                        <h3 className="text-2xl font-bold mb-4">Day 1, Rest of Day</h3>
                        <p className="text-[#9ca3af] leading-relaxed">Two more dials happen the same day. Most sales orgs make one attempt. Revryze makes 8+ across 14 days.</p>
                      </motion.div>
                    )}
                    {simStep === 2 && (
                      <motion.div initial={{opacity:0}} animate={{opacity:1}}>
                        <h3 className="text-2xl font-bold mb-4">Day 2</h3>
                        <p className="text-[#9ca3af] leading-relaxed">Day 2: two more dials. The prospect hasn't ghosted — they're just busy. Persistence is the skill.</p>
                      </motion.div>
                    )}
                    {simStep >= 3 && (
                      <motion.div initial={{opacity:0}} animate={{opacity:1}}>
                        <h3 className="text-2xl font-bold mb-4">Days 4–14, Every Other Day</h3>
                        <div className="bg-[#0a0a0a] p-4 rounded-xl border border-[#262626] font-mono text-sm text-[#9ca3af] mb-4">
                          "Hey, this is Mike with the studio. I know you're busy — totally get it. I'm just following up because I noticed you expressed interest in our founding membership, and honestly, these spots at the original price are going fast. Give me a call back when you have a minute. Talk soon."
                        </div>
                        <p className="text-[#9ca3af] leading-relaxed mb-4">A dial every other day + voicemail drops. 72% of founding members close within 7 days. The 28% who take longer almost always needed the persistence.</p>
                        
                        <a href="#audio-player" className="inline-flex items-center gap-2 bg-[#262626] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#404040] transition-colors">
                          ▶ Hear a real call
                        </a>
                      </motion.div>
                    )}
                  </div>

                  {simStep >= 4 && (
                    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="mt-8 pt-6 border-t border-[#262626] flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[#00F5A0] font-bold">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Simulation complete.
                      </div>
                      <a href="#machine-measured" className="text-white font-medium hover:text-[#00F5A0] transition-colors">
                        See the data behind this →
                      </a>
                    </motion.div>
                  )}
                </div>
              </div>
            )}
          </div>
        </Section>

        {/* Section 5: The machine, measured */}
        <Section index={5} id="machine-measured">
          <div className="max-w-5xl mx-auto" ref={statsRef}>
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-2">The machine, measured.</h2>
              <p className="text-[#9ca3af]">A 13-week sample slice of live prelaunch data: 394 closed-won founding members across 4 simultaneous prelaunches.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-[#171717] p-6 rounded-2xl border border-[#262626]">
                <div className="font-mono text-3xl font-bold text-[#00F5A0] mb-1">{stat1}%</div>
                <div className="text-sm text-[#9ca3af]">Close same day</div>
              </div>
              <div className="bg-[#171717] p-6 rounded-2xl border border-[#262626]">
                <div className="font-mono text-3xl font-bold text-white mb-1">{stat2}%</div>
                <div className="text-sm text-[#9ca3af]">Close within 24 hours</div>
              </div>
              <div className="bg-[#171717] p-6 rounded-2xl border border-[#262626]">
                <div className="font-mono text-3xl font-bold text-white mb-1">{stat3}%</div>
                <div className="text-sm text-[#9ca3af]">Close within one week</div>
              </div>
              <div className="bg-[#171717] p-6 rounded-2xl border border-[#262626]">
                <div className="font-mono text-3xl font-bold text-white mb-1">3.5 days</div>
                <div className="text-sm text-[#9ca3af]">Median time to close</div>
              </div>
              <div className="bg-[#171717] p-6 rounded-2xl border border-[#262626]">
                <div className="font-mono text-3xl font-bold text-white mb-1">7.7 days</div>
                <div className="text-sm text-[#9ca3af]">Mean time to close</div>
              </div>
              <div className="bg-[#171717] p-6 rounded-2xl border border-[#262626]">
                <div className="font-mono text-3xl font-bold text-white mb-1">83 days</div>
                <div className="text-sm text-[#9ca3af]">Longest close (patience pays)</div>
              </div>
            </div>

            <div className="bg-[#171717] p-8 rounded-3xl border border-[#262626]">
              <h3 className="text-xl font-bold mb-8">Time to Close Distribution</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} fontSize={12} />
                    <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} fontSize={12} tickFormatter={(v) => `${v}%`} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.isLate ? '#ef4444' : '#00F5A0'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center mt-6 font-bold text-lg">Speed wins most of them. Persistence wins the rest.</div>
            </div>
          </div>
        </Section>

        {/* Section 6: Hear the machine */}
        <Section index={6} id="audio-player">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-2 text-center">Hear the machine.</h2>
            <p className="text-[#9ca3af] text-center mb-12">A real founding membership call from a live prelaunch. Names removed.</p>

            <audio ref={audioRef} preload="metadata">
              <source src="/swet-call-to-share_1781189434186.wav" type="audio/wav" />
              <source src="/real-call.mp3" type="audio/mpeg" />
            </audio>

            {audioState === 'missing' ? (
              <div className="bg-[#171717] p-12 rounded-3xl border border-[#262626] text-center text-gray-500 font-mono text-sm">
                Call recording loads here — add real-call.wav to /public
              </div>
            ) : audioState === 'loading' ? (
              <div className="bg-[#171717] p-12 rounded-3xl border border-[#262626] flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-[#00F5A0] border-t-transparent animate-spin"></div>
              </div>
            ) : (
              <div className="bg-[#171717] p-8 md:p-12 rounded-3xl border border-[#262626] shadow-2xl">
                <div className="flex flex-col sm:flex-row items-center gap-8 mb-8">
                  <button 
                    onClick={togglePlay}
                    className="w-20 h-20 rounded-full bg-[#00F5A0] text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(0,245,160,0.3)] shrink-0"
                  >
                    {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-2" />}
                  </button>
                  
                  <div className="flex-1 w-full flex items-center gap-1 h-16">
                    {Array.from({length: 40}).map((_, i) => {
                      const h = isPlaying ? Math.max(20, Math.random() * 100) : 40 + Math.sin(i) * 20;
                      return (
                        <div 
                          key={i} 
                          className="flex-1 bg-[#00F5A0] rounded-full transition-all duration-100 ease-in-out"
                          style={{ height: `${h}%`, opacity: isPlaying ? 1 : 0.5 }}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="font-mono text-sm w-12">{formatTime(currentTime)}</div>
                  <input 
                    type="range" 
                    min={0} 
                    max={duration || 100} 
                    value={currentTime}
                    onChange={(e) => {
                      if (audioRef.current) audioRef.current.currentTime = Number(e.target.value);
                    }}
                    className="flex-1 accent-[#00F5A0] h-2 bg-[#262626] rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-[#00F5A0] [&::-webkit-slider-thumb]:rounded-full cursor-pointer"
                  />
                  <div className="font-mono text-sm w-12">{formatTime(duration)}</div>
                  
                  <button onClick={skipBack} className="text-[#9ca3af] hover:text-white transition-colors p-2" title="Skip back 15s">
                    <RotateCcw size={20} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </Section>

        {/* Section 7: Handoff */}
        <Section index={7}>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Handoff & the guarantee.</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#171717] p-8 rounded-3xl border border-[#262626] hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 bg-[#00F5A0]/10 rounded-full flex items-center justify-center text-[#00F5A0] mb-6">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Clean Handoff</h3>
                <p className="text-[#9ca3af] text-sm">Founding members handed to the studio team with full CRM history intact before opening day.</p>
              </div>
              <div className="bg-[#171717] p-8 rounded-3xl border border-[#262626] hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 bg-[#00F5A0]/10 rounded-full flex items-center justify-center text-[#00F5A0] mb-6">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Day 30 Support</h3>
                <p className="text-[#9ca3af] text-sm">Post-open conversion support through day 30 to ensure show rates and fulfillment.</p>
              </div>
              <div className="bg-[#171717] p-8 rounded-3xl border border-[#00F5A0]/50 shadow-[0_0_20px_rgba(0,245,160,0.1)] hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 bg-[#00F5A0]/20 rounded-full flex items-center justify-center text-[#00F5A0] mb-6">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3">The Guarantee</h3>
                <p className="text-[#9ca3af] text-sm mb-4">If Revryze misses the guaranteed member count, we refund the difference.</p>
                <div className="text-xs font-mono font-bold text-[#00F5A0]">Flat fee. No retainers. No % of revenue.</div>
              </div>
            </div>
          </div>
        </Section>

        {/* Section 8: CTA */}
        <Section index={8}>
          <div className="max-w-3xl mx-auto text-center pb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8">Want this machine pointed at your next opening?</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/apply">
                <Button size="lg" className="w-full sm:w-auto h-16 px-10 rounded-full bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-bold text-lg active:scale-[0.98] transition-transform">
                  Apply →
                </Button>
              </Link>
              <Link href="/simulator">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-16 px-10 rounded-full font-bold text-lg border-2 border-[#262626] hover:bg-[#171717] active:scale-[0.98] transition-transform">
                  Try the Simulator
                </Button>
              </Link>
            </div>
          </div>
        </Section>

      </div>
    </Layout>
  );
}