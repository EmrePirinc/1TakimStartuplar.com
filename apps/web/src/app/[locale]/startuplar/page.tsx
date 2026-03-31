import { ComingSoon } from "@/components/coming-soon";
import { useTranslations } from "next-intl";

export default function StartupsPage() {
  const t = useTranslations("Startup");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("all_startups")}
          </h1>
        </div>
        <ComingSoon title={t("all_startups")} subtitle={t("no_startups")} />
      </div>
    </main>
  );
}
