import Link from "next/link";
import { HardHat } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <HardHat className="w-6 h-6 text-orange-500" />
              <span>TradieFinder</span>
            </div>
            <p className="text-sm leading-relaxed">
              Australia's trusted marketplace for local tradespeople. Find, compare, and hire the best tradies in your area.
            </p>
          </div>

          {/* Trades */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Popular Trades</h4>
            <ul className="space-y-2 text-sm">
              {["Plumbers", "Electricians", "Builders", "Painters", "Landscapers", "Tilers"].map((t) => (
                <li key={t}>
                  <Link href="/tradies" className="hover:text-orange-400 transition-colors">{t}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Top Cities</h4>
            <ul className="space-y-2 text-sm">
              {["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Canberra"].map((c) => (
                <li key={c}>
                  <Link href="/tradies" className="hover:text-orange-400 transition-colors">{c}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              {["About Us", "How It Works", "For Tradies", "Blog", "Help Centre", "Contact"].map((l) => (
                <li key={l}>
                  <Link href="/tradies" className="hover:text-orange-400 transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} TradieFinder. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-orange-400 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-orange-400 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-orange-400 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
