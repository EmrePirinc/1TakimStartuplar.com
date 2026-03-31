export interface Badge {
  id: string;
  name: string;
  description: string;
  tier: "EASY" | "MEDIUM" | "HARD";
}

export const BADGES: Badge[] = [
  // Başlangıç (Kolay)
  { id: "first-step", name: "İlk Adım", description: "İlk startup başvurusu", tier: "EASY" },
  {
    id: "profile-star",
    name: "Profil Yıldızı",
    description: "Profil %100 tamamlandı",
    tier: "EASY",
  },
  { id: "first-pitch", name: "İlk Pitch", description: "İlk video pitch yüklendi", tier: "EASY" },
  {
    id: "event-curious",
    name: "Etkinlik Meraklısı",
    description: "İlk etkinliğe katıldı",
    tier: "EASY",
  },
  { id: "mentor-path", name: "Mentör Yolcusu", description: "İlk mentör görüşmesi", tier: "EASY" },

  // İlerleme (Orta)
  {
    id: "mvp-warrior",
    name: "MVP Savaşçısı",
    description: "Startup MVP aşamasına ulaştı",
    tier: "MEDIUM",
  },
  {
    id: "five-milestones",
    name: "5 Milestone",
    description: "5 milestone tamamlandı",
    tier: "MEDIUM",
  },
  {
    id: "community-voice",
    name: "Topluluk Sesi",
    description: "10 yorum/geri bildirim",
    tier: "MEDIUM",
  },
  { id: "event-guru", name: "Etkinlik Gurusu", description: "5 etkinliğe katıldı", tier: "MEDIUM" },
  {
    id: "content-creator",
    name: "İçerik Üretici",
    description: "3 blog yazısı yayınladı",
    tier: "MEDIUM",
  },
  {
    id: "team-builder",
    name: "Takım Kurucu",
    description: "3+ kişilik ekip kurdu",
    tier: "MEDIUM",
  },
  {
    id: "sdg-champion",
    name: "SDG Şampiyonu",
    description: "3+ SDG + etki raporu",
    tier: "MEDIUM",
  },

  // Elitlik (Zor)
  {
    id: "gold-startup",
    name: "Altın Startup",
    description: "Health Score Altın seviye",
    tier: "HARD",
  },
  {
    id: "demo-day-star",
    name: "Demo Day Yıldızı",
    description: "Demo Day pitch + yüksek oy",
    tier: "HARD",
  },
  {
    id: "ecosystem-hero",
    name: "Ekosistem Kahramanı",
    description: "Hem mentör hem founder",
    tier: "HARD",
  },
  {
    id: "funding-success",
    name: "Fonlama Başarısı",
    description: "Hibe/yatırım aldı",
    tier: "HARD",
  },
  { id: "serial-founder", name: "Seri Girişimci", description: "2+ startup projesi", tier: "HARD" },
  { id: "365-days", name: "365 Gün", description: "1 yıldır aktif", tier: "HARD" },
  {
    id: "inspiration",
    name: "İlham Kaynağı",
    description: "Başarı hikayesi 100+ görüntülenme",
    tier: "HARD",
  },
  {
    id: "platform-legend",
    name: "Platform Efsanesi",
    description: "Seviye 8'e ulaştı",
    tier: "HARD",
  },
];

export const BADGE_TIER_COLORS = {
  EASY: "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800",
  MEDIUM:
    "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800",
  HARD: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/30 dark:text-purple-400 dark:border-purple-800",
} as const;
