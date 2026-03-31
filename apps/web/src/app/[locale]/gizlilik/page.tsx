import { useTranslations } from "next-intl";

export default function PrivacyPage() {
  const t = useTranslations("Privacy");

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-8 text-3xl font-bold">{t("title")}</h1>
      <div className="prose prose-sm dark:prose-invert">
        <p>{t("intro")}</p>
        <h2>{t("data_collection_title")}</h2>
        <p>{t("data_collection_text")}</p>
        <h2>{t("data_usage_title")}</h2>
        <p>{t("data_usage_text")}</p>
        <h2>{t("cookies_title")}</h2>
        <p>{t("cookies_text")}</p>
        <h2>{t("rights_title")}</h2>
        <p>{t("rights_text")}</p>
        <h2>{t("contact_title")}</h2>
        <p>{t("contact_text")}</p>
      </div>
    </main>
  );
}
