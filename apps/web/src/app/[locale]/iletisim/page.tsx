"use client";

import { useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";

const ctaCards = [
  { key: "partner", icon: "building" },
  { key: "mentor", icon: "graduation" },
  { key: "sponsor", icon: "sparkles" },
] as const;

export default function ContactPage() {
  const t = useTranslations("Contact");
  const tCommon = useTranslations("Common");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    type: "general",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "", type: "general" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>

        {/* CTA Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {ctaCards.map((card) => (
            <div
              key={card.key}
              className="rounded-2xl border border-border/60 bg-card p-6 text-center transition-all duration-200 hover:border-accent/30 hover:shadow-md"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {t(`cta_${card.key}` as "cta_partner")}
              </h3>
              <p className="mt-2 text-[13px] text-muted-foreground">
                {t(`cta_${card.key}_text` as "cta_partner_text")}
              </p>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="mx-auto mt-16 max-w-2xl">
          {status === "success" ? (
            <div className="rounded-2xl border border-success/30 bg-success/5 p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <p className="mt-4 text-base font-semibold text-foreground">{t("success")}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Type */}
              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-[13px] font-medium text-foreground"
                >
                  {t("form_type")}
                </label>
                <select
                  id="contact-type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="general">{t("type_general")}</option>
                  <option value="partner">{t("type_partner")}</option>
                  <option value="mentor">{t("type_mentor")}</option>
                  <option value="sponsor">{t("type_sponsor")}</option>
                </select>
              </div>

              {/* Name + Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13px] font-medium text-foreground"
                  >
                    {t("form_name")}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-medium text-foreground"
                  >
                    {t("form_email")}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[13px] font-medium text-foreground"
                >
                  {t("form_subject")}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13px] font-medium text-foreground"
                >
                  {t("form_message")}
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="h-12 w-full rounded-xl bg-brand px-8 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg hover:-translate-y-px disabled:opacity-70"
              >
                {status === "loading" ? "..." : tCommon("send")}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
