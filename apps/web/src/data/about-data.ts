import { readFile } from "node:fs/promises";
import { join } from "node:path";

export interface AboutData {
  visionTr: string;
  visionEn: string;
  missionTr: string;
  missionEn: string;
  storyTr: string;
  storyEn: string;
  partnershipTr: string;
  partnershipEn: string;
  values: { key: string; titleTr: string; titleEn: string; textTr: string; textEn: string }[];
  timeline: { date: string; textTr: string; textEn: string }[];
}

export async function getAboutData(): Promise<AboutData> {
  try {
    const raw = await readFile(join(process.cwd(), "src/data/about-data.json"), "utf-8");
    return JSON.parse(raw);
  } catch {
    return defaultAbout;
  }
}

const defaultAbout: AboutData = {
  visionTr:
    '"Bir takım startuplar" diye küçümsenen projeleri büyük şirketlere dönüştürecek genç ekipler yaratmak.',
  visionEn:
    "Creating young teams that will transform underestimated 'one team startups' into big companies.",
  missionTr:
    "Sakarya Üniversitesi öğrencilerine startup ekosistemi içinde destek, mentör ve kaynak sağlayarak girişimcilik kültürünü güçlendirmek.",
  missionEn:
    "Strengthening entrepreneurship culture by providing support, mentors, and resources to Sakarya University students within the startup ecosystem.",
  storyTr:
    "1TakımStartuplar, Sakarya Üniversitesi öğrencilerinin startup projelerini sergilediği, sponsor ve destek bulduğu, startuplarının olgunlaşması için kurulan gönüllü bir vitrin platformudur. SAÜ Yönetim Bilişim Sistemleri (YBS) topluluğu ile partnerdir.",
  storyEn:
    "1TakımStartuplar is a volunteer showcase platform for Sakarya University students to display their startup projects, find sponsors and support, and mature their startups. Partnered with the SAU Management Information Systems (MIS) community.",
  partnershipTr:
    "YBS Topluluğu ile birlikte etkinlikler, workshoplar ve mentorluk programları düzenliyoruz.",
  partnershipEn:
    "Together with the MIS Community, we organize events, workshops, and mentorship programs.",
  values: [
    {
      key: "community",
      titleTr: "Topluluk",
      titleEn: "Community",
      textTr: "Birlikte büyümeye inanıyoruz.",
      textEn: "We believe in growing together.",
    },
    {
      key: "innovation",
      titleTr: "İnovasyon",
      titleEn: "Innovation",
      textTr: "Yeni fikirlere açık, denemekten korkmayan bir kültür.",
      textEn: "A culture open to new ideas, unafraid to experiment.",
    },
    {
      key: "transparency",
      titleTr: "Şeffaflık",
      titleEn: "Transparency",
      textTr: "Tüm süreçlerimiz açık ve izlenebilir.",
      textEn: "All our processes are open and traceable.",
    },
    {
      key: "support",
      titleTr: "Destek",
      titleEn: "Support",
      textTr: "Her aşamada yanınızda olan bir ekosistem.",
      textEn: "An ecosystem that stands by you at every stage.",
    },
  ],
  timeline: [
    {
      date: "2025 Güz",
      textTr: "Fikir aşaması ve ekip kurulumu",
      textEn: "Idea phase and team formation",
    },
    {
      date: "2026 Bahar",
      textTr: "Platform geliştirme başlangıcı",
      textEn: "Platform development start",
    },
    {
      date: "2026 Nisan",
      textTr: "Beta lansman ve ilk startuplar",
      textEn: "Beta launch and first startups",
    },
    {
      date: "2026 Mayıs",
      textTr: "Demo Day ve resmi lansman",
      textEn: "Demo Day and official launch",
    },
  ],
};
