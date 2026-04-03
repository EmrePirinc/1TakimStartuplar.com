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

export function getEventsData(): EventData[] {
  return [];
}
