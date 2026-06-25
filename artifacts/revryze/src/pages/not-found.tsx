import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Layout>
      <section
        className="min-h-[80vh] flex items-center justify-center py-24"
        style={{ backgroundColor: "var(--ink)" }}
      >
        <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl">
          <div
            className="font-mono text-8xl md:text-9xl font-bold mb-6 leading-none"
            style={{ color: "var(--mint)", fontVariantNumeric: "tabular-nums" }}
          >
            404
          </div>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
            style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
          >
            Page not found.
          </h1>
          <p className="text-lg mb-12" style={{ color: "var(--slate)" }}>
            The page you are looking for does not exist or has moved.
          </p>
          <Link href="/">
            <Button
              size="lg"
              className="h-14 px-10 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
              style={{ backgroundColor: "var(--mint)", color: "var(--ink)" }}
            >
              Back to home
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
