import { useRef } from "react";
import { useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** How many digits each column rolls through before landing. */
const STEPS = 9;

/**
 * Rolls every digit in `value` into place the first time it scrolls into view.
 * Symbols, letters and spaces stay still, so "$40K–$80K" and "< 3 min" both work.
 * Screen readers and reduced-motion visitors get the plain value.
 */
export function RollingNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion || !/\d/.test(value)) return <span ref={ref}>{value}</span>;

  let column = 0;
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="whitespace-pre">
        {Array.from(value).map((char, i) => {
          if (!/\d/.test(char)) return <span key={i}>{char}</span>;
          const digit = Number(char);
          const delay = 150 + column++ * 110;
          return (
            // clip-path rather than overflow keeps the text baseline intact
            <span key={i} className="relative inline-block" style={{ clipPath: "inset(0 -0.05em)" }}>
              <span className="invisible">{char}</span>
              <span
                data-roll
                className="absolute inset-x-0 top-0 flex flex-col items-center"
                style={{
                  transform: `translateY(${inView ? (-100 * STEPS) / (STEPS + 1) : 0}%)`,
                  transition: `transform 1600ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
                }}
              >
                {Array.from({ length: STEPS + 1 }, (_, step) => (
                  <span key={step}>{(digit - STEPS + step + 10) % 10}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
