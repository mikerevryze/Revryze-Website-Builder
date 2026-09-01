import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CONTACT_PHONE, CONTACT_PHONE_TEL } from "@/config/site";
import { track } from "@/lib/analytics";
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
    { href: "/always-on", label: "Always On" },
    { href: "/launch-lab", label: "Launch Lab" },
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
            <img src={whiteLogo} alt="Revryze" className="h-8 md:h-10 w-auto object-contain" />
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  location === link.href ? "text-[#2BF0A6]" : "text-[#8FA39A] hover:text-[#F4F6F4]"
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={CONTACT_PHONE_TEL}
              onClick={() => track("phone_click", { placement: "nav" })}
              className="text-sm font-medium inline-flex items-center gap-1.5 text-[#8FA39A] hover:text-[#F4F6F4] transition-colors"
            >
              <Phone size={14} />
              {CONTACT_PHONE}
            </a>
            <BookCallLink
              placement="nav"
              className="text-sm font-semibold text-[#F4F6F4] hover:text-[#2BF0A6] transition-colors whitespace-nowrap"
            >
              Book a 30-min call
            </BookCallLink>
            <Link href="/apply">
              <Button
                className="font-semibold rounded-full px-6 active:scale-[0.98] transition-transform"
                style={{ backgroundColor: "var(--mint)", color: "#000" }}
              >
                Apply
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2"
            style={{ color: "var(--bone)" }}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          className="lg:hidden border-t"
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
            <a
              href={CONTACT_PHONE_TEL}
              onClick={() => { track("phone_click", { placement: "mobile_menu" }); setIsOpen(false); }}
              className="flex items-center gap-2 text-lg font-medium text-[#F4F6F4]"
            >
              <Phone size={18} style={{ color: "var(--mint)" }} />
              {CONTACT_PHONE}
            </a>
            <div className="pt-4 space-y-3">
              <BookCallLink placement="mobile_menu" onNavigate={() => setIsOpen(false)}>
                <Button
                  variant="outline"
                  className="w-full font-semibold rounded-full active:scale-[0.98] transition-transform"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--bone)", backgroundColor: "transparent" }}
                >
                  Book a 30-min call
                </Button>
              </BookCallLink>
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
