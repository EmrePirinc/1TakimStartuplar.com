import { ComingSoon } from "@/components/coming-soon";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function StartupDetailPage() {
  const t = useTranslations("Startup");
  const tCommon = useTranslations("Common");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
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
        <ComingSoon title={t("view_details")} />
      </div>
    </main>
  );
}
