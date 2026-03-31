import { ComingSoon } from "@/components/coming-soon";
import { useTranslations } from "next-intl";

export default function LeaderboardPage() {
  const t = useTranslations("Common");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Liderlik Tablosu
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">
            En aktif startup'lar, mentörler ve girişimciler
          </p>
        </div>

        {/* Tab previews */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {[
            "Genel Sıralama",
            "Startup Sıralaması",
            "Mentör Sıralaması",
            "Dönem/Batch",
            "Bölüm Bazlı",
          ].map((tab) => (
            <span
              key={tab}
              className="rounded-full border border-border/60 bg-card px-4 py-2 text-[12px] font-medium text-muted-foreground"
            >
              {tab}
            </span>
          ))}
        </div>

        <ComingSoon
          title={t("coming_soon")}
          subtitle="XP puanları ve sıralamalar çok yakında aktif olacak."
        />
      </div>
    </main>
  );
}
