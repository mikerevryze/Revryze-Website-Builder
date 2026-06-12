import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export default function TheRail() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "100vh"]);

  return (
    <div className="fixed left-6 md:left-20 top-20 bottom-0 w-[2px] bg-primary/20 z-30 pointer-events-none">
      {!reducedMotion && (
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 w-[4px] h-32 bg-primary rounded-full shadow-[0_0_15px_rgba(43,240,166,0.6)]"
          style={{ top: y, y: "-50%" }}
        />
      )}
    </div>
  );
}
