import { readFile } from "node:fs/promises";
import { join } from "node:path";

export interface MentorData {
  id: string;
  name: string;
  slug: string;
  expertise: string[];
  bio: string | null;
  photoUrl: string | null;
  isAvailable: boolean;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  websiteUrl: string | null;
  email: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function getMentorsData(): Promise<MentorData[]> {
  try {
    const raw = await readFile(join(process.cwd(), "src/data/mentors-data.json"), "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
