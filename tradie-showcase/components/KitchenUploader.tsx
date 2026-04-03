"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { Upload, ImagePlus, X } from "lucide-react";

interface KitchenUploaderProps {
  onSubmit: (formData: FormData) => Promise<void>;
  extraFields?: React.ReactNode;
  buttonLabel?: string;
  isLoading?: boolean;
}

export default function KitchenUploader({
  onSubmit,
  extraFields,
  buttonLabel = "Find Matches",
  isLoading = false,
}: KitchenUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function handleFile(f: File) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(f.type)) {
      setError("Only JPEG, PNG, or WebP images are accepted.");
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      setError("Image must be under 10 MB.");
      return;
    }
    setError(null);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  }

  function clearImage() {
    setFile(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!file) {
      setError("Please select an image first.");
      return;
    }
    const fd = new FormData(e.currentTarget);
    fd.set("image", file);
    await onSubmit(fd);
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !preview && inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl transition-colors ${
          dragging
            ? "border-orange-400 bg-orange-50"
            : preview
            ? "border-gray-200 bg-gray-50"
            : "border-gray-300 bg-gray-50 hover:border-orange-400 hover:bg-orange-50 cursor-pointer"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          className="hidden"
        />

        {preview ? (
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Preview"
              className="w-full max-h-72 object-cover rounded-2xl"
            />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); clearImage(); }}
              className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow hover:bg-gray-100"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
            <ImagePlus className="w-12 h-12 text-gray-400 mb-3" />
            <p className="text-gray-600 font-medium">
              Drag & drop a kitchen photo here
            </p>
            <p className="text-sm text-gray-400 mt-1">or click to browse — JPEG, PNG, WebP up to 10 MB</p>
          </div>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      {/* Extra fields (e.g. business name/email) */}
      {extraFields}

      <button
        type="submit"
        disabled={isLoading || !file}
        className="w-full flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-colors"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Analysing image...
          </>
        ) : (
          <>
            <Upload className="w-5 h-5" />
            {buttonLabel}
          </>
        )}
      </button>
    </form>
  );
}
