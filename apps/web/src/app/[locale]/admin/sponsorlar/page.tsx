"use client";

import { useEffect, useState } from "react";

interface Sponsor {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  tier: "BRONZE" | "SILVER" | "GOLD" | "PLATINUM";
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

const TIERS = ["BRONZE", "SILVER", "GOLD", "PLATINUM"] as const;
const TIER_LABELS: Record<string, string> = {
  BRONZE: "Bronz",
  SILVER: "Gümüş",
  GOLD: "Altın",
  PLATINUM: "Platin",
};

function slugify(text: string): string {
  const map: Record<string, string> = {
    ç: "c",
    ş: "s",
    ğ: "g",
    ü: "u",
    ö: "o",
    ı: "i",
    Ç: "c",
    Ş: "s",
    Ğ: "g",
    Ü: "u",
    Ö: "o",
    İ: "i",
  };
  return text
    .replace(/[çşğüöıÇŞĞÜÖİ]/g, (c) => map[c] ?? c)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function newSponsor(): Sponsor {
  const id = `sponsor-${Date.now()}`;
  return {
    id,
    name: "",
    slug: "",
    logoUrl: null,
    websiteUrl: null,
    tier: "BRONZE",
    description: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export default function AdminSponsorsPage() {
  const [items, setItems] = useState<Sponsor[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/sponsors")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d)) setItems(d);
      });
  }, []);

  function update(id: string, field: keyof Sponsor, value: unknown) {
    setItems((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, [field]: value, updatedAt: new Date().toISOString() } : s,
      ),
    );
  }

  function addItem() {
    const item = newSponsor();
    setItems((prev) => [item, ...prev]);
    setEditing(item.id);
  }

  function removeItem(id: string) {
    if (confirm("Bu sponsoru silmek istediğinize emin misiniz?")) {
      setItems((prev) => prev.filter((s) => s.id !== id));
    }
  }

  async function handleUpload(id: string, file: File) {
    setUploading(id);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("itemId", `${id}-logoUrl`);
    fd.append("type", "sponsors");
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) update(id, "logoUrl", data.imageUrl);
    } finally {
      setUploading(null);
    }
  }

  async function saveAll() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/sponsors", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(items),
      });
      setMessage(res.ok ? "Kaydedildi!" : "Hata oluştu");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
  const labelClass = "block text-[12px] font-medium text-foreground";
  const textareaClass =
    "mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <main className="py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Sponsor Yönetimi</h1>
            <p className="mt-1 text-[14px] text-muted-foreground">{items.length} sponsor</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={addItem}
              className="h-10 rounded-xl border border-input bg-background px-4 text-sm font-semibold text-foreground hover:bg-secondary"
            >
              + Yeni Sponsor
            </button>
            <button
              type="button"
              onClick={saveAll}
              disabled={saving}
              className="h-10 rounded-xl bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-md disabled:opacity-70"
            >
              {saving ? "Kaydediliyor..." : "Tümünü Kaydet"}
            </button>
          </div>
        </div>

        {message && (
          <div className="mt-4 rounded-xl bg-success/10 px-4 py-3 text-[13px] font-medium text-success">
            {message}
          </div>
        )}

        <div className="mt-8 space-y-3">
          {items.map((s) => (
            <div key={s.id} className="rounded-2xl border border-border/60 bg-card overflow-hidden">
              <button
                type="button"
                onClick={() => setEditing(editing === s.id ? null : s.id)}
                className="flex w-full items-center gap-4 p-4 text-left hover:bg-secondary/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-sm font-bold text-muted-foreground overflow-hidden">
                  {s.logoUrl ? (
                    <img src={s.logoUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    s.name.charAt(0) || "?"
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-semibold text-foreground">
                    {s.name || "Yeni Sponsor"}
                  </h3>
                  <div className="flex gap-2 mt-0.5">
                    <span className="text-[11px] font-medium text-accent">
                      {TIER_LABELS[s.tier]}
                    </span>
                  </div>
                </div>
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
                  className={`text-muted-foreground transition-transform ${editing === s.id ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {editing === s.id && (
                <div className="border-t border-border/60 p-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`name-${s.id}`} className={labelClass}>
                        Ad
                      </label>
                      <input
                        id={`name-${s.id}`}
                        type="text"
                        value={s.name}
                        onChange={(e) => {
                          update(s.id, "name", e.target.value);
                          update(s.id, "slug", slugify(e.target.value));
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`slug-${s.id}`} className={labelClass}>
                        Slug
                      </label>
                      <input
                        id={`slug-${s.id}`}
                        type="text"
                        value={s.slug}
                        onChange={(e) => update(s.id, "slug", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`tier-${s.id}`} className={labelClass}>
                        Seviye
                      </label>
                      <select
                        id={`tier-${s.id}`}
                        value={s.tier}
                        onChange={(e) => update(s.id, "tier", e.target.value)}
                        className={inputClass}
                      >
                        {TIERS.map((t) => (
                          <option key={t} value={t}>
                            {TIER_LABELS[t]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`web-${s.id}`} className={labelClass}>
                        Web Sitesi
                      </label>
                      <input
                        id={`web-${s.id}`}
                        type="url"
                        value={s.websiteUrl ?? ""}
                        onChange={(e) => update(s.id, "websiteUrl", e.target.value || null)}
                        placeholder="https://..."
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor={`desc-${s.id}`} className={labelClass}>
                      Açıklama
                    </label>
                    <textarea
                      id={`desc-${s.id}`}
                      value={s.description ?? ""}
                      onChange={(e) => update(s.id, "description", e.target.value || null)}
                      rows={4}
                      className={textareaClass}
                    />
                  </div>
                  <div>
                    <span className={labelClass}>Logo</span>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary overflow-hidden">
                        {s.logoUrl ? (
                          <img src={s.logoUrl} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <span className="text-[9px] text-muted-foreground">Yok</span>
                        )}
                      </div>
                      <label
                        htmlFor={`logo-${s.id}`}
                        className="cursor-pointer rounded-lg border border-input px-3 py-2 text-[12px] font-medium hover:bg-secondary"
                      >
                        {uploading === s.id ? "..." : "Yükle"}
                      </label>
                      <input
                        id={`logo-${s.id}`}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleUpload(s.id, f);
                        }}
                      />
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border/40">
                    <button
                      type="button"
                      onClick={() => removeItem(s.id)}
                      className="text-[12px] font-medium text-destructive hover:underline"
                    >
                      Bu sponsoru sil
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="text-[14px] text-muted-foreground">Henüz sponsor eklenmemiş.</p>
              <button
                type="button"
                onClick={addItem}
                className="mt-3 text-[13px] font-semibold text-accent hover:underline"
              >
                + İlk sponsoru ekle
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
