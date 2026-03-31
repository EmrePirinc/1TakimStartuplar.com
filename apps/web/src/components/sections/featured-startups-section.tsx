import { ComingSoon } from "@/components/coming-soon";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export function FeaturedStartupsSection() {
  const t = useTranslations("Home");
  const tCommon = useTranslations("Common");

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t("featured_startups")}
            </h2>
            <p className="mt-2 text-[15px] text-muted-foreground">{t("featured_subtitle")}</p>
          </div>
          <Link
            href="/startuplar"
            className="hidden items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold text-accent transition-colors hover:bg-accent/5 sm:inline-flex"
          >
            {tCommon("view_all")}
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
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>

        {/* Coming Soon */}
        <ComingSoon title={tCommon("coming_soon")} subtitle={t("featured_subtitle")} />
      </div>
    </section>
  );
}
