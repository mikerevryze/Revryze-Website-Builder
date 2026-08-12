import React from "react";
import { Link } from "wouter";
import { BOOKING_URL, BOOKING_URL_IS_EXTERNAL } from "@/config/site";
import { track } from "@/lib/analytics";

/**
 * Single booking CTA link. Renders a native anchor when BOOKING_URL is an
 * external scheduler (so the browser navigates normally) and a wouter Link
 * for the internal /apply fallback. Always fires book_call_click.
 */
export function BookCallLink({
  placement,
  className,
  style,
  children,
  onNavigate,
}: {
  placement: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  onNavigate?: () => void;
}) {
  const handleClick = () => {
    track("book_call_click", { placement });
    onNavigate?.();
  };

  if (BOOKING_URL_IS_EXTERNAL) {
    return (
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={className}
        style={style}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={BOOKING_URL} onClick={handleClick} className={className} style={style}>
      {children}
    </Link>
  );
}
