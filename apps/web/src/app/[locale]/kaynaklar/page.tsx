"use client";

import { useTranslations } from "next-intl";

const resources = [
  {
    category: "İş Modeli & Strateji",
    items: [
      {
        title: "Lean Canvas Şablonu",
        description: "Tek sayfalık iş modeli planı oluşturun.",
        url: "https://leanstack.com/lean-canvas",
      },
      {
        title: "Business Model Canvas",
        description: "Alexander Osterwalder'ın iş modeli tuvali.",
        url: "https://www.strategyzer.com/canvas/business-model-canvas",
      },
      {
        title: "Value Proposition Canvas",
        description: "Müşteri değer önerisi tasarımı.",
        url: "https://www.strategyzer.com/canvas/value-proposition-canvas",
      },
    ],
  },
  {
    category: "Pitch & Sunum",
    items: [
      {
        title: "Pitch Deck Rehberi",
        description: "Yatırımcı sunumu nasıl hazırlanır?",
        url: "https://www.ycombinator.com/library/2u-how-to-build-your-seed-round-pitch-deck",
      },
      {
        title: "Canva Sunum Şablonları",
        description: "Ücretsiz profesyonel sunum tasarımları.",
        url: "https://www.canva.com/presentations/templates/",
      },
    ],
  },
  {
    category: "Geliştirme & Araçlar",
    items: [
      {
        title: "GitHub Student Developer Pack",
        description: "Öğrencilere ücretsiz geliştirici araçları.",
        url: "https://education.github.com/pack",
      },
      {
        title: "Vercel",
        description: "Next.js projeleri için ücretsiz hosting.",
        url: "https://vercel.com",
      },
      {
        title: "Firebase",
        description: "Google'ın ücretsiz backend platformu.",
        url: "https://firebase.google.com",
      },
    ],
  },
  {
    category: "Öğrenme & Eğitim",
    items: [
      {
        title: "Y Combinator Startup School",
        description: "Ücretsiz online startup eğitimi.",
        url: "https://www.startupschool.org",
      },
      {
        title: "Google for Startups",
        description: "Google'ın startup destek programları.",
        url: "https://startup.google.com",
      },
      {
        title: "Coursera Entrepreneurship",
        description: "Girişimcilik üzerine ücretsiz dersler.",
        url: "https://www.coursera.org/browse/business/entrepreneurship",
      },
    ],
  },
] as const;

export default function ResourcesPage() {
  const t = useTranslations("Resources");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="mt-10 space-y-10">
          {resources.map((section) => (
            <section key={section.category}>
              <h2 className="text-lg font-bold text-foreground">{section.category}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {section.items.map((item) => (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:border-accent/30 hover:shadow-md hover:-translate-y-0.5"
                  >
                    <h3 className="text-[15px] font-bold text-foreground group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-muted-foreground">{item.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-accent">
                      Ziyaret Et
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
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
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
