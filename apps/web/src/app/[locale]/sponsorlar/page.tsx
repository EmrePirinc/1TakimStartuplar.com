"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

interface SponsorItem {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  tier: string;
  description: string | null;
}

const TIER_ORDER = ["PLATINUM", "GOLD", "SILVER", "BRONZE"] as const;

const TIER_LABELS: Record<string, string> = {
  PLATINUM: "Platin",
  GOLD: "Altın",
  SILVER: "Gümüş",
  BRONZE: "Bronz",
};

const TIER_COLORS: Record<string, string> = {
  PLATINUM: "border-violet-300 bg-violet-50 dark:border-violet-500/30 dark:bg-violet-950/20",
  GOLD: "border-amber-300 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-950/20",
  SILVER: "border-gray-300 bg-gray-50 dark:border-gray-500/30 dark:bg-gray-900/20",
  BRONZE: "border-orange-300 bg-orange-50 dark:border-orange-500/30 dark:bg-orange-950/20",
};

const TIER_BADGE: Record<string, string> = {
  PLATINUM: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  GOLD: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  SILVER: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
  BRONZE: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
};

export default function SponsorsPage() {
  const t = useTranslations("Sponsors");
  const tCommon = useTranslations("Common");
  const [sponsors, setSponsors] = useState<SponsorItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/sponsors")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setSponsors(data);
      })
      .finally(() => setLoading(false));
  }, []);

  // Tier'e gore grupla ve sirala
  const grouped = TIER_ORDER.map((tier) => ({
    tier,
    items: sponsors.filter((s) => s.tier === tier),
  })).filter((g) => g.items.length > 0);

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
        ) : sponsors.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">{t("coming_soon")}</p>
        ) : (
          <div className="mt-10 space-y-12">
            {grouped.map(({ tier, items }) => (
              <section key={tier}>
                <h2 className="text-lg font-bold text-foreground">
                  {TIER_LABELS[tier] ?? tier} Sponsorlar
                </h2>
                <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((sponsor) => (
                    <div
                      key={sponsor.id}
                      className={`rounded-2xl border p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${TIER_COLORS[sponsor.tier] ?? "border-border/60 bg-card"}`}
                    >
                      {/* Logo */}
                      <div className="flex h-20 items-center justify-center">
                        {sponsor.logoUrl ? (
                          <img
                            src={sponsor.logoUrl}
                            alt={sponsor.name}
                            className="max-h-16 max-w-full object-contain"
                          />
                        ) : (
                          <span className="text-2xl font-bold text-muted-foreground">
                            {sponsor.name.charAt(0)}
                          </span>
                        )}
                      </div>

                      {/* Info */}
                      <h3 className="mt-4 text-center text-[16px] font-bold text-foreground">
                        {sponsor.name}
                      </h3>

                      <div className="mt-2 flex justify-center">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${TIER_BADGE[sponsor.tier] ?? "bg-secondary text-foreground"}`}
                        >
                          {TIER_LABELS[sponsor.tier] ?? sponsor.tier}
                        </span>
                      </div>

                      {sponsor.description && (
                        <p className="mt-3 text-center text-[13px] text-muted-foreground line-clamp-3">
                          {sponsor.description}
                        </p>
                      )}

                      {sponsor.websiteUrl && (
                        <a
                          href={sponsor.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 flex items-center justify-center gap-1.5 text-[13px] font-semibold text-accent hover:underline"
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
                            <path d="M15 3h6v6M14 10l6.1-6.1M10 14 3.9 20.1M9 21H3v-6" />
                          </svg>
                          Web Sitesi
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
