import { ComingSoon } from "@/components/coming-soon";
import { useTranslations } from "next-intl";

export default function BlogPage() {
  const t = useTranslations("Blog");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>
        <ComingSoon title={t("title")} subtitle={t("no_posts")} />
      </div>
    </main>
  );
}
