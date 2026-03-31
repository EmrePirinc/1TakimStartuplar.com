"use client";

import { useEffect, useState } from "react";

interface SiteSettings {
  branding: {
    primaryColor: string;
    accentColor: string;
    siteName: string;
    siteDescription: string;
    logoUrl: string | null;
    faviconUrl: string | null;
  };
  homepage: {
    sections: { id: string; visible: boolean; order: number; config?: Record<string, unknown> }[];
  };
  social: { twitter: string; linkedin: string; instagram: string; github: string };
  seo: { metaTitle: string; metaDescription: string; ogImage: string | null };
  contact: { email: string; phone: string };
}

const sectionLabels: Record<string, string> = {
  hero: "Hero Bölümü",
  stats: "İstatistikler",
  featured: "Öne Çıkan Startuplar",
  newsletter: "Bülten Aboneliği",
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/site-settings")
      .then((r) => r.json())
      .then(setSettings);
  }, []);

  function updateBranding(field: string, value: string | null) {
    if (!settings) return;
    setSettings({ ...settings, branding: { ...settings.branding, [field]: value } });
  }
  function updateSocial(field: string, value: string) {
    if (!settings) return;
    setSettings({ ...settings, social: { ...settings.social, [field]: value } });
  }
  function updateSeo(field: string, value: string | null) {
    if (!settings) return;
    setSettings({ ...settings, seo: { ...settings.seo, [field]: value } });
  }
  function updateContact(field: string, value: string) {
    if (!settings) return;
    setSettings({ ...settings, contact: { ...settings.contact, [field]: value } });
  }
  function toggleSection(id: string) {
    if (!settings) return;
    setSettings({
      ...settings,
      homepage: {
        sections: settings.homepage.sections.map((s) =>
          s.id === id ? { ...s, visible: !s.visible } : s,
        ),
      },
    });
  }
  function moveSection(id: string, dir: -1 | 1) {
    if (!settings) return;
    const sections = [...settings.homepage.sections].sort((a, b) => a.order - b.order);
    const idx = sections.findIndex((s) => s.id === id);
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= sections.length) return;
    const current = sections[idx];
    const target = sections[targetIdx];
    if (!current || !target) return;
    const temp = current.order;
    sections[idx] = { ...current, order: target.order };
    sections[targetIdx] = { ...target, order: temp };
    setSettings({ ...settings, homepage: { sections } });
  }

  async function save() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/site-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      setMessage(res.ok ? "Ayarlar kaydedildi!" : "Hata oluştu");
    } finally {
      setSaving(false);
    }
  }

  if (!settings)
    return (
      <main className="py-10">
        <div className="mx-auto max-w-4xl px-4 text-center text-muted-foreground">
          Yükleniyor...
        </div>
      </main>
    );

  const inputClass =
    "mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
  const labelClass = "block text-[12px] font-medium text-foreground";

  return (
    <main className="py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Site Ayarları</h1>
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

        <div className="mt-8 space-y-8">
          {/* Branding */}
          <section className="rounded-2xl border border-border/60 bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Marka Ayarları</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="siteName" className={labelClass}>
                  Site Adı
                </label>
                <input
                  id="siteName"
                  value={settings.branding.siteName}
                  onChange={(e) => updateBranding("siteName", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="siteDesc" className={labelClass}>
                  Site Açıklaması
                </label>
                <input
                  id="siteDesc"
                  value={settings.branding.siteDescription}
                  onChange={(e) => updateBranding("siteDescription", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="primaryColor" className={labelClass}>
                  Ana Renk
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    id="primaryColor"
                    type="color"
                    value={settings.branding.primaryColor}
                    onChange={(e) => updateBranding("primaryColor", e.target.value)}
                    className="h-10 w-14 cursor-pointer rounded-lg border border-input"
                  />
                  <input
                    type="text"
                    value={settings.branding.primaryColor}
                    onChange={(e) => updateBranding("primaryColor", e.target.value)}
                    className="h-10 flex-1 rounded-xl border border-input bg-background px-3 text-sm font-mono"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="accentColor" className={labelClass}>
                  Vurgu Rengi
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    id="accentColor"
                    type="color"
                    value={settings.branding.accentColor}
                    onChange={(e) => updateBranding("accentColor", e.target.value)}
                    className="h-10 w-14 cursor-pointer rounded-lg border border-input"
                  />
                  <input
                    type="text"
                    value={settings.branding.accentColor}
                    onChange={(e) => updateBranding("accentColor", e.target.value)}
                    className="h-10 flex-1 rounded-xl border border-input bg-background px-3 text-sm font-mono"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Homepage Sections */}
          <section className="rounded-2xl border border-border/60 bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Anasayfa Bölümleri</h2>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Sıralama ve görünürlüğü ayarlayın
            </p>
            <div className="mt-4 space-y-2">
              {settings.homepage.sections
                .sort((a, b) => a.order - b.order)
                .map((sec) => (
                  <div
                    key={sec.id}
                    className="flex items-center gap-3 rounded-xl border border-border/60 bg-background p-3"
                  >
                    <div className="flex flex-col gap-0.5">
                      <button
                        type="button"
                        onClick={() => moveSection(sec.id, -1)}
                        className="rounded p-0.5 text-muted-foreground hover:text-foreground"
                        aria-label="Yukarı"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m18 15-6-6-6 6" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSection(sec.id, 1)}
                        className="rounded p-0.5 text-muted-foreground hover:text-foreground"
                        aria-label="Aşağı"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    </div>
                    <span className="flex-1 text-[13px] font-medium text-foreground">
                      {sectionLabels[sec.id] ?? sec.id}
                    </span>
                    <label className="flex items-center gap-2 text-[12px] text-muted-foreground">
                      <input
                        type="checkbox"
                        checked={sec.visible}
                        onChange={() => toggleSection(sec.id)}
                        className="h-4 w-4 rounded border-input"
                      />
                      Görünür
                    </label>
                  </div>
                ))}
            </div>
          </section>

          {/* Social */}
          <section className="rounded-2xl border border-border/60 bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Sosyal Medya Linkleri</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sTwitter" className={labelClass}>
                  Twitter/X
                </label>
                <input
                  id="sTwitter"
                  value={settings.social.twitter}
                  onChange={(e) => updateSocial("twitter", e.target.value)}
                  placeholder="https://twitter.com/..."
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="sLinkedin" className={labelClass}>
                  LinkedIn
                </label>
                <input
                  id="sLinkedin"
                  value={settings.social.linkedin}
                  onChange={(e) => updateSocial("linkedin", e.target.value)}
                  placeholder="https://linkedin.com/..."
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="sInstagram" className={labelClass}>
                  Instagram
                </label>
                <input
                  id="sInstagram"
                  value={settings.social.instagram}
                  onChange={(e) => updateSocial("instagram", e.target.value)}
                  placeholder="https://instagram.com/..."
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="sGithub" className={labelClass}>
                  GitHub
                </label>
                <input
                  id="sGithub"
                  value={settings.social.github}
                  onChange={(e) => updateSocial("github", e.target.value)}
                  placeholder="https://github.com/..."
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* SEO */}
          <section className="rounded-2xl border border-border/60 bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">SEO Ayarları</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="metaTitle" className={labelClass}>
                  Meta Başlık
                </label>
                <input
                  id="metaTitle"
                  value={settings.seo.metaTitle}
                  onChange={(e) => updateSeo("metaTitle", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="metaDesc" className={labelClass}>
                  Meta Açıklama
                </label>
                <input
                  id="metaDesc"
                  value={settings.seo.metaDescription}
                  onChange={(e) => updateSeo("metaDescription", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="rounded-2xl border border-border/60 bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">İletişim Bilgileri</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cEmail" className={labelClass}>
                  E-posta
                </label>
                <input
                  id="cEmail"
                  type="email"
                  value={settings.contact.email}
                  onChange={(e) => updateContact("email", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="cPhone" className={labelClass}>
                  Telefon
                </label>
                <input
                  id="cPhone"
                  type="tel"
                  value={settings.contact.phone}
                  onChange={(e) => updateContact("phone", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
