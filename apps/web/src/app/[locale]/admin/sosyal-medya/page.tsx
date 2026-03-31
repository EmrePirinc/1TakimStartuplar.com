"use client";

import { useState } from "react";

const PLATFORMS = [
  { id: "LINKEDIN", name: "LinkedIn", color: "bg-[#0A66C2]", configured: false },
  {
    id: "INSTAGRAM",
    name: "Instagram",
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
    configured: false,
  },
  { id: "TWITTER", name: "X (Twitter)", color: "bg-foreground", configured: false },
] as const;

const TEMPLATES = [
  { id: "new-startup", name: "Yeni Startup Tanıtımı", category: "startup" },
  { id: "event-announcement", name: "Etkinlik Duyurusu", category: "event" },
  { id: "event-reminder", name: "Etkinlik Hatırlatma", category: "event" },
  { id: "success-story", name: "Başarı Hikayesi", category: "success" },
  { id: "blog-post", name: "Blog Yazısı Paylaşımı", category: "blog" },
  { id: "demo-day", name: "Demo Day Duyurusu", category: "event" },
] as const;

const categoryColors: Record<string, string> = {
  startup: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  event: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  success: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  blog: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
};

export default function AdminSocialMediaPage() {
  const [content, setContent] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  function togglePlatform(id: string) {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  }

  function applyTemplate(id: string) {
    const tpl = TEMPLATES.find((t) => t.id === id);
    if (tpl) {
      setContent(`[${tpl.name} şablonu - değişkenleri doldurun]`);
    }
  }

  return (
    <main className="py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-foreground">Sosyal Medya Yönetimi</h1>
        <p className="mt-2 text-[14px] text-muted-foreground">
          İçerik oluşturun, önizleyin ve 3 platforma aynı anda paylaşın.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* Sol: İçerik oluşturma */}
          <div className="space-y-6">
            {/* Platform seçimi */}
            <div>
              <h2 className="text-[13px] font-semibold text-foreground">Platformlar</h2>
              <div className="mt-3 flex gap-3">
                {PLATFORMS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => togglePlatform(p.id)}
                    className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[13px] font-semibold transition-all ${
                      selectedPlatforms.includes(p.id)
                        ? "border-accent bg-accent/5 text-accent"
                        : "border-border/60 text-muted-foreground hover:border-border"
                    }`}
                  >
                    <div className={`h-3 w-3 rounded-full ${p.color}`} />
                    {p.name}
                    {!p.configured && (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground">
                        Yapılandır
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* İçerik */}
            <div>
              <label htmlFor="social-content" className="text-[13px] font-semibold text-foreground">
                İçerik
              </label>
              <textarea
                id="social-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={8}
                placeholder="Paylaşım içeriğinizi yazın veya şablon seçin..."
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <div className="mt-2 flex items-center justify-between text-[12px] text-muted-foreground">
                <span>{content.length} karakter</span>
                <span className={content.length > 280 ? "text-destructive font-medium" : ""}>
                  {content.length > 280 ? "Twitter limiti aşıldı" : "Twitter: max 280"}
                </span>
              </div>
            </div>

            {/* Aksiyon butonları */}
            <div className="flex gap-3">
              <button
                type="button"
                disabled
                className="h-11 rounded-xl bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all disabled:opacity-50"
              >
                Şimdi Paylaş
              </button>
              <button
                type="button"
                disabled
                className="h-11 rounded-xl border border-input bg-background px-6 text-sm font-semibold text-foreground transition-all disabled:opacity-50"
              >
                Zamanla
              </button>
              <button
                type="button"
                disabled
                className="h-11 rounded-xl border border-input bg-background px-6 text-sm font-semibold text-foreground transition-all disabled:opacity-50"
              >
                Taslak Kaydet
              </button>
            </div>

            <p className="rounded-xl bg-muted/50 p-4 text-[12px] text-muted-foreground">
              Sosyal medya API entegrasyonları yapılandırıldığında paylaşım aktif olacak. Şu an
              şablon ve içerik hazırlama aşamasındasınız.
            </p>
          </div>

          {/* Sağ: Şablonlar + Önizleme */}
          <div className="space-y-6">
            {/* Şablonlar */}
            <div>
              <h2 className="text-[13px] font-semibold text-foreground">İçerik Şablonları</h2>
              <div className="mt-3 space-y-2">
                {TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => applyTemplate(tpl.id)}
                    className="flex w-full items-center gap-2.5 rounded-xl border border-border/60 bg-card p-3 text-left transition-all hover:border-accent/30 hover:shadow-md"
                  >
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${categoryColors[tpl.category] ?? "bg-secondary text-muted-foreground"}`}
                    >
                      {tpl.category}
                    </span>
                    <span className="text-[12px] font-medium text-foreground">{tpl.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Önizleme */}
            {content && (
              <div>
                <h2 className="text-[13px] font-semibold text-foreground">Önizleme</h2>
                <div className="mt-3 rounded-xl border border-border/60 bg-card p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-brand/20 text-center text-[11px] font-bold leading-8 text-brand">
                      1T
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold text-foreground">1TakımStartuplar</p>
                      <p className="text-[10px] text-muted-foreground">Şimdi</p>
                    </div>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-[13px] leading-relaxed text-foreground">
                    {content}
                  </p>
                </div>
              </div>
            )}

            {/* Onay kuyruğu */}
            <div>
              <h2 className="text-[13px] font-semibold text-foreground">Onay Kuyruğu</h2>
              <div className="mt-3 rounded-xl border border-border/60 bg-card p-6 text-center">
                <p className="text-[12px] text-muted-foreground">Bekleyen paylaşım yok</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
