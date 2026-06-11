import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { StickyCTA } from "./StickyCTA";

interface LayoutProps {
  children: React.ReactNode;
  theme?: "light" | "dark";
}

export function Layout({ children, theme = "light" }: LayoutProps) {
  return (
    <div className={`min-h-[100dvh] flex flex-col ${theme === "dark" ? "dark bg-[#0a0a0a] text-white" : "bg-white text-gray-900"}`}>
      <Navbar theme={theme} />
      <main className="flex-1 pt-20">
        {children}
      </main>
      <StickyCTA />
      <Footer />
    </div>
  );
}
