export const SocialPlatform = {
  LINKEDIN: "LINKEDIN",
  INSTAGRAM: "INSTAGRAM",
  TWITTER: "TWITTER",
} as const;
export type SocialPlatform = (typeof SocialPlatform)[keyof typeof SocialPlatform];

export const PostStatus = {
  DRAFT: "DRAFT",
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  PUBLISHED: "PUBLISHED",
  FAILED: "FAILED",
} as const;
export type PostStatus = (typeof PostStatus)[keyof typeof PostStatus];

export interface SocialPost {
  id: string;
  content: string;
  imageUrl: string | null;
  platforms: SocialPlatform[];
  status: PostStatus;
  scheduledAt: Date | null;
  publishedAt: Date | null;
  templateId: string | null;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlatformResult {
  platform: SocialPlatform;
  success: boolean;
  postUrl: string | null;
  error: string | null;
}
