"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const CONSENT_KEY = "1takim-cookie-consent";

export function CookieConsent() {
  const t = useTranslations("CookieConsent");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  function accept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
  }

  function reject() {
    localStorage.setItem(CONSENT_KEY, "rejected");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md animate-[slideUp_0.4s_ease-out] rounded-2xl border border-border/60 bg-card p-5 shadow-xl shadow-black/5 backdrop-blur-xl sm:left-auto sm:right-6 sm:bottom-6">
      <p className="text-[13px] leading-relaxed text-muted-foreground">{t("message")}</p>
      <div className="mt-4 flex gap-2.5">
        <button
          type="button"
          onClick={reject}
          className="flex-1 rounded-xl border border-border px-4 py-2.5 text-[13px] font-medium text-muted-foreground transition-all duration-200 hover:bg-secondary hover:text-foreground"
        >
          {t("reject")}
        </button>
        <button
          type="button"
          onClick={accept}
          className="btn-shine flex-1 rounded-xl bg-brand px-4 py-2.5 text-[13px] font-medium text-brand-foreground shadow-sm transition-all duration-200 hover:shadow-md hover:shadow-brand/10"
        >
          {t("accept")}
        </button>
      </div>
    </div>
  );
}
