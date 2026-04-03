export interface StartupData {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  descriptionTr: string | null;
  descriptionEn: string | null;
  logoUrl: string | null;
  coverImageUrl: string | null;
  websiteUrl: string | null;
  videoUrl: string | null;
  pitchDeckUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  status: "DRAFT" | "PENDING" | "APPROVED" | "REJECTED" | "ARCHIVED";
  stage: "IDEA" | "VALIDATION" | "MVP" | "GROWTH" | "SCALE";
  categories: string[];
  isHiring: boolean;
  founderName: string | null;
  founderEmail: string | null;
  teamMembers: string[];
  createdAt: string;
  updatedAt: string;
}

export function getStartups(): StartupData[] {
  return [];
}
