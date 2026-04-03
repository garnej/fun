import { NextResponse } from "next/server";
import { loadKitchens } from "@/lib/kitchen-matching";

export async function GET() {
  const kitchens = loadKitchens();
  return NextResponse.json({ kitchens, total: kitchens.length });
}
