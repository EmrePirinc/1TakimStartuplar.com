"use client";

import { useEffect, useState } from "react";

interface AboutData {
  visionTr: string;
  visionEn: string;
  missionTr: string;
  missionEn: string;
  storyTr: string;
  storyEn: string;
  partnershipTr: string;
  partnershipEn: string;
  values: { key: string; titleTr: string; titleEn: string; textTr: string; textEn: string }[];
  timeline: { date: string; textTr: string; textEn: string }[];
}

export default function AdminAboutPage() {
  const [data, setData] = useState<AboutData | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/about")
      .then((r) => r.json())
      .then(setData);
  }, []);

  function updateField(field: keyof AboutData, value: string) {
    if (!data) return;
    setData({ ...data, [field]: value });
  }

  function updateValue(idx: number, field: string, value: string) {
    if (!data) return;
    const values = [...data.values];
    const current = values[idx];
    if (!current) return;
    values[idx] = { ...current, [field]: value };
    setData({ ...data, values });
  }

  function addValue() {
    if (!data) return;
    setData({
      ...data,
      values: [
        ...data.values,
        { key: `value-${Date.now()}`, titleTr: "", titleEn: "", textTr: "", textEn: "" },
      ],
    });
  }

  function removeValue(idx: number) {
    if (!data) return;
    setData({ ...data, values: data.values.filter((_, i) => i !== idx) });
  }

  function updateTimeline(idx: number, field: string, value: string) {
    if (!data) return;
    const timeline = [...data.timeline];
    const current = timeline[idx];
    if (!current) return;
    timeline[idx] = { ...current, [field]: value };
    setData({ ...data, timeline });
  }

  function addTimeline() {
    if (!data) return;
    setData({ ...data, timeline: [...data.timeline, { date: "", textTr: "", textEn: "" }] });
  }

  function removeTimeline(idx: number) {
    if (!data) return;
    setData({ ...data, timeline: data.timeline.filter((_, i) => i !== idx) });
  }

  async function save() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/about", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setMessage(res.ok ? "Kaydedildi!" : "Hata oluştu");
    } finally {
      setSaving(false);
    }
  }

  if (!data)
    return (
      <main className="py-10">
        <div className="mx-auto max-w-4xl px-4 text-center text-muted-foreground">
          Yükleniyor...
        </div>
      </main>
    );

  const inputClass =
    "mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
  const textareaClass =
    "mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
  const labelClass = "block text-[12px] font-medium text-foreground";

  return (
    <main className="py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Hakkımızda Sayfa Yönetimi</h1>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="h-10 rounded-xl bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-md disabled:opacity-70"
          >
            {saving ? "Kaydediliyor..." : "Kaydet"}
          </button>
        </div>

        {message && (
          <div className="mt-4 rounded-xl bg-success/10 px-4 py-3 text-[13px] font-medium text-success">
            {message}
          </div>
        )}

        <div className="mt-8 space-y-6">
          {/* Vision */}
          <section className="rounded-2xl border border-border/60 bg-card p-5">
            <h2 className="text-[15px] font-semibold text-foreground">Vizyon</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="vTr" className={labelClass}>
                  Türkçe
                </label>
                <textarea
                  id="vTr"
                  value={data.visionTr}
                  onChange={(e) => updateField("visionTr", e.target.value)}
                  rows={3}
                  className={textareaClass}
                />
              </div>
              <div>
                <label htmlFor="vEn" className={labelClass}>
                  İngilizce
                </label>
                <textarea
                  id="vEn"
                  value={data.visionEn}
                  onChange={(e) => updateField("visionEn", e.target.value)}
                  rows={3}
                  className={textareaClass}
                />
              </div>
            </div>
          </section>

          {/* Mission */}
          <section className="rounded-2xl border border-border/60 bg-card p-5">
            <h2 className="text-[15px] font-semibold text-foreground">Misyon</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="mTr" className={labelClass}>
                  Türkçe
                </label>
                <textarea
                  id="mTr"
                  value={data.missionTr}
                  onChange={(e) => updateField("missionTr", e.target.value)}
                  rows={3}
                  className={textareaClass}
                />
              </div>
              <div>
                <label htmlFor="mEn" className={labelClass}>
                  İngilizce
                </label>
                <textarea
                  id="mEn"
                  value={data.missionEn}
                  onChange={(e) => updateField("missionEn", e.target.value)}
                  rows={3}
                  className={textareaClass}
                />
              </div>
            </div>
          </section>

          {/* Story */}
          <section className="rounded-2xl border border-border/60 bg-card p-5">
            <h2 className="text-[15px] font-semibold text-foreground">Hikaye</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sTr" className={labelClass}>
                  Türkçe
                </label>
                <textarea
                  id="sTr"
                  value={data.storyTr}
                  onChange={(e) => updateField("storyTr", e.target.value)}
                  rows={4}
                  className={textareaClass}
                />
              </div>
              <div>
                <label htmlFor="sEn" className={labelClass}>
                  İngilizce
                </label>
                <textarea
                  id="sEn"
                  value={data.storyEn}
                  onChange={(e) => updateField("storyEn", e.target.value)}
                  rows={4}
                  className={textareaClass}
                />
              </div>
            </div>
          </section>

          {/* Partnership */}
          <section className="rounded-2xl border border-border/60 bg-card p-5">
            <h2 className="text-[15px] font-semibold text-foreground">Partnerlik</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pTr" className={labelClass}>
                  Türkçe
                </label>
                <textarea
                  id="pTr"
                  value={data.partnershipTr}
                  onChange={(e) => updateField("partnershipTr", e.target.value)}
                  rows={2}
                  className={textareaClass}
                />
              </div>
              <div>
                <label htmlFor="pEn" className={labelClass}>
                  İngilizce
                </label>
                <textarea
                  id="pEn"
                  value={data.partnershipEn}
                  onChange={(e) => updateField("partnershipEn", e.target.value)}
                  rows={2}
                  className={textareaClass}
                />
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-foreground">Değerler</h2>
              <button
                type="button"
                onClick={addValue}
                className="text-[12px] font-semibold text-accent hover:underline"
              >
                + Değer Ekle
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {data.values.map((v, i) => (
                <div key={v.key} className="rounded-xl border border-border/40 bg-background p-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`vtTr-${i}`} className={labelClass}>
                        Başlık TR
                      </label>
                      <input
                        id={`vtTr-${i}`}
                        value={v.titleTr}
                        onChange={(e) => updateValue(i, "titleTr", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`vtEn-${i}`} className={labelClass}>
                        Başlık EN
                      </label>
                      <input
                        id={`vtEn-${i}`}
                        value={v.titleEn}
                        onChange={(e) => updateValue(i, "titleEn", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`vxTr-${i}`} className={labelClass}>
                        Açıklama TR
                      </label>
                      <input
                        id={`vxTr-${i}`}
                        value={v.textTr}
                        onChange={(e) => updateValue(i, "textTr", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`vxEn-${i}`} className={labelClass}>
                        Açıklama EN
                      </label>
                      <input
                        id={`vxEn-${i}`}
                        value={v.textEn}
                        onChange={(e) => updateValue(i, "textEn", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeValue(i)}
                    className="mt-2 text-[11px] text-destructive hover:underline"
                  >
                    Sil
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Timeline */}
          <section className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-foreground">Yol Haritası</h2>
              <button
                type="button"
                onClick={addTimeline}
                className="text-[12px] font-semibold text-accent hover:underline"
              >
                + Adım Ekle
              </button>
            </div>
            <div className="mt-3 space-y-3">
              {data.timeline.map((t, i) => (
                <div
                  key={`tl-${t.date}-${i}`}
                  className="flex gap-3 items-start rounded-xl border border-border/40 bg-background p-3"
                >
                  <div className="w-32 shrink-0">
                    <label htmlFor={`td-${i}`} className={labelClass}>
                      Tarih
                    </label>
                    <input
                      id={`td-${i}`}
                      value={t.date}
                      onChange={(e) => updateTimeline(i, "date", e.target.value)}
                      placeholder="2026 Bahar"
                      className={inputClass}
                    />
                  </div>
                  <div className="flex-1">
                    <label htmlFor={`ttTr-${i}`} className={labelClass}>
                      TR
                    </label>
                    <input
                      id={`ttTr-${i}`}
                      value={t.textTr}
                      onChange={(e) => updateTimeline(i, "textTr", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="flex-1">
                    <label htmlFor={`ttEn-${i}`} className={labelClass}>
                      EN
                    </label>
                    <input
                      id={`ttEn-${i}`}
                      value={t.textEn}
                      onChange={(e) => updateTimeline(i, "textEn", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeTimeline(i)}
                    className="mt-5 shrink-0 text-[11px] text-destructive hover:underline"
                  >
                    Sil
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
