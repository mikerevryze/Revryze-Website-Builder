import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { StickyCTA } from "./StickyCTA";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-[100dvh] flex flex-col" style={{ backgroundColor: "var(--ink)", color: "var(--bone)" }}>
      <Navbar />
      <main className="flex-1 pt-24">
        {children}
      </main>
      <StickyCTA />
      <Footer />
    </div>
  );
}
