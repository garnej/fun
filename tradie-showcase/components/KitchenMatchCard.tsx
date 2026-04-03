import Image from "next/image";
import { Building2, Mail, Sparkles } from "lucide-react";
import type { MatchResult } from "@/lib/kitchen-matching";

interface KitchenMatchCardProps {
  result: MatchResult;
  rank: number;
}

export default function KitchenMatchCard({ result, rank }: KitchenMatchCardProps) {
  const { entry, score, matchedFeatures } = result;

  const scoreColor =
    score >= 70
      ? "text-green-600 bg-green-50 border-green-200"
      : score >= 40
      ? "text-orange-600 bg-orange-50 border-orange-200"
      : "text-gray-600 bg-gray-50 border-gray-200";

  const barColor =
    score >= 70 ? "bg-green-500" : score >= 40 ? "bg-orange-500" : "bg-gray-400";

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative h-52 bg-gray-100">
        <Image
          src={entry.imagePath}
          alt={`Kitchen by ${entry.businessName}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* Rank badge */}
        <div className="absolute top-3 left-3 bg-gray-900/70 text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center">
          #{rank}
        </div>
        {/* Score badge */}
        <div className={`absolute top-3 right-3 text-sm font-bold px-3 py-1 rounded-full border ${scoreColor}`}>
          {score}% match
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Match bar */}
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Match score</span>
            <span className="font-semibold">{score}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className={`${barColor} h-2 rounded-full transition-all`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>

        {/* Business */}
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-gray-400 shrink-0" />
          <span className="font-semibold text-gray-800">{entry.businessName}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed">{entry.description}</p>

        {/* Matched features */}
        {matchedFeatures.length > 0 && (
          <div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Matching features</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {matchedFeatures.slice(0, 8).map((f) => (
                <span
                  key={f}
                  className="text-xs bg-orange-50 text-orange-700 border border-orange-200 rounded-full px-2.5 py-0.5"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Contact */}
        <a
          href={`mailto:${entry.businessEmail}?subject=Kitchen Enquiry from TradieFinder`}
          className="flex items-center justify-center gap-2 w-full bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
        >
          <Mail className="w-4 h-4" />
          Contact {entry.businessName}
        </a>
      </div>
    </div>
  );
}
