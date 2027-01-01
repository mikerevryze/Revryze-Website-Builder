import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { display } from "@/components/site";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Plain black-and-white loops, framed below the face. Phones show only the rower. */
const PANELS = [
  { name: "gym-row", show: "" },
  { name: "gym-bike", show: "hidden md:block border-l-2" },
  { name: "gym-press", show: "hidden md:block border-l-2" },
];

/** Silent gym footage in three panels with one line across it. Phones get a single panel. Plays only while on screen. */
export function StudioClip() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [stopped, setStopped] = useState(false);
  const playing = visible && !stopped;

  useEffect(() => setStopped(reducedMotion), [reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const videos = Array.from(sectionRef.current?.querySelectorAll("video") ?? []);
    if (!playing) {
      videos.forEach((video) => video.pause());
      return;
    }
    // Only the panels shown at this width load and play. If one can't play, its cover image simply stays up.
    const sync = () =>
      videos.forEach((video) => (video.clientWidth ? void video.play().catch(() => {}) : video.pause()));
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [playing]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden mb-24 md:mb-32 h-[32rem] md:h-[min(46rem,82svh)] flex items-center justify-center"
    >
      <div className="absolute inset-0 -z-10 flex" aria-hidden="true">
        {PANELS.map(({ name, show }) => (
          <video
            key={name}
            src={`/${name}.mp4`}
            poster={`/${name}.jpg`}
            preload="none"
            loop
            muted
            playsInline
            tabIndex={-1}
            className={`h-full min-w-0 flex-1 object-cover brightness-[0.55] border-[#F4F6F4]/70 ${show}`}
          />
        ))}
      </div>
      <h2
        className="px-5 text-center text-[3.25rem] sm:text-7xl lg:text-8xl xl:text-[8.5rem] tracking-tight leading-[0.98]"
        style={display}
      >
        He was a lead
        <br />
        <span style={{ color: "var(--mint)" }}>last week.</span>
      </h2>
      <button
        type="button"
        onClick={() => setStopped((value) => !value)}
        aria-label={stopped ? "Play the background video" : "Pause the background video"}
        className="absolute right-5 bottom-5 md:right-8 md:bottom-8 w-11 h-11 rounded-full flex items-center justify-center bg-[#060807]/70 text-[#F4F6F4] hover:bg-[#060807] transition-colors"
      >
        {stopped ? <Play size={16} fill="currentColor" className="ml-0.5" /> : <Pause size={16} fill="currentColor" />}
      </button>
    </section>
  );
}
