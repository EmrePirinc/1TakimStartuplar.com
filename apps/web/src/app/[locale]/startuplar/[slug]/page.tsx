"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface StartupDetail {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  descriptionTr: string | null;
  descriptionEn: string | null;
  logoUrl: string | null;
  coverImageUrl: string | null;
  websiteUrl: string | null;
  videoUrl: string | null;
  pitchDeckUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  status: string;
  stage: string;
  categories: string[];
  isHiring: boolean;
  founderName: string | null;
  founderEmail: string | null;
  teamMembers: string[];
}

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

export default function StartupDetailPage() {
  const t = useTranslations("Startup");
  const tCommon = useTranslations("Common");
  const locale = useLocale();
  const params = useParams();
  const slug = params.slug as string;

  const [startup, setStartup] = useState<StartupDetail | null>(null);
  const [loading, setLoading] = useState(true);

  // DeepSlide: detay sayfasına direkt URL ile gelen ziyaretçileri subdomain'e yönlendir
  useEffect(() => {
    const externalRedirects: Record<string, string> = {
      deepslide: "https://deepslide.1takimstartuplar.com",
    };
    const target = externalRedirects[slug];
    if (target) {
      window.location.replace(target);
    }
  }, [slug]);

  useEffect(() => {
    fetch("/api/startups")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const found = data.find((s: StartupDetail) => s.slug === slug);
          setStartup(found ?? null);
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const description = startup
    ? locale === "tr"
      ? startup.descriptionTr
      : startup.descriptionEn
    : null;

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/startuplar"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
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
            <path d="m15 18-6-6 6-6" />
          </svg>
          {tCommon("back")}
        </Link>

        {loading ? (
          <p className="mt-16 text-center text-muted-foreground">{tCommon("loading")}</p>
        ) : !startup ? (
          <p className="mt-16 text-center text-muted-foreground">{tCommon("no_results")}</p>
        ) : (
          <div className="mt-8 space-y-8">
            {/* Cover image */}
            {startup.coverImageUrl && (
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={startup.coverImageUrl}
                  alt={startup.name}
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>
            )}

            {/* Header */}
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/20 to-accent/20 text-3xl font-bold text-brand overflow-hidden">
                {startup.logoUrl ? (
                  <img src={startup.logoUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  startup.name.charAt(0)
                )}
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-foreground">{startup.name}</h1>
                {startup.tagline && (
                  <p className="mt-2 text-[16px] text-muted-foreground">{startup.tagline}</p>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[12px] font-semibold ${STAGE_COLORS[startup.stage] ?? "bg-secondary text-foreground"}`}
                  >
                    {STAGE_LABELS[locale]?.[startup.stage] ?? startup.stage}
                  </span>
                  {startup.isHiring && (
                    <span className="rounded-full bg-success/10 px-3 py-1 text-[12px] font-semibold text-success">
                      {t("hiring_badge")}
                    </span>
                  )}
                  {(startup.categories ?? []).map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full bg-brand/5 px-3 py-1 text-[11px] font-semibold text-brand dark:bg-brand/10"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            {description && (
              <div className="rounded-2xl border border-border/60 bg-card p-6">
                <p className="text-[14px] leading-relaxed text-foreground whitespace-pre-line">
                  {description}
                </p>
              </div>
            )}

            {/* Links */}
            {(startup.websiteUrl ||
              startup.githubUrl ||
              startup.linkedinUrl ||
              startup.twitterUrl ||
              startup.videoUrl ||
              startup.pitchDeckUrl) && (
              <div className="rounded-2xl border border-border/60 bg-card p-6">
                <h2 className="text-[14px] font-bold text-foreground mb-4">
                  {t("website")} & {t("video_pitch")}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {startup.websiteUrl && (
                    <a
                      href={startup.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 text-[13px] font-semibold text-accent transition-all hover:bg-accent hover:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                      {t("website")}
                    </a>
                  )}
                  {startup.githubUrl && (
                    <a
                      href={startup.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-foreground/10 bg-foreground/5 px-4 py-3 text-[13px] font-semibold text-foreground transition-all hover:bg-foreground hover:text-background"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </a>
                  )}
                  {startup.linkedinUrl && (
                    <a
                      href={startup.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-[#0A66C2]/20 bg-[#0A66C2]/5 px-4 py-3 text-[13px] font-semibold text-[#0A66C2] transition-all hover:bg-[#0A66C2] hover:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      LinkedIn
                    </a>
                  )}
                  {startup.videoUrl && (
                    <a
                      href={startup.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-[13px] font-semibold text-destructive transition-all hover:bg-destructive hover:text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                      {t("video_pitch")}
                    </a>
                  )}
                  {startup.pitchDeckUrl && (
                    <a
                      href={startup.pitchDeckUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-[13px] font-semibold text-amber-600 transition-all hover:bg-amber-500 hover:text-white dark:text-amber-400"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                      {t("pitch_deck")}
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Team */}
            {(startup.founderName || (startup.teamMembers ?? []).length > 0) && (
              <div className="rounded-2xl border border-border/60 bg-card p-6">
                <h2 className="text-[14px] font-bold text-foreground mb-4">{t("team")}</h2>
                <div className="flex flex-wrap gap-3">
                  {startup.founderName && (
                    <div className="flex items-center gap-2 rounded-xl bg-brand/5 px-4 py-2.5 dark:bg-brand/10">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-[12px] font-bold text-brand">
                        {startup.founderName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-foreground">
                          {startup.founderName}
                        </p>
                        <p className="text-[11px] text-muted-foreground">Kurucu</p>
                      </div>
                    </div>
                  )}
                  {(startup.teamMembers ?? []).map((member) => (
                    <div
                      key={member}
                      className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-[12px] font-bold text-muted-foreground">
                        {member.charAt(0)}
                      </div>
                      <p className="text-[13px] font-medium text-foreground">{member}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
