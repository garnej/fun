import Anthropic from "@anthropic-ai/sdk";
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "kitchens.json");

export interface KitchenFeatures {
  style: string[];
  colors: string[];
  materials: string[];
  layout: string[];
  appliances: string[];
  lighting: string[];
  cabinetry: string[];
  tags: string[];
}

export interface KitchenEntry {
  id: string;
  businessName: string;
  businessEmail: string;
  imagePath: string;
  uploadedAt: string;
  features: KitchenFeatures;
  description: string;
}

export interface MatchResult {
  entry: KitchenEntry;
  score: number; // 0–100
  matchedFeatures: string[];
}

// Weights per feature category (must sum to 1)
const CATEGORY_WEIGHTS: Record<keyof KitchenFeatures, number> = {
  style: 0.30,
  colors: 0.20,
  materials: 0.20,
  layout: 0.15,
  cabinetry: 0.07,
  lighting: 0.04,
  appliances: 0.02,
  tags: 0.02,
};

function jaccardSimilarity(a: string[], b: string[]): number {
  if (a.length === 0 && b.length === 0) return 1;
  const setA = new Set(a.map((s) => s.toLowerCase()));
  const setB = new Set(b.map((s) => s.toLowerCase()));
  const intersection = [...setA].filter((x) => setB.has(x));
  const union = new Set([...setA, ...setB]);
  return intersection.length / union.size;
}

export function computeSimilarity(
  a: KitchenFeatures,
  b: KitchenFeatures
): { score: number; matchedFeatures: string[] } {
  let weightedScore = 0;
  const matchedFeatures: string[] = [];

  for (const key of Object.keys(CATEGORY_WEIGHTS) as (keyof KitchenFeatures)[]) {
    const sim = jaccardSimilarity(a[key], b[key]);
    weightedScore += sim * CATEGORY_WEIGHTS[key];

    // Collect overlapping features for display
    const setB = new Set(b[key].map((s) => s.toLowerCase()));
    for (const f of a[key]) {
      if (setB.has(f.toLowerCase())) matchedFeatures.push(f);
    }
  }

  return { score: Math.round(weightedScore * 100), matchedFeatures };
}

export function loadKitchens(): KitchenEntry[] {
  if (!fs.existsSync(DB_PATH)) return [];
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw).kitchens as KitchenEntry[];
}

export function saveKitchen(entry: KitchenEntry): void {
  const kitchens = loadKitchens();
  kitchens.push(entry);
  fs.writeFileSync(DB_PATH, JSON.stringify({ kitchens }, null, 2), "utf-8");
}

export async function analyzeKitchenImage(
  imageBase64: string,
  mimeType: "image/jpeg" | "image/png" | "image/webp"
): Promise<{ features: KitchenFeatures; description: string }> {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const prompt = `Analyze this kitchen image and extract structured features. Respond with ONLY a valid JSON object (no markdown, no explanation) with this exact schema:

{
  "description": "A 1-2 sentence plain-English description of the kitchen",
  "features": {
    "style": ["e.g. modern, traditional, hamptons, industrial, scandi, coastal, rustic, farmhouse, minimalist, contemporary"],
    "colors": ["dominant colors, e.g. white, grey, navy, timber, black, cream, sage green"],
    "materials": ["e.g. marble, granite, quartz, laminate, timber, stainless steel, concrete, stone"],
    "layout": ["e.g. galley, L-shaped, U-shaped, open plan, island bench, peninsula, single-wall"],
    "appliances": ["visible appliances, e.g. double oven, rangehood, integrated fridge, induction cooktop, dishwasher"],
    "lighting": ["e.g. pendant lights, recessed lighting, under-cabinet, skylight, natural light"],
    "cabinetry": ["e.g. shaker, handleless, two-tone, open shelving, floor-to-ceiling, glass doors"],
    "tags": ["overall feel, e.g. luxury, budget, family-friendly, compact, entertaining, bright, moody"]
  }
}

Only include features clearly visible in the image. Use lowercase strings. Each array should have 1-5 items.`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "base64", media_type: mimeType, data: imageBase64 },
          },
          { type: "text", text: prompt },
        ],
      },
    ],
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "";
  const parsed = JSON.parse(text.trim());

  return {
    features: parsed.features as KitchenFeatures,
    description: parsed.description as string,
  };
}

export function findMatches(
  queryFeatures: KitchenFeatures,
  topN: number = 5
): MatchResult[] {
  const kitchens = loadKitchens();
  if (kitchens.length === 0) return [];

  const scored = kitchens.map((entry) => {
    const { score, matchedFeatures } = computeSimilarity(queryFeatures, entry.features);
    return { entry, score, matchedFeatures };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}
