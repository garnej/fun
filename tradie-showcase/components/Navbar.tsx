"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, HardHat, Sparkles } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-orange-600">
            <HardHat className="w-7 h-7" />
            <span>TradieFinder</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600 font-medium">
            <Link href="/tradies" className="hover:text-orange-600 transition-colors">Find a Tradie</Link>
            <Link href="/tradies?trade=plumber" className="hover:text-orange-600 transition-colors">Plumbers</Link>
            <Link href="/tradies?trade=electrician" className="hover:text-orange-600 transition-colors">Electricians</Link>
            <Link href="/tradies?trade=builder" className="hover:text-orange-600 transition-colors">Builders</Link>
            <Link href="/kitchen-match" className="flex items-center gap-1 text-orange-600 font-semibold hover:text-orange-700 transition-colors">
              <Sparkles className="w-4 h-4" />
              Kitchen Match
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/business/kitchen-upload"
              className="text-sm font-medium text-gray-600 hover:text-orange-600 transition-colors"
            >
              List your kitchen
            </Link>
            <Link
              href="/tradies"
              className="bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors"
            >
              Join as a Tradie
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-orange-600"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <Link href="/tradies" className="block text-sm font-medium text-gray-700 hover:text-orange-600" onClick={() => setOpen(false)}>Find a Tradie</Link>
          <Link href="/tradies?trade=plumber" className="block text-sm font-medium text-gray-700 hover:text-orange-600" onClick={() => setOpen(false)}>Plumbers</Link>
          <Link href="/tradies?trade=electrician" className="block text-sm font-medium text-gray-700 hover:text-orange-600" onClick={() => setOpen(false)}>Electricians</Link>
          <Link href="/tradies?trade=builder" className="block text-sm font-medium text-gray-700 hover:text-orange-600" onClick={() => setOpen(false)}>Builders</Link>
          <Link href="/kitchen-match" className="flex items-center gap-1 text-sm font-semibold text-orange-600 hover:text-orange-700" onClick={() => setOpen(false)}>
            <Sparkles className="w-4 h-4" />
            Kitchen Match
          </Link>
          <Link href="/business/kitchen-upload" className="block text-sm font-medium text-gray-700 hover:text-orange-600" onClick={() => setOpen(false)}>List your kitchen</Link>
          <Link
            href="/tradies"
            className="block w-full text-center bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors mt-2"
            onClick={() => setOpen(false)}
          >
            Join as a Tradie
          </Link>
        </div>
      )}
    </header>
  );
}
