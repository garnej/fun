"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, MapPin, Star, Shield, Clock, ChevronRight, Wrench, Zap, Hammer } from "lucide-react";
import { TRADE_CATEGORIES, TRADIES } from "@/lib/data";
import TradieCard from "@/components/TradieCard";
import StarRating from "@/components/StarRating";
import ProjectShowcase from "@/components/ProjectShowcase";

const HOW_IT_WORKS = [
  {
    icon: Search,
    title: "Search your trade",
    description: "Tell us what you need and where. Find plumbers, electricians, builders and more near you.",
  },
  {
    icon: Star,
    title: "Compare top tradies",
    description: "Browse verified profiles, read real reviews, and compare quotes from local tradespeople.",
  },
  {
    icon: Wrench,
    title: "Get the job done",
    description: "Book directly, communicate clearly, and pay securely — all in one place.",
  },
];

const STATS = [
  { value: "50,000+", label: "Verified Tradies" },
  { value: "4.8★", label: "Average Rating" },
  { value: "2M+", label: "Jobs Completed" },
  { value: "98%", label: "Customer Satisfaction" },
];

const TESTIMONIALS = [
  {
    text: "Found an amazing plumber through TradieFinder within hours. The work was done perfectly and the reviews were spot on!",
    author: "Sarah T.",
    location: "Sydney, NSW",
    avatar: "ST",
    rating: 5,
  },
  {
    text: "As a tradie, joining TradieFinder has tripled my bookings. The platform is easy to use and the leads are high quality.",
    author: "Mike R.",
    location: "Melbourne, VIC",
    avatar: "MR",
    rating: 5,
  },
  {
    text: "Used it to find a landscaper for our garden makeover. Brilliant service, great pricing, and zero hassle.",
    author: "Linda K.",
    location: "Brisbane, QLD",
    avatar: "LK",
    rating: 5,
  },
];

export default function Home() {
  const router = useRouter();
  const [searchTrade, setSearchTrade] = useState("");
  const [searchLocation, setSearchLocation] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTrade) params.set("trade", searchTrade);
    if (searchLocation) params.set("location", searchLocation);
    router.push(`/tradies?${params.toString()}`);
  };

  const featuredTradies = TRADIES.filter((t) => t.rating >= 4.8).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-orange-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5 text-sm text-orange-300 font-medium mb-6">
              <Shield className="w-4 h-4" />
              Australia&apos;s #1 Tradie Marketplace
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Find trusted local <span className="text-orange-400">tradespeople</span> near you
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl">
              Compare quotes, read reviews, and hire verified tradespeople — from plumbers and electricians to builders and beyond.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-2xl">
              <div className="flex items-center gap-2 flex-1 px-3">
                <Wrench className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="What do you need? (e.g. Plumber)"
                  value={searchTrade}
                  onChange={(e) => setSearchTrade(e.target.value)}
                  className="flex-1 text-gray-900 text-sm outline-none py-2 placeholder-gray-400"
                />
              </div>
              <div className="hidden sm:block w-px bg-gray-200 self-stretch" />
              <div className="flex items-center gap-2 flex-1 px-3">
                <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Where? (e.g. Sydney)"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="flex-1 text-gray-900 text-sm outline-none py-2 placeholder-gray-400"
                />
              </div>
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors"
              >
                <Search className="w-4 h-4" />
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-orange-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-extrabold">{stat.value}</div>
                <div className="text-orange-200 text-sm mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Trade */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">Browse by trade</h2>
              <p className="text-gray-500 mt-1">Find the right professional for every job</p>
            </div>
            <Link href="/tradies" className="text-orange-600 font-semibold text-sm hover:text-orange-700 flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {TRADE_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/tradies?trade=${cat.id}`}
                className="flex flex-col items-center justify-center bg-gray-50 hover:bg-orange-50 border border-gray-100 hover:border-orange-200 rounded-2xl py-5 px-2 gap-2 transition-all group"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-xs font-semibold text-gray-600 group-hover:text-orange-700 text-center">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">How TradieFinder works</h2>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto">Hiring a great tradie has never been easier</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <step.icon className="w-8 h-8 text-orange-600" />
                </div>
                <div className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-2">Step {i + 1}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tradies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">Top-rated tradies</h2>
              <p className="text-gray-500 mt-1">Trusted professionals with outstanding reviews</p>
            </div>
            <Link href="/tradies" className="text-orange-600 font-semibold text-sm hover:text-orange-700 flex items-center gap-1">
              See all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTradies.map((tradie) => (
              <TradieCard key={tradie.id} tradie={tradie} />
            ))}
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <ProjectShowcase />

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">What Australians are saying</h2>
            <p className="text-gray-500 mt-2">Real reviews from real customers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <StarRating rating={t.rating} size="md" />
                <p className="text-gray-700 text-sm leading-relaxed mt-3 mb-5 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-600 text-white font-bold text-sm flex items-center justify-center">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.author}</div>
                    <div className="text-gray-400 text-xs flex items-center gap-1">
                      <MapPin className="w-3 h-3" />{t.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="py-16 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-4 mb-6">
            <Wrench className="w-10 h-10 text-orange-300" />
            <Zap className="w-10 h-10 text-orange-300" />
            <Hammer className="w-10 h-10 text-orange-300" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Ready to get started?</h2>
          <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of Australians who find and hire trusted tradies every day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tradies"
              className="bg-white text-orange-600 font-bold px-8 py-4 rounded-full hover:bg-orange-50 transition-colors text-sm"
            >
              Find a Tradie
            </Link>
            <Link
              href="/tradies"
              className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-8 py-4 rounded-full border border-orange-500 transition-colors text-sm"
            >
              List Your Business
            </Link>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 items-center text-gray-400 text-sm">
            {[
              { icon: Shield, label: "All tradies verified" },
              { icon: Star, label: "5-star rated platform" },
              { icon: Clock, label: "24/7 support" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <item.icon className="w-5 h-5 text-orange-500" />
                <span className="font-medium text-gray-600">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
