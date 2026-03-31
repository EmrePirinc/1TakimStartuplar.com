export const SITE_NAME = "1TakimStartuplar";
export const SITE_URL = "https://1takimstartuplar.com";
export const SITE_DESCRIPTION_TR = "Sakarya Universitesi ogrenci startup vitrin platformu";
export const SITE_DESCRIPTION_EN = "Sakarya University student startup showcase platform";

export const LOCALES = ["tr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "tr";

export const HEALTH_SCORE_THRESHOLDS = {
  NONE: { min: 0, max: 29 },
  BRONZE: { min: 30, max: 54 },
  SILVER: { min: 55, max: 79 },
  GOLD: { min: 80, max: 100 },
} as const;

export const XP_LEVELS = [
  { level: 1, xp: 0, titleTr: "Yeni Baslayan", titleEn: "Newcomer" },
  { level: 2, xp: 100, titleTr: "Kesfedici", titleEn: "Explorer" },
  { level: 3, xp: 300, titleTr: "Katilimci", titleEn: "Contributor" },
  { level: 4, xp: 600, titleTr: "Girisimci", titleEn: "Entrepreneur" },
  { level: 5, xp: 1000, titleTr: "Yildiz Girisimci", titleEn: "Star Entrepreneur" },
  { level: 6, xp: 1750, titleTr: "Ekosistem Lideri", titleEn: "Ecosystem Leader" },
  { level: 7, xp: 2750, titleTr: "Vizyoner", titleEn: "Visionary" },
  { level: 8, xp: 4000, titleTr: "Efsane", titleEn: "Legend" },
] as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 100,
} as const;

export const FILE_LIMITS = {
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_DOCUMENT_SIZE: 20 * 1024 * 1024, // 20MB
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp", "image/avif"],
  ALLOWED_DOCUMENT_TYPES: ["application/pdf"],
} as const;
