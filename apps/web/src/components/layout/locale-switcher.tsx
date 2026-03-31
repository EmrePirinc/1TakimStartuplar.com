"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale() {
    const nextLocale = locale === "tr" ? "en" : "tr";
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <button
      type="button"
      onClick={switchLocale}
      className="inline-flex h-9 items-center justify-center rounded-xl px-3 text-[13px] font-semibold text-muted-foreground transition-all duration-200 hover:bg-secondary hover:text-foreground"
      aria-label={`Switch to ${locale === "tr" ? "English" : "Turkce"}`}
    >
      {locale === "tr" ? "EN" : "TR"}
    </button>
  );
}
