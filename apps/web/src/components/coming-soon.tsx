import { useTranslations } from "next-intl";

interface ComingSoonProps {
  title: string;
  subtitle?: string;
}

export function ComingSoon({ title, subtitle }: ComingSoonProps) {
  const t = useTranslations("Common");

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {/* Animated icon */}
      <div className="relative">
        <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-brand/5 dark:bg-brand/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-brand"
            aria-hidden="true"
          >
            <path d="M12 6v6l4 2" />
            <circle cx="12" cy="12" r="10" />
          </svg>
        </div>
        <div className="absolute -right-1 -top-1 h-4 w-4 animate-pulse rounded-full bg-accent" />
      </div>

      <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground">{title}</h2>
      {subtitle && <p className="mt-2 text-[15px] text-muted-foreground">{subtitle}</p>}
      <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted-foreground/70">
        {t("coming_soon_text")}
      </p>

      {/* Decorative dots */}
      <div className="mt-8 flex items-center gap-1.5">
        <div
          className="h-2 w-2 animate-bounce rounded-full bg-brand/40"
          style={{ animationDelay: "0ms" }}
        />
        <div
          className="h-2 w-2 animate-bounce rounded-full bg-brand/40"
          style={{ animationDelay: "150ms" }}
        />
        <div
          className="h-2 w-2 animate-bounce rounded-full bg-brand/40"
          style={{ animationDelay: "300ms" }}
        />
      </div>
    </div>
  );
}
