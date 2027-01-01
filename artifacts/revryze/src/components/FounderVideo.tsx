import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { Frame, display } from "@/components/site";

/** Mike's interview. Nothing but the cover image downloads until the visitor presses play. */
export function FounderVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  // Stop the video once the visitor scrolls past it.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !document.pictureInPictureElement) video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const start = () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    setFailed(false);
    video.focus();
    video.play().catch((error: DOMException) => {
      if (error.name === "AbortError") return;
      setStarted(false);
      setFailed(true);
    });
  };

  return (
    <div
      data-media
      className="w-full max-w-[min(36rem,calc((100svh-9rem)*16/9))] lg:max-w-[calc((100svh-9rem)*16/9)]"
    >
      <Frame>
        <div className="relative aspect-video">
          <video
            ref={videoRef}
            src="/mike-video.mp4"
            poster="/mike-video.jpg"
            preload="none"
            playsInline
            controls={started}
            tabIndex={started ? 0 : -1}
            aria-label="Mike Prince, Founder of Revryze, explains what Revryze does"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {!started && (
            <button
              type="button"
              onClick={start}
              aria-label="Play the video, 3 minutes"
              className="group absolute inset-0 w-full flex items-end p-4 md:p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#F4F6F4]"
              style={{ background: "linear-gradient(to top, rgba(6,8,7,0.7), transparent 55%)" }}
            >
              <span className="flex items-center gap-4">
                <span className="w-14 h-14 shrink-0 rounded-full flex items-center justify-center bg-[#2BF0A6] text-[#060807] transition-transform group-hover:scale-105 group-active:scale-95">
                  <Play size={24} fill="currentColor" className="ml-1" aria-hidden="true" />
                </span>
                <span role="status">
                  <span className="block text-lg" style={display}>
                    {failed ? "This video can't play in your browser." : "Mike Prince"}
                  </span>
                  {!failed && <span className="block text-sm">Founder, Revryze · 3 min</span>}
                </span>
              </span>
            </button>
          )}
        </div>
      </Frame>
    </div>
  );
}
