import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer
      className="pt-16 pb-8 border-t"
      style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4" style={{ color: "var(--mint)", fontFamily: "var(--app-font-display)" }}>
              Revryze
            </h3>
            <p className="mb-6 max-w-sm text-sm leading-relaxed" style={{ color: "var(--slate)" }}>
              We sell founding memberships during your construction window. Your location opens at break-even, not burning cash.
            </p>
            <div className="space-y-2 text-sm" style={{ color: "var(--slate)" }}>
              <p>Charlotte, NC</p>
              <p>
                <a href="mailto:sales@revryze.com" className="hover:text-[#F4F6F4] transition-colors">
                  sales@revryze.com
                </a>
              </p>
              <p>
                <a href="tel:9803693243" className="hover:text-[#F4F6F4] transition-colors">
                  (980) 369-3243
                </a>
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-widest uppercase" style={{ color: "var(--bone)" }}>
              Company
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: "var(--slate)" }}>
              <li><Link href="/how-it-works" className="hover:text-[#F4F6F4] transition-colors">How it works</Link></li>
              <li><Link href="/services" className="hover:text-[#F4F6F4] transition-colors">Services</Link></li>
              <li><Link href="/case-studies" className="hover:text-[#F4F6F4] transition-colors">Case studies</Link></li>
              <li><Link href="/about" className="hover:text-[#F4F6F4] transition-colors">About</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-widest uppercase" style={{ color: "var(--bone)" }}>
              Interactive
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: "var(--slate)" }}>
              <li><Link href="/funnel" className="hover:text-[#F4F6F4] transition-colors">Inside the funnel</Link></li>
              <li><Link href="/simulator" className="hover:text-[#F4F6F4] transition-colors">Prelaunch simulator</Link></li>
              <li><Link href="/apply" className="hover:text-[#F4F6F4] transition-colors">Apply to work with us</Link></li>
            </ul>
          </div>
        </div>

        <div
          className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs"
          style={{ borderColor: "var(--border-subtle)", color: "var(--slate)" }}
        >
          <p>© {new Date().getFullYear()} Revryze. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-[#F4F6F4] transition-colors">Privacy policy</Link>
            <Link href="/terms" className="hover:text-[#F4F6F4] transition-colors">Terms of service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
