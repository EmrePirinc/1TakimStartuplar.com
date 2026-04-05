"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

const STAGES = ["IDEA", "VALIDATION", "MVP", "GROWTH", "SCALE"] as const;
const STAGE_LABELS: Record<string, string> = {
  IDEA: "Fikir Aşaması",
  VALIDATION: "Doğrulama",
  MVP: "MVP",
  GROWTH: "Büyüme",
  SCALE: "Ölçekleme",
};

const inputClass =
  "mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
const labelClass = "block text-[13px] font-medium text-foreground";

export default function ApplyPage() {
  const t = useTranslations("Apply");

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<"idle" | "success" | "error">("idle");

  const [form, setForm] = useState({
    name: "",
    tagline: "",
    description: "",
    stage: "IDEA",
    categories: [] as string[],
    websiteUrl: "",
    teamMembers: [] as string[],
  });
  const [categoryInput, setCategoryInput] = useState("");
  const [memberInput, setMemberInput] = useState("");

  const steps = [t("step_info"), t("step_details"), t("step_team"), t("step_review")];

  function addCategory() {
    if (!categoryInput.trim() || form.categories.length >= 5) return;
    setForm((f) => ({ ...f, categories: [...f.categories, categoryInput.trim()] }));
    setCategoryInput("");
  }

  function addMember() {
    if (!memberInput.trim()) return;
    setForm((f) => ({ ...f, teamMembers: [...f.teamMembers, memberInput.trim()] }));
    setMemberInput("");
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setResult("success");
      } else {
        const data = await res.json();
        if (data.error === "Giriş yapmalısınız") {
          setResult("error");
        } else {
          setResult("error");
        }
      }
    } catch {
      setResult("error");
    } finally {
      setSubmitting(false);
    }
  }

  const canNext =
    step === 0 ? form.name.length >= 2 : step === 1 ? form.description.length >= 10 : true;

  if (result === "success") {
    return (
      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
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
          <h1 className="mt-6 text-2xl font-bold text-foreground">Başvurunuz Alındı!</h1>
          <p className="mt-3 text-[15px] text-muted-foreground">
            Başvurunuz incelemeye alındı. Sonuç e-posta ile bildirilecektir.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>

        {/* Steps */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {steps.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold ${
                  i <= step
                    ? "bg-brand text-brand-foreground"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <span className="hidden text-[12px] font-medium text-muted-foreground sm:inline">
                {label}
              </span>
              {i < 3 && <div className="h-px w-6 bg-border sm:w-10" />}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="mt-10 rounded-2xl border border-border/60 bg-card p-6 sm:p-8">
          {/* Step 0: Temel Bilgiler */}
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="apply-name" className={labelClass}>
                  Startup Adı *
                </label>
                <input
                  id="apply-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Startup ismi"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="apply-tagline" className={labelClass}>
                  Slogan
                </label>
                <input
                  id="apply-tagline"
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
                  placeholder="Kısa açıklama (opsiyonel)"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="apply-stage" className={labelClass}>
                  Aşama *
                </label>
                <select
                  id="apply-stage"
                  value={form.stage}
                  onChange={(e) => setForm((f) => ({ ...f, stage: e.target.value }))}
                  className={inputClass}
                >
                  {STAGES.map((s) => (
                    <option key={s} value={s}>
                      {STAGE_LABELS[s]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="apply-website" className={labelClass}>
                  Web Sitesi
                </label>
                <input
                  id="apply-website"
                  type="url"
                  value={form.websiteUrl}
                  onChange={(e) => setForm((f) => ({ ...f, websiteUrl: e.target.value }))}
                  placeholder="https://..."
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* Step 1: Proje Detayları */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="apply-desc" className={labelClass}>
                  Proje Açıklaması *
                </label>
                <textarea
                  id="apply-desc"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  rows={6}
                  placeholder="Projenizi detaylı açıklayın: problem, çözüm, hedef kitle..."
                  className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <span className={labelClass}>Kategoriler (maks. 5)</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {form.categories.map((cat, i) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          categories: f.categories.filter((_, idx) => idx !== i),
                        }))
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-brand/5 px-2.5 py-1 text-[11px] font-semibold text-brand hover:bg-destructive/10 hover:text-destructive dark:bg-brand/10"
                    >
                      {cat} ×
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={categoryInput}
                    onChange={(e) => setCategoryInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addCategory();
                      }
                    }}
                    placeholder="Kategori ekle (AI, Fintech, SaaS...)"
                    className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-[13px] focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    type="button"
                    onClick={addCategory}
                    className="h-9 rounded-lg bg-secondary px-3 text-[13px] font-medium text-foreground hover:bg-secondary/80"
                  >
                    Ekle
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Ekip */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <span className={labelClass}>Ekip Üyeleri</span>
                <p className="mt-0.5 text-[12px] text-muted-foreground">
                  Sizin dışınızda ekipte kimler var?
                </p>
                <div className="mt-3 space-y-2">
                  {form.teamMembers.map((member, i) => (
                    <div key={member} className="flex items-center gap-2">
                      <span className="flex-1 rounded-xl bg-secondary px-3 py-2 text-[13px] text-foreground">
                        {member}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((f) => ({
                            ...f,
                            teamMembers: f.teamMembers.filter((_, idx) => idx !== i),
                          }))
                        }
                        className="text-[12px] text-destructive hover:underline"
                      >
                        Kaldır
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={memberInput}
                    onChange={(e) => setMemberInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addMember();
                      }
                    }}
                    placeholder="Üye adı"
                    className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-[13px] focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    type="button"
                    onClick={addMember}
                    className="h-9 rounded-lg bg-secondary px-3 text-[13px] font-medium text-foreground hover:bg-secondary/80"
                  >
                    Ekle
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Önizleme */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-[16px] font-bold text-foreground">Başvuru Özeti</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <span className="text-[12px] text-muted-foreground">Startup Adı</span>
                  <p className="text-[14px] font-medium text-foreground">{form.name}</p>
                </div>
                <div>
                  <span className="text-[12px] text-muted-foreground">Aşama</span>
                  <p className="text-[14px] font-medium text-foreground">
                    {STAGE_LABELS[form.stage]}
                  </p>
                </div>
                {form.tagline && (
                  <div className="sm:col-span-2">
                    <span className="text-[12px] text-muted-foreground">Slogan</span>
                    <p className="text-[14px] text-foreground">{form.tagline}</p>
                  </div>
                )}
                <div className="sm:col-span-2">
                  <span className="text-[12px] text-muted-foreground">Açıklama</span>
                  <p className="text-[14px] text-foreground whitespace-pre-line">
                    {form.description}
                  </p>
                </div>
                {form.categories.length > 0 && (
                  <div className="sm:col-span-2">
                    <span className="text-[12px] text-muted-foreground">Kategoriler</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {form.categories.map((c) => (
                        <span
                          key={c}
                          className="rounded-full bg-brand/5 px-2.5 py-0.5 text-[11px] font-semibold text-brand dark:bg-brand/10"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {form.teamMembers.length > 0 && (
                  <div className="sm:col-span-2">
                    <span className="text-[12px] text-muted-foreground">Ekip</span>
                    <p className="text-[14px] text-foreground">{form.teamMembers.join(", ")}</p>
                  </div>
                )}
              </div>

              {result === "error" && (
                <div className="rounded-xl bg-destructive/10 px-4 py-3 text-[13px] font-medium text-destructive">
                  Başvuru gönderilemedi. Giriş yapmış olduğunuzdan emin olun.
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="h-10 rounded-xl border border-input bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Geri
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                disabled={!canNext}
                className="h-10 rounded-xl bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg hover:-translate-y-px disabled:opacity-50"
              >
                İleri
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="h-10 rounded-xl bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg hover:-translate-y-px disabled:opacity-70"
              >
                {submitting ? "Gönderiliyor..." : "Başvuruyu Gönder"}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
