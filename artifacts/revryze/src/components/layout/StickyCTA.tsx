import React, { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past the hero (approx 600px), hide near top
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
          <div className="pointer-events-auto bg-[#171717] border border-[#262626] shadow-2xl rounded-full px-6 py-3 flex items-center justify-between gap-6 max-w-2xl w-full">
            <p className="text-white font-medium text-sm md:text-base hidden sm:block">
              Open with paying members, guaranteed.
            </p>
            <Link href="/apply" className="w-full sm:w-auto">
              <Button className="w-full bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-semibold rounded-full px-8">
                Apply
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
