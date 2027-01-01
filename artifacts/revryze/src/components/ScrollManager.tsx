import { useEffect } from "react";

/**
 * Opens every newly clicked page at the top, or at its #section when the link
 * has one. Back and Forward keep the browser's own remembered position.
 */
export function ScrollManager() {
  useEffect(() => {
    let frame = 0;

    const settle = () => {
      cancelAnimationFrame(frame);
      const id = decodeURIComponent(window.location.hash.slice(1));
      const deadline = performance.now() + 3000;
      const step = () => {
        const target = id ? document.getElementById(id) : null;
        if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
        else {
          window.scrollTo({ top: 0, behavior: "instant" });
          // The section may belong to a page that is still loading.
          if (id && performance.now() < deadline) frame = requestAnimationFrame(step);
        }
      };
      // Wait a frame so the new page is in place before moving.
      frame = requestAnimationFrame(step);
    };
    const stop = () => cancelAnimationFrame(frame);

    if (window.location.hash) settle();
    // wouter announces link clicks with a "pushState" event on window.
    window.addEventListener("pushState", settle);
    window.addEventListener("popstate", stop);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    return () => {
      stop();
      window.removeEventListener("pushState", settle);
      window.removeEventListener("popstate", stop);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
    };
  }, []);

  return null;
}
