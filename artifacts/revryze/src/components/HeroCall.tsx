import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { FrameSpark } from "@/components/FrameSpark";

/** Loudness of public/home-call-clip.m4a, sampled across the clip and scaled to fill the height. */
const PEAKS: number[] = [
  56, 51, 73, 65, 55, 60, 67, 69, 76, 58, 55, 75, 63, 61, 94, 63, 58, 61, 75, 58, 75, 60, 67, 52, 71, 56, 70, 55, 40,
  70, 75, 53, 51, 57, 39, 39, 68, 61, 57, 42, 100, 53, 56, 67, 26, 14, 58, 79,
];

const format = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0")}`;

/**
 * Framed player for a short edited highlight of a real sales call. The clip contains no names or personal details.
 * `plug` is where the phone cord meets the frame, in pixels from the left of the window.
 */
export function HeroCall({ plug }: { plug: number | null }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Stop the call once the visitor scrolls past it.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) audioRef.current?.pause();
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Scrolling to the player rings the phone right then, so the spark always arrives with the visitor. The ring, cord
  // and frame animations all jump to the same moment, just before the spark leaves the phone.
  useEffect(() => {
    const frame = frameRef.current;
    const hero = frame?.closest("section");
    if (!frame || !hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        for (const animation of hero.getAnimations({ subtree: true })) {
          const name = (animation as CSSAnimation).animationName;
          if (!["phone-ring", "cord-spark", "frame-spark", "frame-color"].includes(name)) continue;
          const { delay = 0 } = animation.effect?.getTiming() ?? {};
          animation.currentTime = delay + 280;
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setFailed(true));
    else audio.pause();
  };

  const progress = duration ? time / duration : 0;

  return (
    <div ref={frameRef} data-media className="relative rounded-[2rem] p-2 md:p-2.5">
      <div
        className="frame-color absolute inset-0 rounded-[2rem]"
        style={{ background: "linear-gradient(150deg, var(--bone) 0%, var(--mint) 40%, var(--lilac) 100%)" }}
      />
      <FrameSpark plug={plug} />
      <audio
        ref={audioRef}
        src="/home-call-clip.m4a"
        preload="metadata"
        onPlay={() => {
          setPlaying(true);
          setFailed(false);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setTime(0)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
      <div
        className="relative rounded-[1.5rem] p-6 lg:p-10 grid lg:grid-cols-2 gap-7 lg:gap-x-16 lg:items-center"
        style={{ backgroundColor: "var(--carbon)" }}
      >
        <p className="text-xl lg:text-2xl leading-snug max-w-md" style={{ fontFamily: "var(--app-font-display)" }}>
          Highlights from a real founding membership call.{" "}
          <span style={{ color: "var(--slate)" }}>Edited for length, personal details removed.</span>
        </p>

        <div
          className="flex items-center gap-[3px] h-24 lg:h-36 lg:col-start-2 lg:row-start-1 lg:row-span-2"
          aria-hidden="true"
        >
          {PEAKS.map((peak, i) => (
            <span
              key={i}
              className="flex-1 rounded-full transition-colors"
              style={{
                height: `${peak}%`,
                // Green for the first third, then blending to lilac by the last bar.
                backgroundColor: `color-mix(in oklab, var(--lilac) ${Math.round(Math.max(0, (i / (PEAKS.length - 1) - 0.33) / 0.67) * 100)}%, var(--mint))`,
                opacity: progress > 0 && i / PEAKS.length > progress ? 0.3 : 1,
              }}
            />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause the call" : "Play the call"}
            className="w-14 h-14 shrink-0 rounded-full flex items-center justify-center active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F6F4]"
            style={{ backgroundColor: "var(--mint)", color: "var(--ink)" }}
          >
            {playing ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" className="ml-0.5" />
            )}
          </button>
          <p className="text-sm tabular-nums" style={{ color: "var(--slate)" }} role="status">
            {failed
              ? "The recording could not load. Try again."
              : duration
                ? `${format(time)} / ${format(duration)}`
                : "Play the highlights"}
          </p>
        </div>
      </div>
    </div>
  );
}
