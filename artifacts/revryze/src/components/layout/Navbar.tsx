import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import blackLogo from "@assets/Revryze_black_1781188314921.jpg";
import whiteLogo from "@assets/Revryze-01_(2)_1781188314917.png";

export function Navbar({ theme = "light" }: { theme?: "light" | "dark" }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [location] = useLocation();

  const isDark = theme === "dark";

  const links = [
    { href: "/how-it-works", label: "How It Works" },
    { href: "/funnel", label: "Inside the Funnel" },
    { href: "/services", label: "Services" },
    { href: "/simulator", label: "Simulator" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b",
        isDark 
          ? "bg-[#0a0a0a]/90 backdrop-blur-md border-[#262626] text-white" 
          : "bg-white/90 backdrop-blur-md border-gray-100 text-gray-900"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center">
            <img 
              src={isDark ? whiteLogo : blackLogo} 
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
                  "text-sm font-medium transition-colors hover:text-[#00F5A0]",
                  location === link.href ? "text-[#00F5A0]" : ""
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/apply">
              <Button className="bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-semibold rounded-full px-6">
                Apply
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className={cn(
          "md:hidden border-t",
          isDark ? "bg-[#0a0a0a] border-[#262626]" : "bg-white border-gray-100"
        )}>
          <div className="px-4 py-6 space-y-4">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "block text-lg font-medium",
                  location === link.href ? "text-[#00F5A0]" : ""
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <Link href="/apply" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-[#00F5A0] text-black hover:bg-[#00F5A0]/90 font-semibold rounded-full">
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
