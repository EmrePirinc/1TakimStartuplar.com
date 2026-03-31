import { logger } from "@1takim/shared";
import type { PlatformResult } from "@1takim/shared/social";
import type { SocialClient } from "./base";

export class LinkedInClient implements SocialClient {
  platform = "LINKEDIN" as const;

  isConfigured(): boolean {
    return Boolean(process.env.LINKEDIN_ACCESS_TOKEN && process.env.LINKEDIN_ORG_ID);
  }

  async publish(content: string, _imageUrl?: string | null): Promise<PlatformResult> {
    if (!this.isConfigured()) {
      return {
        platform: "LINKEDIN",
        success: false,
        postUrl: null,
        error: "LinkedIn yapılandırılmamış",
      };
    }

    try {
      // TODO: LinkedIn Pages API entegrasyonu
      // POST https://api.linkedin.com/v2/ugcPosts
      logger.info("LinkedIn paylaşım simülasyonu", { content: content.slice(0, 50) });

      return { platform: "LINKEDIN", success: true, postUrl: null, error: null };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Bilinmeyen hata";
      return { platform: "LINKEDIN", success: false, postUrl: null, error: message };
    }
  }
}
