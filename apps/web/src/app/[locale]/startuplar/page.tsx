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
}

const STAGES = ["IDEA", "VALIDATION", "MVP", "GROWTH", "SCALE"] as const;

const STAGE_LABELS: Record<string, Record<string, string>> = {
  tr: { IDEA: "Fikir", VALIDATION: "Doğrulama", MVP: "MVP", GROWTH: "Büyüme", SCALE: "Ölçekleme" },
  en: { IDEA: "Idea", VALIDATION: "Validation", MVP: "MVP", GROWTH: "Growth", SCALE: "Scale" },
};

const STAGE_COLORS: Record<string, string> = {
  IDEA: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  VALIDATION: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  MVP: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  GROWTH: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  SCALE: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

export default function StartupsPage() {
  const t = useTranslations("Startup");
  const tCommon = useTranslations("Common");
  const locale = useLocale();
  const [startups, setStartups] = useState<StartupItem[]>([]);
  const [stageFilter, setStageFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/startups")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setStartups(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const allCategories = [...new Set(startups.flatMap((s) => s.categories ?? []))].sort();

  const filtered = startups
    .filter((s) => !stageFilter || s.stage === stageFilter)
    .filter((s) => !categoryFilter || (s.categories ?? []).includes(categoryFilter));

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("all_startups")}
          </h1>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">
              {t("filter_stage")}: {tCommon("view_all")}
            </option>
            {STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {STAGE_LABELS[locale]?.[stage] ?? stage}
              </option>
            ))}
          </select>

          {allCategories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategoryFilter("")}
                className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                  !categoryFilter
                    ? "bg-brand text-brand-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {tCommon("view_all")}
              </button>
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(categoryFilter === cat ? "" : cat)}
                  className={`rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                    categoryFilter === cat
                      ? "bg-brand text-brand-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Grid */}
        {loading ? (
          <p className="mt-16 text-center text-muted-foreground">{tCommon("loading")}</p>
        ) : filtered.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">{t("no_startups")}</p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((startup) => {
              // DeepSlide: iç detay sayfası yerine direkt subdomain'e aç
              const externalRedirects: Record<string, string> = {
                deepslide: "https://deepslide.1takimstartuplar.com",
              };
              const externalHref = externalRedirects[startup.slug];
              const cardClassName =
                "group rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:-translate-y-1";

              const CardInner = (
                <>
                  {/* Logo + Name */}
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

                  {/* Description */}
                  {(locale === "tr" ? startup.descriptionTr : startup.descriptionEn) && (
                    <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground line-clamp-3">
                      {locale === "tr" ? startup.descriptionTr : startup.descriptionEn}
                    </p>
                  )}

                  {/* Badges */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STAGE_COLORS[startup.stage] ?? "bg-secondary text-foreground"}`}
                    >
                      {STAGE_LABELS[locale]?.[startup.stage] ?? startup.stage}
                    </span>
                    {startup.isHiring && (
                      <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                        {t("hiring_badge")}
                      </span>
                    )}
                    {(startup.categories ?? []).slice(0, 2).map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full bg-brand/5 px-2.5 py-0.5 text-[10px] font-semibold text-brand dark:bg-brand/10"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </>
              );

              if (externalHref) {
                return (
                  <a
                    key={startup.id}
                    href={externalHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClassName}
                  >
                    {CardInner}
                  </a>
                );
              }

              return (
                <Link
                  key={startup.id}
                  href={`/startuplar/${startup.slug}` as "/startuplar"}
                  className={cardClassName}
                >
                  {CardInner}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
