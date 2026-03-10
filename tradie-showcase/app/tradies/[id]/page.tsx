import { notFound } from "next/navigation";
import Link from "next/link";
import { TRADIES } from "@/lib/data";
import {
  MapPin, Clock, Shield, CheckCircle2, Star, Phone, Mail,
  Globe, Briefcase, Award, ChevronLeft, Calendar, MessageCircle, Wrench
} from "lucide-react";
import StarRating from "@/components/StarRating";
import BookingPanel from "@/components/BookingPanel";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return TRADIES.map((t) => ({ id: t.id }));
}

export default async function TradiePage({ params }: PageProps) {
  const { id } = await params;
  const tradie = TRADIES.find((t) => t.id === id);

  if (!tradie) notFound();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Link href="/tradies" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-orange-600 transition-colors">
            <ChevronLeft className="w-4 h-4" />
            Back to listings
          </Link>
        </div>
      </div>

      {/* Cover */}
      <div className={`${tradie.coverColor} h-48 sm:h-60`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">

            {/* Profile header card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-end gap-4">
                  <div className={`w-20 h-20 rounded-2xl ${tradie.coverColor} text-white font-bold text-2xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                    {tradie.avatar}
                  </div>
                  <div>
                    {tradie.verified && (
                      <div className="flex items-center gap-1 text-xs text-green-600 font-semibold mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verified Business
                      </div>
                    )}
                    <h1 className="text-2xl font-extrabold text-gray-900">{tradie.businessName}</h1>
                    <p className="text-gray-500 text-sm">{tradie.name} · {tradie.trade}</p>
                  </div>
                </div>
              </div>

              {/* Rating + stats row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-5 pb-5 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <StarRating rating={tradie.rating} size="md" showNumber />
                  <span className="text-sm text-gray-500">({tradie.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {tradie.suburb}, {tradie.state}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <Clock className="w-4 h-4 text-gray-400" />
                  Responds {tradie.responseTime.toLowerCase()}
                </div>
              </div>

              {/* Badges row */}
              <div className="flex flex-wrap gap-2 mb-5">
                {tradie.licensed && (
                  <span className="flex items-center gap-1.5 text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1.5 rounded-full">
                    <Shield className="w-3.5 h-3.5" /> Licensed
                  </span>
                )}
                {tradie.insured && (
                  <span className="flex items-center gap-1.5 text-xs font-semibold bg-green-50 text-green-700 border border-green-100 px-3 py-1.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Insured
                  </span>
                )}
                {tradie.badges.map((badge) => (
                  <span key={badge} className="flex items-center gap-1.5 text-xs font-semibold bg-orange-50 text-orange-700 border border-orange-100 px-3 py-1.5 rounded-full">
                    <Award className="w-3.5 h-3.5" /> {badge}
                  </span>
                ))}
              </div>

              {/* About */}
              <h2 className="font-bold text-gray-900 mb-2">About</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{tradie.description}</p>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-bold text-gray-900 mb-4">At a glance</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: Briefcase, value: `${tradie.yearsExperience}+`, label: "Years experience" },
                  { icon: CheckCircle2, value: tradie.completedJobs.toLocaleString(), label: "Jobs completed" },
                  { icon: Star, value: tradie.rating.toFixed(1), label: "Average rating" },
                  { icon: Clock, value: tradie.responseTime, label: "Response time" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center bg-gray-50 rounded-xl p-4">
                    <stat.icon className="w-5 h-5 text-orange-500 mx-auto mb-2" />
                    <div className="font-extrabold text-gray-900 text-lg">{stat.value}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialties */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-bold text-gray-900 mb-4">Specialties</h2>
              <div className="flex flex-wrap gap-2">
                {tradie.specialties.map((s) => (
                  <span key={s} className="bg-orange-50 text-orange-700 font-medium text-sm px-3 py-1.5 rounded-full border border-orange-100">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Portfolio */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-bold text-gray-900 mb-4">Portfolio</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {tradie.portfolioItems.map((item) => (
                  <div key={item.id} className="group relative rounded-xl overflow-hidden cursor-pointer">
                    <div className={`${item.imageColor} h-36 flex items-end p-3`}>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      <div className="relative">
                        <span className="text-xs font-semibold bg-white/90 text-gray-700 px-2 py-0.5 rounded-full">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 group-hover:bg-gray-100 transition-colors">
                      <div className="font-semibold text-gray-900 text-sm">{item.title}</div>
                      <div className="text-gray-500 text-xs mt-0.5 line-clamp-2">{item.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-gray-900">Reviews</h2>
                <div className="flex items-center gap-2">
                  <StarRating rating={tradie.rating} size="md" showNumber />
                  <span className="text-sm text-gray-500">{tradie.reviewCount} reviews</span>
                </div>
              </div>

              {/* Rating breakdown */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="text-center">
                  <div className="text-5xl font-extrabold text-gray-900">{tradie.rating.toFixed(1)}</div>
                  <StarRating rating={tradie.rating} size="md" />
                  <div className="text-xs text-gray-500 mt-1">out of 5</div>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[5, 4, 3, 2, 1].map((n) => {
                    const pct = n === 5 ? 78 : n === 4 ? 15 : n === 3 ? 5 : n === 2 ? 1 : 1;
                    return (
                      <div key={n} className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 w-3">{n}</span>
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                          <div className="bg-yellow-400 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs text-gray-400 w-7">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Individual reviews */}
              <div className="space-y-5">
                {tradie.reviews.map((review) => (
                  <div key={review.id} className="pb-5 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gray-200 text-gray-600 font-bold text-xs flex items-center justify-center flex-shrink-0">
                          {review.avatar}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{review.author}</div>
                          <div className="text-xs text-gray-400">{review.date} · {review.jobType}</div>
                        </div>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed pl-12">{review.comment}</p>
                  </div>
                ))}
              </div>

              {tradie.reviewCount > tradie.reviews.length && (
                <button className="mt-5 w-full text-center text-sm font-semibold text-orange-600 hover:text-orange-700 py-3 border border-orange-200 rounded-xl hover:bg-orange-50 transition-colors">
                  View all {tradie.reviewCount} reviews
                </button>
              )}
            </div>

          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Booking card */}
            <BookingPanel tradie={tradie} />

            {/* Contact */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm">Contact details</h3>
              <div className="space-y-3">
                <a href={`tel:${tradie.phone}`} className="flex items-center gap-3 text-sm text-gray-600 hover:text-orange-600 transition-colors">
                  <Phone className="w-4 h-4 text-gray-400" />
                  {tradie.phone}
                </a>
                <a href={`mailto:${tradie.email}`} className="flex items-center gap-3 text-sm text-gray-600 hover:text-orange-600 transition-colors">
                  <Mail className="w-4 h-4 text-gray-400" />
                  {tradie.email}
                </a>
                {tradie.website && (
                  <a href={`https://${tradie.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-600 hover:text-orange-600 transition-colors">
                    <Globe className="w-4 h-4 text-gray-400" />
                    {tradie.website}
                  </a>
                )}
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  {tradie.availability}
                </div>
              </div>
            </div>

            {/* Business info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm">Business info</h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Hourly rate</span>
                  <span className="font-bold text-gray-900">${tradie.hourlyRate}/hr</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Location</span>
                  <span className="font-medium text-gray-700">{tradie.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-medium text-gray-700">{tradie.yearsExperience}+ years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Jobs completed</span>
                  <span className="font-medium text-gray-700">{tradie.completedJobs.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Licensed</span>
                  <span className={`font-medium ${tradie.licensed ? "text-green-600" : "text-gray-400"}`}>
                    {tradie.licensed ? "Yes" : "No"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Insured</span>
                  <span className={`font-medium ${tradie.insured ? "text-green-600" : "text-gray-400"}`}>
                    {tradie.insured ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </div>

            {/* Report link */}
            <div className="text-center">
              <button className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1.5 mx-auto">
                <MessageCircle className="w-3.5 h-3.5" />
                <Wrench className="w-3.5 h-3.5" />
                Report this listing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
