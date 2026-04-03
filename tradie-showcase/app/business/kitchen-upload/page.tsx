"use client";

import { useState } from "react";
import { CheckCircle, Building2, Mail } from "lucide-react";
import KitchenUploader from "@/components/KitchenUploader";

interface UploadResponse {
  id: string;
  imagePath: string;
  description: string;
}

export default function BusinessKitchenUploadPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState<UploadResponse | null>(null);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/kitchen/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setUploaded(data as UploadResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setIsLoading(false);
    }
  }

  if (uploaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm max-w-md w-full p-10 text-center">
          <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Kitchen listed!</h2>
          <p className="text-gray-500 mb-4 text-sm">{uploaded.description}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={uploaded.imagePath}
            alt="Uploaded kitchen"
            className="w-full rounded-xl object-cover max-h-52 mb-6"
          />
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setUploaded(null)}
              className="w-full border border-orange-600 text-orange-600 hover:bg-orange-50 font-semibold py-2.5 rounded-xl transition-colors"
            >
              Upload another kitchen
            </button>
            <a
              href="/kitchen-match"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 rounded-xl transition-colors text-center"
            >
              See how matching works
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-orange-900 text-white py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5 text-sm text-orange-300 font-medium mb-5">
            <Building2 className="w-4 h-4" />
            For Kitchen Businesses
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Showcase your kitchens
          </h1>
          <p className="text-gray-300 text-lg">
            Upload photos of kitchens you&apos;ve built and get matched to homeowners looking for your exact style.
          </p>
        </div>
      </section>

      <div className="max-w-lg mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">List a kitchen</h2>

          <KitchenUploader
            onSubmit={handleSubmit}
            isLoading={isLoading}
            buttonLabel="Upload & Analyse Kitchen"
            extraFields={
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <Building2 className="inline w-4 h-4 mr-1 text-gray-400" />
                    Business name
                  </label>
                  <input
                    name="businessName"
                    type="text"
                    required
                    placeholder="e.g. Jake's Kitchen Co."
                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <Mail className="inline w-4 h-4 mr-1 text-gray-400" />
                    Business email
                  </label>
                  <input
                    name="businessEmail"
                    type="email"
                    required
                    placeholder="you@yourbusiness.com.au"
                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              </div>
            }
          />

          {error && (
            <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
              {error}
            </p>
          )}
        </div>

        {/* Benefits */}
        <div className="mt-8 space-y-3">
          {[
            "Your kitchen is analysed by AI and tagged with style, colours, and materials",
            "Homeowners searching for your style are matched directly to you",
            "They can contact you with one click — no subscription required",
          ].map((benefit) => (
            <div key={benefit} className="flex gap-3 items-start text-sm text-gray-600">
              <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
              {benefit}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
