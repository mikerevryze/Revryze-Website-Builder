import { useEffect, useRef, type RefObject } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * The handset photo and its cord. The photo is cut mid-coil at CUT_Y, and the cord continues from there by repeating
 * the photo's own coils along a curve, so the two read as one object. Measurements are pixels in the photo.
 */
const PHOTO = "/hero-phone.webp";
const PHOTO_W = 1122;
const PHOTO_H = 1402;
const CUT_Y = 1200;
const CORD_X = 283;
const COIL_TOP = 1166;
const COIL_PITCH = 52.55;
/** From here down the photo shows the last coil running out into straight cord. */
const TAIL_Y = 1270;
const HALF_WIDTH = 58;

const pivot = `${(CORD_X / PHOTO_W) * 100}% ${(CUT_Y / PHOTO_H) * 100}%`;

/** Rings once on load, then tips slightly as you scroll, always pivoting on the cord. */
export function HeroPhone({ boxRef }: { boxRef: RefObject<HTMLDivElement | null> }) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const update = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      if (tiltRef.current) tiltRef.current.style.transform = `rotate(${-4 * progress}deg)`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [reducedMotion]);

  return (
    <div
      ref={boxRef}
      className="hero-handset absolute -top-8 pointer-events-none lg:pointer-events-auto lg:relative lg:top-auto lg:right-auto lg:self-start"
      style={{ aspectRatio: `${PHOTO_W} / ${CUT_Y}` }}
    >
      <div className="absolute inset-0 -scale-x-100 lg:scale-x-100">
        <div ref={tiltRef} className="absolute inset-x-0 top-0" style={{ transformOrigin: pivot }}>
          <img
            src={PHOTO}
            alt=""
            width={PHOTO_W}
            height={PHOTO_H}
            fetchPriority="high"
            className="hero-phone block w-full h-auto"
            style={{ transformOrigin: pivot, clipPath: `inset(0 0 ${(1 - CUT_Y / PHOTO_H) * 100}% 0)` }}
          />
        </div>
      </div>
    </div>
  );
}

type Slice = { x: number; y: number; angle: number; row: number };

/** Runs from the cut in the photo down into whatever sits below, paying out as you scroll. */
export function PhoneCord({
  phoneRef,
  onPlug,
}: {
  phoneRef: RefObject<HTMLDivElement | null>;
  /** Called with where the cord ends, in pixels from the left of the window. */
  onPlug: (x: number) => void;
}) {
  const sparkRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const phone = phoneRef.current;
    const ctx = canvas?.getContext("2d");
    if (!box || !canvas || !phone || !ctx) return;

    const photo = new Image();
    let slices: Slice[] = [];
    let scale = 1;
    let shown = -1;
    let frame = 0;

    const measure = () => {
      const b = box.getBoundingClientRect();
      const p = phone.getBoundingClientRect();
      if (!b.width || !p.width) return;
      scale = p.width / PHOTO_W;
      const h = b.height;
      // Below lg the handset is mirrored and hangs at the right edge, so its cord can run down beside the text.
      const compact = window.innerWidth < 1024;
      const from = compact ? p.right - b.left - CORD_X * scale : p.left - b.left + CORD_X * scale;
      const to = compact ? from - 46 : b.width * 0.22;
      const sweep = Math.min(130, h * 0.3);
      const bend = h * 0.66;
      const at = (q: number): [number, number] => {
        const m = 1 - q;
        if (compact) {
          // Hang nearly straight with a little slack, then curl into the player.
          const y = q * h;
          const curl = Math.max(0, (y - (h - sweep)) / sweep);
          return [from + (to - from) * curl * curl * (3 - 2 * curl) + Math.sin(q * Math.PI * 3) * 4 * (1 - curl), y];
        }
        return [
          (m * m * m + 3 * m * m * q) * from + (3 * m * q * q + q * q * q) * to,
          3 * m * m * q * bend + 3 * m * q * q * (h - bend) + q * q * q * h,
        ];
      };

      onPlug(b.left + to);
      if (sparkRef.current) {
        const route = Array.from({ length: 61 }, (_, i) =>
          at(i / 60)
            .map((n) => n.toFixed(1))
            .join(" "),
        );
        sparkRef.current.style.offsetPath = `path("M${route.join("L")}")`;
      }

      // Walk the curve at even spacing, one photo row at a time.
      const points: { x: number; y: number; s: number }[] = [];
      let s = 0;
      for (let i = 0; i <= 1500; i++) {
        const [x, y] = at(i / 1500);
        const last = points[points.length - 1];
        if (last) s += Math.hypot(x - last.x, y - last.y);
        points.push({ x, y, s });
      }
      const tail = PHOTO_H - TAIL_Y;
      const lead = TAIL_Y - CUT_Y;
      const coils = Math.max(0, Math.round((s / scale - tail - lead) / COIL_PITCH));
      const rows = lead + coils * COIL_PITCH + tail;
      slices = [];
      let i = 1;
      for (let u = 0; u < rows; u++) {
        const want = (u / rows) * s;
        while (i < points.length - 1 && points[i].s < want) i++;
        const a = points[i - 1];
        const c = points[i];
        slices.push({
          x: c.x,
          y: c.y,
          angle: Math.atan2(c.y - a.y, c.x - a.x) - Math.PI / 2,
          row: u < rows - tail ? COIL_TOP + ((u + CUT_Y - COIL_TOP) % COIL_PITCH) : TAIL_Y + (u - (rows - tail)),
        });
      }
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(b.width * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      shown = -1;
      draw();
    };

    const draw = () => {
      frame = 0;
      if (!photo.complete || !photo.naturalWidth) return;
      const rect = box.getBoundingClientRect();
      const progress = reducedMotion ? 1 : (window.innerHeight * 0.95 - rect.top) / (rect.height * 1.1);
      const count = Math.round(Math.min(1, Math.max(0.12, progress)) * slices.length);
      if (count === shown) return;
      // The spark only runs once the whole cord is showing.
      if (sparkRef.current) sparkRef.current.style.visibility = count === slices.length ? "visible" : "hidden";
      shown = count;
      ctx.clearRect(0, 0, rect.width, rect.height);
      for (let n = 0; n < count; n++) {
        const { x, y, angle, row } = slices[n];
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.drawImage(
          photo,
          CORD_X - HALF_WIDTH,
          Math.min(row, PHOTO_H - 3),
          HALF_WIDTH * 2,
          3,
          -HALF_WIDTH * scale,
          0,
          HALF_WIDTH * 2 * scale,
          3 * scale,
        );
        ctx.restore();
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    photo.onload = measure;
    photo.src = PHOTO;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(phone);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      photo.onload = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, [phoneRef, onPlug, reducedMotion]);

  return (
    <div
      ref={boxRef}
      className="hero-cord-run absolute -right-5 md:-right-8 left-0 bottom-0 pointer-events-none lg:right-0"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="hero-cord absolute inset-0 w-full h-full pointer-events-none" />
      <div ref={sparkRef} className="cord-spark" style={{ visibility: "hidden" }} />
    </div>
  );
}
