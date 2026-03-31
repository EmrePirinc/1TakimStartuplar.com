import { logger } from "@1takim/shared";
import type { PlatformResult } from "@1takim/shared/social";
import type { SocialClient } from "./base";

export class TwitterClient implements SocialClient {
  platform = "TWITTER" as const;

  isConfigured(): boolean {
    return Boolean(process.env.TWITTER_API_KEY && process.env.TWITTER_API_SECRET);
  }

  async publish(content: string, _imageUrl?: string | null): Promise<PlatformResult> {
    if (!this.isConfigured()) {
      return {
        platform: "TWITTER",
        success: false,
        postUrl: null,
        error: "Twitter yapılandırılmamış",
      };
    }

    try {
      // TODO: Twitter API v2 entegrasyonu
      // POST https://api.twitter.com/2/tweets
      logger.info("Twitter paylaşım simülasyonu", { content: content.slice(0, 50) });

      return { platform: "TWITTER", success: true, postUrl: null, error: null };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Bilinmeyen hata";
      return { platform: "TWITTER", success: false, postUrl: null, error: message };
    }
  }
}
