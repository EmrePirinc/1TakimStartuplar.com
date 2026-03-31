import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://1takimstartuplar.com";

  const staticPages = [
    "",
    "/hakkimizda",
    "/ekip",
    "/startuplar",
    "/etkinlikler",
    "/mentorler",
    "/blog",
    "/iletisim",
    "/kaynaklar",
    "/firsatlar",
    "/takim-bul",
    "/basari-hikayeleri",
    "/sponsorlar",
    "/duyurular",
    "/gizlilik",
    "/kullanim-sartlari",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const page of staticPages) {
    entries.push({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
      changeFrequency: page === "" ? "daily" : "weekly",
      priority: page === "" ? 1 : 0.8,
      alternates: {
        languages: {
          tr: `${baseUrl}${page}`,
          en: `${baseUrl}/en${page}`,
        },
      },
    });
  }

  return entries;
}
