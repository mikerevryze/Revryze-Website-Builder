import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookCallLink } from "@/components/BookCallLink";

import whiteLogo from "@assets/Revryze-01_(2)_1781188314917.png";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/results", label: "Results" },
  ];

  return (
    <nav className="fixed top-3 md:top-4 left-0 right-0 z-50 px-3 md:px-6 pointer-events-none">
      <div
        className="pointer-events-auto max-w-6xl mx-auto rounded-[2rem] border overflow-hidden"
        style={{
          backgroundColor: "rgba(16,21,19,0.94)",
          backdropFilter: "blur(12px)",
          borderColor: "var(--border-subtle)",
          boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
        }}
      >
        <div className="flex h-16 items-center justify-between pl-6 pr-3">
          <Link href="/" className="flex items-center">
            <img src={whiteLogo} alt="Revryze" className="h-8 w-auto object-contain" />
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  location === link.href ? "text-[#2BF0A6]" : "text-[#8FA39A] hover:text-[#F4F6F4]",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/apply" className="text-sm font-semibold text-[#F4F6F4] hover:text-[#2BF0A6] transition-colors">
              Apply
            </Link>
            <BookCallLink
              placement="nav"
              className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "var(--mint)", color: "#000" }}
            >
              Book a 30-min call
            </BookCallLink>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2"
            style={{ color: "var(--bone)" }}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden border-t" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="px-6 py-6 space-y-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block text-lg font-medium",
                    location === link.href ? "text-[#2BF0A6]" : "text-[#F4F6F4]",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 space-y-3">
                <BookCallLink placement="mobile_menu" onNavigate={() => setIsOpen(false)}>
                  <Button
                    className="w-full font-semibold rounded-full active:scale-[0.98] transition-transform"
                    style={{ backgroundColor: "var(--mint)", color: "#000" }}
                  >
                    Book a 30-min call
                  </Button>
                </BookCallLink>
                <Link href="/apply" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full font-semibold rounded-full active:scale-[0.98] transition-transform"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--bone)",
                      backgroundColor: "transparent",
                    }}
                  >
                    Apply
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
