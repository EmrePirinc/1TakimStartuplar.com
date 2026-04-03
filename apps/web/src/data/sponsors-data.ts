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

export function getSponsorsData(): SponsorData[] {
  return [];
}
