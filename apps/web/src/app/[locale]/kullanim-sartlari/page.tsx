import { useTranslations } from "next-intl";

export default function TermsPage() {
  const t = useTranslations("Terms");

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-8 text-3xl font-bold">{t("title")}</h1>
      <div className="prose prose-sm dark:prose-invert">
        <p>{t("intro")}</p>
        <h2>{t("usage_title")}</h2>
        <p>{t("usage_text")}</p>
        <h2>{t("responsibilities_title")}</h2>
        <p>{t("responsibilities_text")}</p>
        <h2>{t("intellectual_property_title")}</h2>
        <p>{t("intellectual_property_text")}</p>
        <h2>{t("limitation_title")}</h2>
        <p>{t("limitation_text")}</p>
      </div>
    </main>
  );
}
