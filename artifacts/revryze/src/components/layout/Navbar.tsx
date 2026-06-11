import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import whiteLogo from "@assets/Revryze-01_(2)_1781188314917.png";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/how-it-works", label: "How it works" },
    { href: "/funnel", label: "Inside the funnel" },
    { href: "/services", label: "Services" },
    { href: "/simulator", label: "Simulator" },
    { href: "/case-studies", label: "Case studies" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b"
      style={{
        backgroundColor: "rgba(6,8,7,0.92)",
        backdropFilter: "blur(12px)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center">
            <img
              src={whiteLogo}
              alt="Revryze"
              className="h-8 md:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  location === link.href
                    ? "text-[#2BF0A6]"
                    : "text-[#8FA39A] hover:text-[#F4F6F4]"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/apply">
              <Button
                className="font-semibold rounded-full px-6 active:scale-[0.98] transition-transform"
                style={{ backgroundColor: "var(--mint)", color: "#000" }}
              >
                Apply
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            style={{ color: "var(--bone)" }}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div
          className="md:hidden border-t"
          style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
        >
          <div className="px-4 py-6 space-y-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block text-lg font-medium",
                  location === link.href ? "text-[#2BF0A6]" : "text-[#F4F6F4]"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <Link href="/apply" onClick={() => setIsOpen(false)}>
                <Button
                  className="w-full font-semibold rounded-full active:scale-[0.98] transition-transform"
                  style={{ backgroundColor: "var(--mint)", color: "#000" }}
                >
                  Apply
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
