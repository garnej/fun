import { NextRequest, NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { analyzeKitchenImage, saveKitchen } from "@/lib/kitchen-matching";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
type AllowedMimeType = (typeof ALLOWED_TYPES)[number];

export async function POST(req: NextRequest) {
  const formData = await req.formData();

  const file = formData.get("image") as File | null;
  const businessName = (formData.get("businessName") as string | null)?.trim();
  const businessEmail = (formData.get("businessEmail") as string | null)?.trim();

  if (!file || !businessName || !businessEmail) {
    return NextResponse.json(
      { error: "image, businessName, and businessEmail are required" },
      { status: 400 }
    );
  }

  if (!ALLOWED_TYPES.includes(file.type as AllowedMimeType)) {
    return NextResponse.json(
      { error: "Only JPEG, PNG, and WebP images are accepted" },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "Image must be under 10 MB" },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const id = randomUUID();
  const filename = `${id}.${ext}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", "kitchens");
  await writeFile(path.join(uploadDir, filename), buffer);

  const imageBase64 = buffer.toString("base64");
  const { features, description } = await analyzeKitchenImage(
    imageBase64,
    file.type as AllowedMimeType
  );

  const entry = {
    id,
    businessName,
    businessEmail,
    imagePath: `/uploads/kitchens/${filename}`,
    uploadedAt: new Date().toISOString(),
    features,
    description,
  };

  saveKitchen(entry);

  return NextResponse.json({ id, imagePath: entry.imagePath, features, description });
}
