import type {
  ApplicationStatus,
  EventType,
  HealthTier,
  SponsorTier,
  StartupStage,
  StartupStatus,
  UserRole,
} from "../enums";

export interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  role: UserRole;
  bio: string | null;
  department: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  xp: number;
  level: number;
  emailVerified: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Startup {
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
  status: StartupStatus;
  stage: StartupStage;
  healthScore: number;
  healthTier: HealthTier;
  isHiring: boolean;
  founderId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TeamMember {
  id: string;
  startupId: string;
  userId: string;
  role: string;
  joinedAt: Date;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  descriptionTr: string | null;
  descriptionEn: string | null;
  type: EventType;
  startDate: Date;
  endDate: Date;
  location: string | null;
  isOnline: boolean;
  capacity: number | null;
  imageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  contentTr: string | null;
  contentEn: string | null;
  excerpt: string | null;
  coverImageUrl: string | null;
  authorId: string;
  published: boolean;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Application {
  id: string;
  startupId: string;
  userId: string;
  status: ApplicationStatus;
  message: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Sponsor {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  tier: SponsorTier;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Mentor {
  id: string;
  userId: string;
  expertise: string[];
  bio: string | null;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}
