import React, { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookCallLink } from "@/components/BookCallLink";

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [mediaOnScreen, setMediaOnScreen] = useState(false);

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

  // Step aside while a player is on screen so the bar never covers its controls.
  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        });
        setMediaOnScreen(onScreen.size > 0);
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll("[data-media]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {isVisible && !mediaOnScreen && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4 pointer-events-none flex justify-center"
        >
          <div
            className="pointer-events-auto shadow-2xl rounded-full px-6 py-3 flex items-center justify-between gap-4 max-w-2xl w-full border"
            style={{
              backgroundColor: "var(--carbon)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <p className="font-medium text-sm md:text-base hidden md:block" style={{ color: "var(--bone)" }}>
              Open with paying members, guaranteed.
            </p>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <BookCallLink placement="sticky_cta" className="w-1/2 md:w-auto">
                <Button
                  className="w-full font-semibold rounded-full px-5 whitespace-nowrap active:scale-[0.98] transition-transform"
                  style={{ backgroundColor: "var(--mint)", color: "#000" }}
                >
                  Book a 30-min call
                </Button>
              </BookCallLink>
              <Link href="/apply" className="w-1/2 md:w-auto">
                <Button
                  variant="outline"
                  className="w-full font-semibold rounded-full px-8 active:scale-[0.98] transition-transform"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--bone)", backgroundColor: "transparent" }}
                >
                  Apply
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
