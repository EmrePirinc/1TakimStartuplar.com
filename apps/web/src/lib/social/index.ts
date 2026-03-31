import type { PlatformResult, SocialPlatform } from "@1takim/shared/social";
import { InstagramClient } from "./instagram";
import { LinkedInClient } from "./linkedin";
import { TwitterClient } from "./twitter";

const clients = {
  LINKEDIN: new LinkedInClient(),
  INSTAGRAM: new InstagramClient(),
  TWITTER: new TwitterClient(),
};

export async function publishToplatforms(
  content: string,
  platforms: SocialPlatform[],
  imageUrl?: string | null,
): Promise<PlatformResult[]> {
  const results = await Promise.allSettled(
    platforms.map((p) => clients[p].publish(content, imageUrl)),
  );

  return results.map((r, i) =>
    r.status === "fulfilled"
      ? r.value
      : {
          platform: platforms[i] as SocialPlatform,
          success: false as const,
          postUrl: null,
          error: "Beklenmeyen hata",
        },
  );
}

export function getConfiguredPlatforms(): SocialPlatform[] {
  return (Object.keys(clients) as SocialPlatform[]).filter((p) => clients[p].isConfigured());
}
