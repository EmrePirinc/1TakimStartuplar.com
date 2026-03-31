import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
      <div className="relative">
        <span className="text-gradient-brand text-[120px] font-extrabold leading-none sm:text-[160px]">
          404
        </span>
        <div className="absolute inset-0 bg-accent/5 blur-3xl" />
      </div>
      <h1 className="mt-4 text-xl font-bold sm:text-2xl">{t("title")}</h1>
      <p className="mt-2 max-w-sm text-center text-sm text-muted-foreground">{t("description")}</p>
      <Link
        href="/"
        className="btn-shine mt-8 inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/15"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        {t("back_home")}
      </Link>
    </div>
  );
}
