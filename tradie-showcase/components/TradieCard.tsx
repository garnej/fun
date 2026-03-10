import Link from "next/link";
import { MapPin, Clock, Shield, CheckCircle2 } from "lucide-react";
import { Tradie } from "@/lib/data";
import StarRating from "./StarRating";

interface TradieCardProps {
  tradie: Tradie;
}

export default function TradieCard({ tradie }: TradieCardProps) {
  return (
    <Link href={`/tradies/${tradie.id}`} className="block group">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
        {/* Cover */}
        <div className={`${tradie.coverColor} h-28 relative`}>
          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-wrap gap-1 justify-end">
            {tradie.badges.slice(0, 2).map((badge) => (
              <span
                key={badge}
                className="text-xs bg-white/90 text-gray-800 font-semibold px-2 py-0.5 rounded-full"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="px-5 pb-5">
          {/* Avatar */}
          <div className="flex items-end justify-between -mt-7 mb-3">
            <div className={`w-14 h-14 rounded-full ${tradie.coverColor} text-white font-bold text-lg flex items-center justify-center border-3 border-white shadow-md`}>
              {tradie.avatar}
            </div>
            {tradie.verified && (
              <span className="flex items-center gap-1 text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-full">
                <CheckCircle2 className="w-3 h-3" /> Verified
              </span>
            )}
          </div>

          {/* Name / Trade */}
          <h3 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-orange-600 transition-colors">
            {tradie.businessName}
          </h3>
          <p className="text-sm text-gray-500 mb-2">
            {tradie.name} · {tradie.trade}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <StarRating rating={tradie.rating} showNumber />
            <span className="text-sm text-gray-500">({tradie.reviewCount} reviews)</span>
          </div>

          {/* Meta */}
          <div className="flex flex-col gap-1.5 text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span>{tradie.suburb}, {tradie.state}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span>Responds {tradie.responseTime.toLowerCase()}</span>
            </div>
            {tradie.licensed && (
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                <span className="text-blue-600">Licensed & Insured</span>
              </div>
            )}
          </div>

          {/* Specialties */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tradie.specialties.slice(0, 3).map((s) => (
              <span key={s} className="text-xs bg-orange-50 text-orange-700 px-2.5 py-1 rounded-full font-medium">
                {s}
              </span>
            ))}
            {tradie.specialties.length > 3 && (
              <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full font-medium">
                +{tradie.specialties.length - 3}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <span className="text-lg font-bold text-gray-900">
              ${tradie.hourlyRate}<span className="text-sm font-normal text-gray-500">/hr</span>
            </span>
            <span className="text-sm font-semibold text-orange-600 group-hover:text-orange-700">
              View Profile →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
