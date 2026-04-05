"use client";

import { useTranslations } from "next-intl";

const opportunities = [
  {
    title: "TÜBİTAK 1512 Girişimcilik Aşamalı Destek Programı",
    description: "Teknoloji tabanlı iş fikirlerinin ticarileştirilmesine destek.",
    type: "Hibe",
    url: "https://www.tubitak.gov.tr",
  },
  {
    title: "TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri",
    description: "Lisans öğrencilerine araştırma projesi desteği.",
    type: "Hibe",
    url: "https://www.tubitak.gov.tr",
  },
  {
    title: "KOSGEB Girişimcilik Destek Programı",
    description: "Yeni girişimcilere hibe ve faizsiz kredi desteği.",
    type: "Hibe",
    url: "https://www.kosgeb.gov.tr",
  },
  {
    title: "Teknofest Yarışmaları",
    description: "Türkiye'nin en büyük teknoloji yarışmaları ve ödülleri.",
    type: "Yarışma",
    url: "https://www.teknofest.org",
  },
  {
    title: "SAÜ TTO Teknoloji Transfer Ofisi",
    description: "Sakarya Üniversitesi proje destek ve ticarileştirme hizmetleri.",
    type: "Destek",
    url: "https://tto.sakarya.edu.tr",
  },
  {
    title: "Startup Turkey Challenge",
    description: "Uluslararası startup yarışması ve yatırımcı ağı.",
    type: "Yarışma",
    url: "https://startupturkey.com",
  },
] as const;

const TYPE_COLORS: Record<string, string> = {
  Hibe: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Yarışma: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  Destek: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
};

export default function OpportunitiesPage() {
  const t = useTranslations("Opportunities");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="mt-10 space-y-4">
          {opportunities.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[16px] font-bold text-foreground group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[14px] text-muted-foreground">{item.description}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ${TYPE_COLORS[item.type] ?? "bg-secondary text-foreground"}`}
                >
                  {item.type}
                </span>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-accent">
                Başvur
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 3h6v6M14 10l6.1-6.1M10 14 3.9 20.1M9 21H3v-6" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
