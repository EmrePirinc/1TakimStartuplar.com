import { TeamSection } from "@/components/features/team-section";
import { useTranslations } from "next-intl";

export default function TeamPage() {
  const t = useTranslations("Team");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        {/* Founders */}
        <div className="mt-14">
          <h2 className="text-center text-xl font-semibold text-foreground">{t("founders")}</h2>
          <TeamSection />
        </div>
      </div>
    </main>
  );
}
