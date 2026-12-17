import { useEffect } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/use-seo";

declare global {
  interface Window {
    oaiq?: (...args: unknown[]) => void;
  }
}

let appointmentScheduledFired = false;

export default function Booked() {
  useSEO(
    "You're booked! | Revryze",
    "Your call with Revryze is confirmed. We'll see you on the call.",
  );

  useEffect(() => {
    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !robotsMeta;
    const previousContent = robotsMeta?.getAttribute("content") ?? null;

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute("content", "noindex");

    return () => {
      if (!robotsMeta) return;
      if (created) {
        robotsMeta.remove();
      } else if (previousContent !== null) {
        robotsMeta.setAttribute("content", previousContent);
      } else {
        robotsMeta.removeAttribute("content");
      }
    };
  }, []);

  useEffect(() => {
    if (appointmentScheduledFired) return;
    appointmentScheduledFired = true;
    window.oaiq && window.oaiq("measure", "appointment_scheduled", { type: "customer_action" });
  }, []);

  return (
    <Layout>
      <section
        className="min-h-[80vh] flex items-center justify-center py-24"
        style={{ backgroundColor: "var(--ink)" }}
      >
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <div
            className="rounded-3xl border px-8 py-14 md:px-12 md:py-16 text-center"
            style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
          >
            <div
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full text-3xl font-bold"
              style={{ backgroundColor: "rgba(43, 240, 166, 0.14)", color: "var(--mint)" }}
              aria-hidden="true"
            >
              ✓
            </div>
            <h1
              className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
              style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
            >
              You&apos;re booked!
            </h1>
            <p className="text-lg md:text-xl leading-relaxed mb-10" style={{ color: "var(--slate)" }}>
              We&apos;ll see you on the call. A confirmation email is on its way.
            </p>
            <Link href="/">
              <Button
                size="lg"
                className="h-14 px-10 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                style={{ backgroundColor: "var(--mint)", color: "var(--ink)" }}
              >
                Back to homepage
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
