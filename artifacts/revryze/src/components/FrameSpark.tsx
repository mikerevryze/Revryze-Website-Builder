import { useEffect, useRef, useState } from "react";

/** Nested strokes that share one leading edge. Stacked, they build from a faint lilac tail to a white tip. */
const COUNT = 16;
const LAYERS = Array.from({ length: COUNT }, (_, i) => {
  const t = i / (COUNT - 1); // 0 at the longest stroke, 1 at the tip
  return {
    length: 38 * (1 - t) ** 1.4 + 3,
    color:
      t < 0.5
        ? `color-mix(in oklab, var(--mint) ${Math.round(t * 200)}%, var(--lilac))`
        : `color-mix(in oklab, #fff ${Math.round((t - 0.5) * 200)}%, var(--mint))`,
    opacity: 0.14 + 0.36 * t,
  };
});

/** Two sparks that leave the cord's plug in opposite directions and meet on the far side of the frame. */
export function FrameSpark({ plug }: { plug: number | null }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [shape, setShape] = useState<{ width: number; paths: string[] }>({ width: 10, paths: ["", ""] });

  useEffect(() => {
    const svg = svgRef.current;
    const frame = svg?.parentElement;
    if (!svg || !frame || plug === null) return;
    const measure = () => {
      const box = frame.getBoundingClientRect();
      const width = parseFloat(getComputedStyle(frame).paddingTop);
      const e = width / 2;
      const r = parseFloat(getComputedStyle(frame).borderTopLeftRadius) - e;
      const right = box.width - e;
      const bottom = box.height - e;
      const x = Math.min(right - r, Math.max(e + r, plug - box.left));
      const loop = document.createElementNS("http://www.w3.org/2000/svg", "path");
      loop.setAttribute(
        "d",
        `M${x} ${e}H${right - r}A${r} ${r} 0 0 1 ${right} ${e + r}V${bottom - r}A${r} ${r} 0 0 1 ${right - r} ${bottom}` +
          `H${e + r}A${r} ${r} 0 0 1 ${e} ${bottom - r}V${e + r}A${r} ${r} 0 0 1 ${e + r} ${e}Z`,
      );
      const total = loop.getTotalLength();
      const half = (direction: 1 | -1) =>
        Array.from({ length: 301 }, (_, i) => {
          const along = (i / 300) * (total / 2);
          const p = loop.getPointAtLength(direction === 1 ? along : total - along);
          return `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        }).join("");
      setShape({ width, paths: [half(1), half(-1)] });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [plug]);

  return (
    <svg
      ref={svgRef}
      className="frame-spark absolute inset-0 w-full h-full overflow-visible pointer-events-none"
      aria-hidden="true"
    >
      {shape.paths.map((d, side) =>
        LAYERS.map((layer) => (
          <path
            key={`${side}-${layer.length}`}
            d={d}
            pathLength={100}
            fill="none"
            stroke={layer.color}
            strokeWidth={shape.width}
            strokeOpacity={layer.opacity}
            strokeDasharray={`${layer.length} 400`}
            style={{ "--spark": layer.length } as React.CSSProperties}
          />
        )),
      )}
    </svg>
  );
}
