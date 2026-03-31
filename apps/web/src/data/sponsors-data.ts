import { readFile } from "node:fs/promises";
import { join } from "node:path";

export interface SponsorData {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  tier: "BRONZE" | "SILVER" | "GOLD" | "PLATINUM";
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function getSponsorsData(): Promise<SponsorData[]> {
  try {
    const raw = await readFile(join(process.cwd(), "src/data/sponsors-data.json"), "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
