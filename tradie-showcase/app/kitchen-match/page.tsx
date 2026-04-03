"use client";

import { useState } from "react";
import { Sparkles, Search, Info } from "lucide-react";
import KitchenUploader from "@/components/KitchenUploader";
import KitchenMatchCard from "@/components/KitchenMatchCard";
import type { MatchResult, KitchenFeatures } from "@/lib/kitchen-matching";

interface MatchResponse {
  queryFeatures: KitchenFeatures;
  queryDescription: string;
  matches: MatchResult[];
}

export default function KitchenMatchPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MatchResponse | null>(null);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/kitchen/match", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setResult(data as MatchResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-orange-900 text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5 text-sm text-orange-300 font-medium mb-5">
            <Sparkles className="w-4 h-4" />
            AI-Powered Kitchen Matching
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Find your perfect kitchen
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Upload a photo of a kitchen you love and we&apos;ll instantly match it to the closest styles from local kitchen businesses.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        {/* Upload card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <Search className="w-5 h-5 text-orange-500" />
            Upload your inspiration photo
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Our AI will analyse the style, colours, and materials and find the best matches.
          </p>
          <KitchenUploader
            onSubmit={handleSubmit}
            isLoading={isLoading}
            buttonLabel="Find Matching Kitchens"
          />
          {error && (
            <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
              {error}
            </p>
          )}
        </div>

        {/* Results */}
        {result && (
          <div>
            {/* Query summary */}
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 mb-6 flex gap-3">
              <Info className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-gray-800 text-sm">Your kitchen</p>
                <p className="text-gray-600 text-sm mt-0.5">{result.queryDescription}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {[
                    ...result.queryFeatures.style,
                    ...result.queryFeatures.colors,
                    ...result.queryFeatures.materials,
                  ].map((tag) => (
                    <span key={tag} className="text-xs bg-white text-orange-700 border border-orange-200 rounded-full px-2.5 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {result.matches.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
                <p className="text-2xl font-bold text-gray-700 mb-2">No matches yet</p>
                <p className="text-gray-500 max-w-sm mx-auto">
                  No businesses have uploaded their kitchen photos yet. Check back soon or{" "}
                  <a href="/business/kitchen-upload" className="text-orange-600 underline">
                    list your kitchen business
                  </a>
                  .
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Top {result.matches.length} match{result.matches.length !== 1 ? "es" : ""}
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {result.matches.map((match, i) => (
                    <KitchenMatchCard key={match.entry.id} result={match} rank={i + 1} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* How it works */}
        {!result && !isLoading && (
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: "1", title: "Upload a photo", desc: "Pick any kitchen image that inspires you — from Instagram, Pinterest, or your own photos." },
              { step: "2", title: "AI analyses the style", desc: "Claude Vision extracts colours, materials, layout, and design style from your image." },
              { step: "3", title: "See your matches", desc: "We rank local kitchen businesses by how closely their work matches your dream kitchen." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-white border border-gray-200 rounded-2xl p-6">
                <div className="w-9 h-9 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center font-bold text-sm mb-4">
                  {step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
