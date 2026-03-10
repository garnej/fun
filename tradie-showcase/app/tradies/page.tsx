"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense } from "react";
import { Search, MapPin, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { TRADIES, TRADE_CATEGORIES } from "@/lib/data";
import TradieCard from "@/components/TradieCard";

const SORT_OPTIONS = [
  { value: "rating", label: "Highest Rated" },
  { value: "reviews", label: "Most Reviews" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "experience", label: "Most Experienced" },
];

const LOCATIONS = ["All Locations", "Sydney, NSW", "Melbourne, VIC", "Brisbane, QLD", "Perth, WA", "Adelaide, SA"];

function TradiesContent() {
  const searchParams = useSearchParams();
  const initialTrade = searchParams.get("trade") || "";
  const initialLocation = searchParams.get("location") || "";

  const [searchTrade, setSearchTrade] = useState(initialTrade);
  const [selectedTrade, setSelectedTrade] = useState(initialTrade);
  const [selectedLocation, setSelectedLocation] = useState(
    initialLocation ? `${initialLocation}` : "All Locations"
  );
  const [sortBy, setSortBy] = useState("rating");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [licensedOnly, setLicensedOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...TRADIES];

    if (selectedTrade) {
      const term = selectedTrade.toLowerCase();
      result = result.filter(
        (t) =>
          t.trade.toLowerCase().includes(term) ||
          t.specialties.some((s) => s.toLowerCase().includes(term)) ||
          t.businessName.toLowerCase().includes(term)
      );
    }

    if (selectedLocation && selectedLocation !== "All Locations") {
      result = result.filter((t) => t.location.toLowerCase().includes(selectedLocation.toLowerCase().split(",")[0].toLowerCase()));
    }

    if (verifiedOnly) result = result.filter((t) => t.verified);
    if (licensedOnly) result = result.filter((t) => t.licensed);

    result.sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "reviews") return b.reviewCount - a.reviewCount;
      if (sortBy === "price_asc") return a.hourlyRate - b.hourlyRate;
      if (sortBy === "price_desc") return b.hourlyRate - a.hourlyRate;
      if (sortBy === "experience") return b.yearsExperience - a.yearsExperience;
      return 0;
    });

    return result;
  }, [selectedTrade, selectedLocation, sortBy, verifiedOnly, licensedOnly]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedTrade(searchTrade);
  };

  const activeCategory = TRADE_CATEGORIES.find(
    (c) => c.id.toLowerCase() === selectedTrade.toLowerCase() || c.label.toLowerCase() === selectedTrade.toLowerCase()
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 mb-6">
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 flex-1 shadow-sm">
          <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search trades, specialties or business names..."
            value={searchTrade}
            onChange={(e) => setSearchTrade(e.target.value)}
            className="flex-1 text-sm outline-none text-gray-900 placeholder-gray-400"
          />
          {searchTrade && (
            <button type="button" onClick={() => { setSearchTrade(""); setSelectedTrade(""); }}>
              <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 shadow-sm min-w-48">
          <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="flex-1 text-sm outline-none text-gray-900 bg-transparent"
          >
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-2 rounded-xl text-sm transition-colors"
        >
          Search
        </button>
      </form>

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        <button
          onClick={() => { setSelectedTrade(""); setSearchTrade(""); }}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
            !selectedTrade ? "bg-orange-600 text-white border-orange-600" : "bg-white text-gray-600 border-gray-200 hover:border-orange-300"
          }`}
        >
          All Trades
        </button>
        {TRADE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => { setSelectedTrade(cat.label); setSearchTrade(cat.label); }}
            className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              selectedTrade.toLowerCase() === cat.id || selectedTrade.toLowerCase() === cat.label.toLowerCase()
                ? "bg-orange-600 text-white border-orange-600"
                : "bg-white text-gray-600 border-gray-200 hover:border-orange-300"
            }`}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Filters + Sort row */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-semibold text-gray-700 hover:border-orange-300 shadow-sm transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </button>

          {/* Active filter chips */}
          {verifiedOnly && (
            <span className="flex items-center gap-1 bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1.5 rounded-full">
              Verified
              <button onClick={() => setVerifiedOnly(false)}><X className="w-3 h-3" /></button>
            </span>
          )}
          {licensedOnly && (
            <span className="flex items-center gap-1 bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full">
              Licensed
              <button onClick={() => setLicensedOnly(false)}><X className="w-3 h-3" /></button>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 hidden sm:block">
            {filtered.length} tradie{filtered.length !== 1 ? "s" : ""} found
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium text-gray-700 outline-none hover:border-orange-300 shadow-sm"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4 text-sm">Filter by</h3>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="w-4 h-4 accent-orange-600"
              />
              <span className="text-sm text-gray-700">Verified only</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={licensedOnly}
                onChange={(e) => setLicensedOnly(e.target.checked)}
                className="w-4 h-4 accent-orange-600"
              />
              <span className="text-sm text-gray-700">Licensed & Insured</span>
            </label>
          </div>
        </div>
      )}

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">
          {activeCategory ? `${activeCategory.icon} ${activeCategory.label}s` : selectedTrade ? `Results for "${selectedTrade}"` : "All Tradies"}
          {selectedLocation !== "All Locations" ? ` in ${selectedLocation.split(",")[0]}` : ""}
        </h1>
        <p className="text-gray-500 text-sm mt-1 sm:hidden">{filtered.length} tradie{filtered.length !== 1 ? "s" : ""} found</p>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tradie) => (
            <TradieCard key={tradie.id} tradie={tradie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No tradies found</h3>
          <p className="text-gray-500 text-sm mb-6">Try adjusting your search or filters</p>
          <button
            onClick={() => { setSearchTrade(""); setSelectedTrade(""); setSelectedLocation("All Locations"); setVerifiedOnly(false); setLicensedOnly(false); }}
            className="bg-orange-600 text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-orange-700 transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}

export default function TradiesPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-sm font-medium text-gray-500 mb-1">Find local tradies</h2>
          <p className="text-gray-400 text-sm">Browse verified tradespeople across Australia</p>
        </div>
      </div>
      <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-400">Loading...</div>}>
        <TradiesContent />
      </Suspense>
    </div>
  );
}
