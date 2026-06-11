import { useEffect, useState } from "react";

export function useCountUp(target: number, duration = 1500, started = false) {
  const [value, setValue] = useState(0);
  
  useEffect(() => {
    if (!started) return;
    const startTime = Date.now();
    
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      
      setValue(Math.floor(eased * target));
      
      if (progress < 1) requestAnimationFrame(tick);
    };
    
    requestAnimationFrame(tick);
  }, [target, duration, started]);
  
  return value;
}
