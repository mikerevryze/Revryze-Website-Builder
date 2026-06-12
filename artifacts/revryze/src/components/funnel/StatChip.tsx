import { useEffect, useState, useRef } from "react";

export function StatChip({ value, suffix = "", prefix = "", decimals = 0 }: { value: number, suffix?: string, prefix?: string, decimals?: number }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const duration = 1500;
        const interval = 16;
        const steps = duration / interval;
        const increment = value / steps;
        
        const timer = setInterval(() => {
          start += increment;
          if (start >= value) {
            setCurrent(value);
            clearInterval(timer);
          } else {
            setCurrent(start);
          }
        }, interval);
        observer.disconnect();
      }
    });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums font-bold">
      {prefix}{current.toFixed(decimals)}{suffix}
    </span>
  );
}
