import { NextRequest, NextResponse } from "next/server";
import { analyzeKitchenImage, findMatches } from "@/lib/kitchen-matching";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
type AllowedMimeType = (typeof ALLOWED_TYPES)[number];

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("image") as File | null;

  if (!file) {
    return NextResponse.json({ error: "image is required" }, { status: 400 });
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
  const imageBase64 = buffer.toString("base64");

  const { features, description } = await analyzeKitchenImage(
    imageBase64,
    file.type as AllowedMimeType
  );

  const matches = findMatches(features, 5);

  return NextResponse.json({ queryFeatures: features, queryDescription: description, matches });
}
