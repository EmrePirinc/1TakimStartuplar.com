import { ComingSoon } from "@/components/coming-soon";
import { useTranslations } from "next-intl";

export default function ApplyPage() {
  const t = useTranslations("Apply");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>

        {/* Step indicators (preview) */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {(["step_info", "step_details", "step_team", "step_review"] as const).map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold ${i === 0 ? "bg-brand text-brand-foreground" : "bg-secondary text-muted-foreground"}`}
              >
                {i + 1}
              </div>
              <span className="hidden text-[12px] font-medium text-muted-foreground sm:inline">
                {t(step)}
              </span>
              {i < 3 && <div className="h-px w-6 bg-border sm:w-10" />}
            </div>
          ))}
        </div>

        <ComingSoon title={t("title")} subtitle={t("coming_soon")} />
      </div>
    </main>
  );
}
