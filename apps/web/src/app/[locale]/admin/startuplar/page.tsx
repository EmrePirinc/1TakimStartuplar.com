"use client";

import { useEffect, useState } from "react";

interface Startup {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  descriptionTr: string | null;
  descriptionEn: string | null;
  logoUrl: string | null;
  coverImageUrl: string | null;
  websiteUrl: string | null;
  videoUrl: string | null;
  pitchDeckUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  status: string;
  stage: string;
  categories: string[];
  isHiring: boolean;
  founderName: string | null;
  founderEmail: string | null;
  teamMembers: string[];
  createdAt: string;
  updatedAt: string;
}

const STAGES = ["IDEA", "VALIDATION", "MVP", "GROWTH", "SCALE"];
const STATUSES = ["DRAFT", "PENDING", "APPROVED", "REJECTED", "ARCHIVED"];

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

function newStartup(): Startup {
  const id = `startup-${Date.now()}`;
  return {
    id,
    name: "",
    slug: "",
    tagline: null,
    descriptionTr: null,
    descriptionEn: null,
    logoUrl: null,
    coverImageUrl: null,
    websiteUrl: null,
    videoUrl: null,
    pitchDeckUrl: null,
    githubUrl: null,
    linkedinUrl: null,
    twitterUrl: null,
    status: "DRAFT",
    stage: "IDEA",
    categories: [],
    isHiring: false,
    founderName: null,
    founderEmail: null,
    teamMembers: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export default function AdminStartupsPage() {
  const [items, setItems] = useState<Startup[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [catInput, setCatInput] = useState("");
  const [memberInput, setMemberInput] = useState("");

  useEffect(() => {
    fetch("/api/admin/startups")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d)) setItems(d);
      });
  }, []);

  function update(id: string, field: keyof Startup, value: unknown) {
    setItems((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, [field]: value, updatedAt: new Date().toISOString() } : s,
      ),
    );
  }

  function addItem() {
    const item = newStartup();
    setItems((prev) => [item, ...prev]);
    setEditing(item.id);
  }

  function removeItem(id: string) {
    if (confirm("Bu startup'ı silmek istediğinize emin misiniz?")) {
      setItems((prev) => prev.filter((s) => s.id !== id));
    }
  }

  async function handleUpload(id: string, file: File, field: "logoUrl" | "coverImageUrl") {
    setUploading(id);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("itemId", `${id}-${field}`);
    fd.append("type", "startups");
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) update(id, field, data.imageUrl);
    } finally {
      setUploading(null);
    }
  }

  async function saveAll() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/startups", {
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
            <h1 className="text-2xl font-bold text-foreground">Startup Yönetimi</h1>
            <p className="mt-1 text-[14px] text-muted-foreground">{items.length} startup</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={addItem}
              className="h-10 rounded-xl border border-input bg-background px-4 text-sm font-semibold text-foreground hover:bg-secondary"
            >
              + Yeni Startup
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
                    {s.name || "Yeni Startup"}
                  </h3>
                  <div className="flex gap-2 mt-0.5">
                    <span className="text-[11px] font-medium text-accent">{s.stage}</span>
                    <span className="text-[11px] text-muted-foreground">{s.status}</span>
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
                        Startup Adı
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
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor={`tag-${s.id}`} className={labelClass}>
                        Tagline
                      </label>
                      <input
                        id={`tag-${s.id}`}
                        type="text"
                        value={s.tagline ?? ""}
                        onChange={(e) => update(s.id, "tagline", e.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`stage-${s.id}`} className={labelClass}>
                        Aşama
                      </label>
                      <select
                        id={`stage-${s.id}`}
                        value={s.stage}
                        onChange={(e) => update(s.id, "stage", e.target.value)}
                        className={inputClass}
                      >
                        {STAGES.map((st) => (
                          <option key={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`status-${s.id}`} className={labelClass}>
                        Durum
                      </label>
                      <select
                        id={`status-${s.id}`}
                        value={s.status}
                        onChange={(e) => update(s.id, "status", e.target.value)}
                        className={inputClass}
                      >
                        {STATUSES.map((st) => (
                          <option key={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`dTr-${s.id}`} className={labelClass}>
                        Açıklama (TR)
                      </label>
                      <textarea
                        id={`dTr-${s.id}`}
                        value={s.descriptionTr ?? ""}
                        onChange={(e) => update(s.id, "descriptionTr", e.target.value || null)}
                        rows={4}
                        className={textareaClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`dEn-${s.id}`} className={labelClass}>
                        Açıklama (EN)
                      </label>
                      <textarea
                        id={`dEn-${s.id}`}
                        value={s.descriptionEn ?? ""}
                        onChange={(e) => update(s.id, "descriptionEn", e.target.value || null)}
                        rows={4}
                        className={textareaClass}
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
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
                            if (f) handleUpload(s.id, f, "logoUrl");
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <span className={labelClass}>Kapak Görseli</span>
                      <div className="mt-1 flex items-center gap-2">
                        <div className="flex h-10 w-16 items-center justify-center rounded-lg bg-secondary overflow-hidden">
                          {s.coverImageUrl ? (
                            <img
                              src={s.coverImageUrl}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="text-[9px] text-muted-foreground">Yok</span>
                          )}
                        </div>
                        <label
                          htmlFor={`cover-${s.id}`}
                          className="cursor-pointer rounded-lg border border-input px-3 py-2 text-[12px] font-medium hover:bg-secondary"
                        >
                          Yükle
                        </label>
                        <input
                          id={`cover-${s.id}`}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleUpload(s.id, f, "coverImageUrl");
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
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
                    <div>
                      <label htmlFor={`vid-${s.id}`} className={labelClass}>
                        Video URL
                      </label>
                      <input
                        id={`vid-${s.id}`}
                        type="url"
                        value={s.videoUrl ?? ""}
                        onChange={(e) => update(s.id, "videoUrl", e.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`deck-${s.id}`} className={labelClass}>
                        Pitch Deck
                      </label>
                      <input
                        id={`deck-${s.id}`}
                        type="url"
                        value={s.pitchDeckUrl ?? ""}
                        onChange={(e) => update(s.id, "pitchDeckUrl", e.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor={`gh-${s.id}`} className={labelClass}>
                        GitHub
                      </label>
                      <input
                        id={`gh-${s.id}`}
                        type="url"
                        value={s.githubUrl ?? ""}
                        onChange={(e) => update(s.id, "githubUrl", e.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`li-${s.id}`} className={labelClass}>
                        LinkedIn
                      </label>
                      <input
                        id={`li-${s.id}`}
                        type="url"
                        value={s.linkedinUrl ?? ""}
                        onChange={(e) => update(s.id, "linkedinUrl", e.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`tw-${s.id}`} className={labelClass}>
                        Twitter/X
                      </label>
                      <input
                        id={`tw-${s.id}`}
                        type="url"
                        value={s.twitterUrl ?? ""}
                        onChange={(e) => update(s.id, "twitterUrl", e.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <span className={labelClass}>Kategoriler</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {s.categories.map((cat, i) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() =>
                            update(
                              s.id,
                              "categories",
                              s.categories.filter((_, idx) => idx !== i),
                            )
                          }
                          className="rounded-full bg-brand/5 px-2.5 py-1 text-[11px] font-semibold text-brand hover:bg-destructive/10 hover:text-destructive"
                        >
                          {cat} ×
                        </button>
                      ))}
                    </div>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        type="text"
                        value={catInput}
                        onChange={(e) => setCatInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            if (catInput.trim()) {
                              update(s.id, "categories", [...s.categories, catInput.trim()]);
                              setCatInput("");
                            }
                          }
                        }}
                        placeholder="Kategori ekle..."
                        className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-[12px]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (catInput.trim()) {
                            update(s.id, "categories", [...s.categories, catInput.trim()]);
                            setCatInput("");
                          }
                        }}
                        className="h-9 rounded-lg bg-secondary px-3 text-[12px] font-medium"
                      >
                        Ekle
                      </button>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="flex items-center gap-2 pt-5">
                      <input
                        id={`hire-${s.id}`}
                        type="checkbox"
                        checked={s.isHiring}
                        onChange={(e) => update(s.id, "isHiring", e.target.checked)}
                        className="h-4 w-4 rounded border-input"
                      />
                      <label
                        htmlFor={`hire-${s.id}`}
                        className="text-[12px] font-medium text-foreground"
                      >
                        Ekip Arıyor
                      </label>
                    </div>
                    <div>
                      <label htmlFor={`fn-${s.id}`} className={labelClass}>
                        Kurucu Adı
                      </label>
                      <input
                        id={`fn-${s.id}`}
                        type="text"
                        value={s.founderName ?? ""}
                        onChange={(e) => update(s.id, "founderName", e.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`fe-${s.id}`} className={labelClass}>
                        Kurucu E-posta
                      </label>
                      <input
                        id={`fe-${s.id}`}
                        type="email"
                        value={s.founderEmail ?? ""}
                        onChange={(e) => update(s.id, "founderEmail", e.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <span className={labelClass}>Ekip Üyeleri</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {s.teamMembers.map((m, i) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() =>
                            update(
                              s.id,
                              "teamMembers",
                              s.teamMembers.filter((_, idx) => idx !== i),
                            )
                          }
                          className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium hover:bg-destructive/10 hover:text-destructive"
                        >
                          {m} ×
                        </button>
                      ))}
                    </div>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        type="text"
                        value={memberInput}
                        onChange={(e) => setMemberInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            if (memberInput.trim()) {
                              update(s.id, "teamMembers", [...s.teamMembers, memberInput.trim()]);
                              setMemberInput("");
                            }
                          }
                        }}
                        placeholder="Üye adı..."
                        className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-[12px]"
                      />
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border/40">
                    <button
                      type="button"
                      onClick={() => removeItem(s.id)}
                      className="text-[12px] font-medium text-destructive hover:underline"
                    >
                      Bu startup'ı sil
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="text-[14px] text-muted-foreground">Henüz startup eklenmemiş.</p>
              <button
                type="button"
                onClick={addItem}
                className="mt-3 text-[13px] font-semibold text-accent hover:underline"
              >
                + İlk startup'ı ekle
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
