import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { BookCallLink } from "@/components/BookCallLink";
import { RollingNumber } from "@/components/RollingNumber";
import { CTA_MICROCOPY_DEFAULT } from "@/content/site";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/* Shared building blocks for every marketing page. */

export const display: React.CSSProperties = { fontFamily: "var(--app-font-display)" };
export const slate: React.CSSProperties = { color: "var(--slate)" };
/** Accent text: mint, or white inside .accent-lilac. */
export const mint: React.CSSProperties = { color: "var(--brand-text)" };
/** Green for the first item in a sequence, blending to lilac by the last. */
export const blend = (index: number, count: number) =>
  `color-mix(in oklab, var(--lilac) ${Math.round((index / Math.max(1, count - 1)) * 100)}%, var(--mint))`;
export const H2 = "text-4xl md:text-5xl leading-[1.1] text-balance";
export const WRAP = "max-w-6xl mx-auto px-5 md:px-8";
export const BAND = "py-20 md:py-28 border-t border-[#1c2821]";

const PILL =
  "inline-flex items-center justify-center rounded-full h-13 px-7 text-base font-semibold whitespace-nowrap active:scale-[0.98] transition";
export const PILL_MINT = `${PILL} bg-[#2BF0A6] text-[#060807] hover:brightness-110`;
export const PILL_OUTLINE = `${PILL} border border-[#8FA39A]/50 hover:border-[#F4F6F4]`;

export function PageFade({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      {children}
    </motion.div>
  );
}

export function Section({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <motion.section
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4 }}
      className={className}
      style={style}
    >
      {children}
    </motion.section>
  );
}

/** Page opener: large headline and intro over the faint grid, with an optional visual on the right. */
export function PageHero({
  title,
  children,
  aside,
}: {
  title: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div
        className={`${WRAP} relative pt-12 md:pt-20 pb-20 md:pb-28 ${aside ? "grid lg:grid-cols-2 gap-12 lg:gap-16 items-center" : ""}`}
      >
        <div>
          <h1
            className={`text-[2.75rem] sm:text-6xl leading-[1.04] text-balance max-w-4xl mb-6 ${aside ? "xl:text-7xl" : "lg:text-7xl"}`}
          >
            {title}
          </h1>
          <div className="text-lg md:text-xl leading-relaxed max-w-2xl" style={slate}>
            {children}
          </div>
        </div>
        {aside}
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <ArrowRight
      size={16}
      aria-hidden="true"
      className="inline-block ml-1 transition-transform group-hover:translate-x-1"
    />
  );
}

export function PillLink({ href, label, children }: { href: string; label?: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="group inline-flex items-center self-start whitespace-nowrap rounded-full h-12 px-6 font-semibold transition-colors bg-[#F4F6F4] text-[#060807] hover:bg-[#2BF0A6]"
    >
      {children} <Arrow />
    </Link>
  );
}

/** Section opener: headline on the left, supporting copy on the right. */
export function SplitHeading({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="grid lg:grid-cols-2 gap-5 lg:gap-16 lg:items-end mb-12 md:mb-16">
      <h2 className={H2}>{title}</h2>
      {children && (
        <p className="text-lg leading-relaxed max-w-lg" style={slate}>
          {children}
        </p>
      )}
    </div>
  );
}

export function CTAPair({
  placement,
  centered = false,
  microcopy = true,
}: {
  placement: string;
  centered?: boolean;
  microcopy?: boolean;
}) {
  return (
    <>
      <div className={`flex flex-col sm:flex-row gap-3 ${centered ? "sm:justify-center" : ""}`}>
        <BookCallLink placement={placement} className={PILL_MINT}>
          Book a 30-min call
        </BookCallLink>
        <Link href="/apply" className={`${PILL_OUTLINE} text-[#F4F6F4]`}>
          Apply
        </Link>
      </div>
      {microcopy && (
        <p className={`mt-5 text-sm leading-relaxed max-w-md ${centered ? "mx-auto" : ""}`} style={slate}>
          {CTA_MICROCOPY_DEFAULT}
        </p>
      )}
    </>
  );
}

/** Dark panel inside a white-to-accent gradient frame. */
export function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className="rounded-[2rem] p-2 md:p-2.5"
      style={{
        background: "linear-gradient(150deg, var(--bone) 0%, var(--brand-accent) 40%, var(--lilac) 100%)",
      }}
    >
      <div className={`rounded-[1.5rem] overflow-hidden ${className}`} style={{ backgroundColor: "var(--carbon)" }}>
        {children}
      </div>
    </div>
  );
}

/** Outlined card with a number that rolls into place. */
export function StatCard({
  value,
  label,
  large = false,
  highlight = false,
}: {
  value: string;
  label: string;
  large?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className="rounded-2xl border p-4 md:p-6 min-w-0"
      style={
        highlight
          ? { borderColor: "var(--lilac)", backgroundColor: "var(--lilac)", color: "var(--ink)" }
          : { borderColor: "var(--brand-accent)" }
      }
    >
      <div
        className={`tracking-tight mb-3 whitespace-nowrap ${large ? "text-5xl md:text-6xl" : "text-[1.375rem] sm:text-3xl xl:text-4xl"}`}
        style={{ ...display, ...(highlight ? {} : mint) }}
      >
        <RollingNumber value={value} />
      </div>
      <div className="text-sm leading-snug">{label}</div>
    </div>
  );
}

export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-4 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 leading-relaxed">
          <Check size={18} className="mt-1 shrink-0" style={{ color: "var(--brand-accent)" }} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PillList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((name) => (
        <li
          key={name}
          className="px-6 py-3 md:px-8 md:py-4 rounded-full border text-lg md:text-xl"
          style={{ ...display, borderColor: "var(--border-subtle)", backgroundColor: "var(--carbon)" }}
        >
          {name}
        </li>
      ))}
    </ul>
  );
}

export function DiscoveryClose() {
  return (
    <Section className="pb-20 md:pb-28">
      <div className={WRAP}>
        <Frame className="px-6 py-12 md:px-14 md:py-20">
          <p className="text-2xl md:text-3xl leading-snug tracking-tight max-w-4xl mb-10" style={display}>
            We don't take every location. We put a member count in writing, so we only sign locations we believe will
            hit it.{" "}
            <span style={slate}>
              The first call is a discovery call — we look at the market, the build timeline, the price point, and the
              operator, and decide together whether this is worth doing.
            </span>
          </p>
          <Link href="/apply" className={`group ${PILL_MINT}`}>
            Book a discovery call <Arrow />
          </Link>
          <p className="mt-5 text-sm leading-relaxed max-w-md" style={slate}>
            {CTA_MICROCOPY_DEFAULT}
          </p>
        </Frame>
      </div>
    </Section>
  );
}
