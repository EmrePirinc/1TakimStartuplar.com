import { XP_LEVELS } from "../constants";

export const XP_ACTIONS = {
  STARTUP_APPLY: { xp: 50, label: "Startup başvurusu" },
  PROFILE_COMPLETE: { xp: 100, label: "Profil %100 tamamlama" },
  VIDEO_PITCH: { xp: 30, label: "Video pitch yükleme" },
  PITCH_DECK: { xp: 25, label: "Pitch deck yükleme" },
  STAGE_UP: { xp: 75, label: "Aşama yükseltme" },
  MILESTONE_COMPLETE: { xp: 20, label: "Milestone tamamlama" },
  WEEKLY_REPORT: { xp: 15, label: "Haftalık ilerleme raporu" },
  EVENT_REGISTER: { xp: 10, label: "Etkinliğe kayıt" },
  EVENT_ATTEND: { xp: 25, label: "Etkinliğe katılım" },
  DEMO_DAY_PITCH: { xp: 100, label: "Demo Day pitch" },
  EVENT_FEEDBACK: { xp: 10, label: "Geri bildirim" },
  MENTOR_REGISTER: { xp: 75, label: "Mentör kaydı" },
  MENTOR_SESSION_MENTOR: { xp: 40, label: "Mentör görüşmesi (mentör)" },
  MENTOR_SESSION_MENTEE: { xp: 20, label: "Mentör görüşmesi (mentee)" },
  BLOG_POST: { xp: 50, label: "Blog yazısı" },
  COMMENT: { xp: 10, label: "Yorum/geri bildirim" },
  SUCCESS_STORY: { xp: 75, label: "Başarı hikayesi" },
  INVITE_MEMBER: { xp: 30, label: "Üye davet" },
  PROFILE_SETUP: { xp: 25, label: "Profil kurulumu" },
  SOCIAL_CONNECT: { xp: 10, label: "Sosyal medya bağlama" },
  DAILY_LOGIN: { xp: 5, label: "Günlük giriş" },
} as const;

export type XPAction = keyof typeof XP_ACTIONS;

export function getLevelForXP(xp: number): {
  level: number;
  titleTr: string;
  titleEn: string;
  currentXP: number;
  nextLevelXP: number | null;
  progress: number;
} {
  let currentLevel: (typeof XP_LEVELS)[number] = XP_LEVELS[0];

  for (const level of XP_LEVELS) {
    if (xp >= level.xp) {
      currentLevel = level;
    } else {
      break;
    }
  }

  const currentIndex = XP_LEVELS.findIndex((l) => l.level === currentLevel.level);
  const nextLevel = currentIndex < XP_LEVELS.length - 1 ? XP_LEVELS[currentIndex + 1] : null;

  const progress = nextLevel
    ? ((xp - currentLevel.xp) / (nextLevel.xp - currentLevel.xp)) * 100
    : 100;

  return {
    level: currentLevel.level,
    titleTr: currentLevel.titleTr,
    titleEn: currentLevel.titleEn,
    currentXP: xp,
    nextLevelXP: nextLevel?.xp ?? null,
    progress: Math.min(progress, 100),
  };
}
