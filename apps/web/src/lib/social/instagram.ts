import { logger } from "@1takim/shared";
import type { PlatformResult } from "@1takim/shared/social";
import type { SocialClient } from "./base";

export class InstagramClient implements SocialClient {
  platform = "INSTAGRAM" as const;

  isConfigured(): boolean {
    return Boolean(process.env.INSTAGRAM_ACCESS_TOKEN && process.env.INSTAGRAM_BUSINESS_ID);
  }

  async publish(content: string, _imageUrl?: string | null): Promise<PlatformResult> {
    if (!this.isConfigured()) {
      return {
        platform: "INSTAGRAM",
        success: false,
        postUrl: null,
        error: "Instagram yapılandırılmamış",
      };
    }

    try {
      // TODO: Instagram Graph API entegrasyonu
      // POST https://graph.facebook.com/v18.0/{ig-user-id}/media
      logger.info("Instagram paylaşım simülasyonu", { content: content.slice(0, 50) });

      return { platform: "INSTAGRAM", success: true, postUrl: null, error: null };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Bilinmeyen hata";
      return { platform: "INSTAGRAM", success: false, postUrl: null, error: message };
    }
  }
}
