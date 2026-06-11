import React, { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else if (window.scrollY < 200) {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4 pointer-events-none flex justify-center"
        >
          <div
            className="pointer-events-auto shadow-2xl rounded-full px-6 py-3 flex items-center justify-between gap-6 max-w-2xl w-full border"
            style={{
              backgroundColor: "var(--carbon)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <p className="font-medium text-sm md:text-base hidden sm:block" style={{ color: "var(--bone)" }}>
              Open with paying members, guaranteed.
            </p>
            <Link href="/apply" className="w-full sm:w-auto">
              <Button
                className="w-full font-semibold rounded-full px-8 active:scale-[0.98] transition-transform"
                style={{ backgroundColor: "var(--mint)", color: "#000" }}
              >
                Apply
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
