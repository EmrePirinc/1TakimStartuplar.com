"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

interface StartupItem {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  descriptionTr: string | null;
  descriptionEn: string | null;
  logoUrl: string | null;
  stage: string;
  categories: string[];
  isHiring: boolean;
  founderName: string | null;
  teamMembers: string[];
}

const STAGE_LABELS: Record<string, Record<string, string>> = {
  tr: { IDEA: "Fikir", VALIDATION: "Doğrulama", MVP: "MVP", GROWTH: "Büyüme", SCALE: "Ölçekleme" },
  en: { IDEA: "Idea", VALIDATION: "Validation", MVP: "MVP", GROWTH: "Growth", SCALE: "Scale" },
};

export default function TeamFindPage() {
  const t = useTranslations("TeamFind");
  const tCommon = useTranslations("Common");
  const locale = useLocale();
  const [startups, setStartups] = useState<StartupItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/startups")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setStartups(data.filter((s: StartupItem) => s.isHiring));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>

        {loading ? (
          <p className="mt-16 text-center text-muted-foreground">{tCommon("loading")}</p>
        ) : startups.length === 0 ? (
          <div className="mt-16 text-center">
            <p className="text-muted-foreground">Şu an ekip arayan startup bulunmuyor.</p>
            <p className="mt-2 text-[14px] text-muted-foreground">
              Startup başvurusu yaparak projenizi ekleyebilir ve ekip arayışınızı başlatabilirsiniz.
            </p>
            <Link
              href="/basvuru"
              className="mt-6 inline-block h-10 rounded-xl bg-brand px-6 py-2.5 text-sm font-semibold text-brand-foreground shadow-md"
            >
              Startup Başvurusu Yap
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {startups.map((startup) => (
              <Link
                key={startup.id}
                href={`/startuplar/${startup.slug}` as "/startuplar"}
                className="group rounded-2xl border border-success/30 bg-card p-6 transition-all duration-300 hover:border-success/50 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-accent/20 text-xl font-bold text-brand overflow-hidden">
                    {startup.logoUrl ? (
                      <img src={startup.logoUrl} alt="" className="h-full w-full object-cover" />
                    ) : (
                      startup.name.charAt(0)
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-bold text-foreground group-hover:text-accent transition-colors truncate">
                      {startup.name}
                    </h3>
                    {startup.tagline && (
                      <p className="mt-0.5 text-[13px] text-muted-foreground line-clamp-1">
                        {startup.tagline}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                    Ekip Arıyor
                  </span>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                    {STAGE_LABELS[locale]?.[startup.stage] ?? startup.stage}
                  </span>
                </div>

                {startup.founderName && (
                  <p className="mt-3 text-[12px] text-muted-foreground">
                    Kurucu: {startup.founderName}
                    {(startup.teamMembers ?? []).length > 0 &&
                      ` + ${startup.teamMembers.length} üye`}
                  </p>
                )}

                {(startup.categories ?? []).length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {startup.categories.slice(0, 3).map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full bg-brand/5 px-2 py-0.5 text-[10px] font-semibold text-brand dark:bg-brand/10"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
