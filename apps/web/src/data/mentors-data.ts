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

export function getMentorsData(): MentorData[] {
  return [];
}
