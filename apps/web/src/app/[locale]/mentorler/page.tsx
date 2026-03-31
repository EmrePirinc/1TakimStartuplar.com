import { ComingSoon } from "@/components/coming-soon";
import { useTranslations } from "next-intl";

export default function MentorsPage() {
  const t = useTranslations("Common");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Mentörler
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">
            Deneyimli girişimciler ve akademisyenlerden oluşan mentör kadromuz
          </p>
        </div>
        <ComingSoon title={t("coming_soon")} />
      </div>
    </main>
  );
}
