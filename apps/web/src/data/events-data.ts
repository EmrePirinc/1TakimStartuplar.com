import { readFile } from "node:fs/promises";
import { join } from "node:path";

export interface EventData {
  id: string;
  title: string;
  slug: string;
  descriptionTr: string | null;
  descriptionEn: string | null;
  type: "WORKSHOP" | "DEMO_DAY" | "MEETUP" | "WEBINAR" | "HACKATHON";
  startDate: string;
  endDate: string;
  location: string | null;
  isOnline: boolean;
  capacity: number | null;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function getEventsData(): Promise<EventData[]> {
  try {
    const raw = await readFile(join(process.cwd(), "src/data/events-data.json"), "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
