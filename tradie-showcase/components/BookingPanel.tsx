"use client";

import { useState } from "react";
import { Calendar, CheckCircle2 } from "lucide-react";
import { Tradie } from "@/lib/data";
import StarRating from "./StarRating";

interface BookingPanelProps {
  tradie: Tradie;
}

const SERVICE_OPTIONS = [
  "General enquiry",
  "Get a quote",
  "Book a job",
  "Emergency repair",
];

export default function BookingPanel({ tradie }: BookingPanelProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="font-bold text-gray-900 mb-2">Request sent!</h3>
        <p className="text-sm text-gray-500 mb-4">
          {tradie.name} will get back to you {tradie.responseTime.toLowerCase()}.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-sm text-orange-600 font-semibold hover:text-orange-700"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-20">
      {/* Header */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center justify-between mb-1">
          <span className="text-2xl font-extrabold text-gray-900">
            ${tradie.hourlyRate}
            <span className="text-base font-normal text-gray-400">/hr</span>
          </span>
          <div className="flex items-center gap-1">
            <StarRating rating={tradie.rating} size="sm" showNumber />
          </div>
        </div>
        <p className="text-xs text-gray-500">{tradie.reviewCount} reviews · Responds {tradie.responseTime.toLowerCase()}</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Your name *</label>
          <input
            required
            type="text"
            placeholder="Jane Smith"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Phone number *</label>
          <input
            required
            type="tel"
            placeholder="0412 345 678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Service type</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-colors bg-white"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">Message</label>
          <textarea
            rows={3}
            placeholder="Describe your job..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-colors resize-none"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          Request a Quote
        </button>
        <p className="text-center text-xs text-gray-400">Free to enquire · No obligation</p>
      </form>
    </div>
  );
}
