import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white border-t border-[#262626] pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4 text-[#00F5A0]">Revryze</h3>
            <p className="text-gray-400 mb-6 max-w-sm">
              We sell founding memberships during your construction window — so your location opens at break-even, not burning cash.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <p>Charlotte, NC</p>
              <p><a href="mailto:sales@revryze.com" className="hover:text-white transition-colors">sales@revryze.com</a></p>
              <p><a href="tel:9803693243" className="hover:text-white transition-colors">(980) 369-3243</a></p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Interactive</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/simulator" className="hover:text-white transition-colors">Prelaunch Simulator</Link></li>
              <li><Link href="/apply" className="hover:text-white transition-colors">Apply to Work With Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#262626] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Revryze. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
