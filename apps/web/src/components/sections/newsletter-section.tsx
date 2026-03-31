"use client";

import { useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";

export function NewsletterSection() {
  const t = useTranslations("Home");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // TODO: connect to API
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1000);
  }

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand/90 to-accent p-8 sm:p-12 lg:p-16">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-white/5" />

          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t("newsletter_title")}
            </h2>
            <p className="mt-3 text-[15px] text-white/80">{t("newsletter_subtitle")}</p>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-0">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("newsletter_placeholder")}
                required
                className="h-12 flex-1 rounded-xl border-0 bg-white/15 px-5 text-sm text-white placeholder:text-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30 sm:rounded-r-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="h-12 rounded-xl bg-white px-8 text-sm font-semibold text-brand transition-all hover:bg-white/90 disabled:opacity-70 sm:rounded-l-none"
              >
                {status === "loading" ? "..." : t("newsletter_button")}
              </button>
            </form>

            {status === "success" && (
              <p className="mt-4 text-sm font-medium text-white/90">{t("newsletter_success")}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
