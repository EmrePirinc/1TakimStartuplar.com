import type { PlatformResult, SocialPlatform } from "@1takim/shared/social";

export interface SocialClient {
  platform: SocialPlatform;
  publish(content: string, imageUrl?: string | null): Promise<PlatformResult>;
  isConfigured(): boolean;
}
