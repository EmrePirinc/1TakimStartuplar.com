"use client";

import { useEffect, useState } from "react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  contentTr: string | null;
  contentEn: string | null;
  excerpt: string | null;
  coverImageUrl: string | null;
  author: string;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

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

function newBlogPost(): BlogPost {
  const id = `blog-${Date.now()}`;
  return {
    id,
    title: "",
    slug: "",
    contentTr: null,
    contentEn: null,
    excerpt: null,
    coverImageUrl: null,
    author: "",
    published: false,
    publishedAt: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export default function AdminBlogPage() {
  const [items, setItems] = useState<BlogPost[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/blog-posts")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d)) setItems(d);
      });
  }, []);

  function update(id: string, field: keyof BlogPost, value: unknown) {
    setItems((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, [field]: value, updatedAt: new Date().toISOString() } : p,
      ),
    );
  }

  function togglePublished(id: string, checked: boolean) {
    setItems((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          published: checked,
          publishedAt: checked && !p.publishedAt ? new Date().toISOString() : p.publishedAt,
          updatedAt: new Date().toISOString(),
        };
      }),
    );
  }

  function addItem() {
    const item = newBlogPost();
    setItems((prev) => [item, ...prev]);
    setEditing(item.id);
  }

  function removeItem(id: string) {
    if (confirm("Bu blog yazısını silmek istediğinize emin misiniz?")) {
      setItems((prev) => prev.filter((p) => p.id !== id));
    }
  }

  async function handleUpload(id: string, file: File) {
    setUploading(id);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("itemId", `${id}-coverImageUrl`);
    fd.append("type", "blog");
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) update(id, "coverImageUrl", data.imageUrl);
    } finally {
      setUploading(null);
    }
  }

  async function saveAll() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/blog-posts", {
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
            <h1 className="text-2xl font-bold text-foreground">Blog Yönetimi</h1>
            <p className="mt-1 text-[14px] text-muted-foreground">{items.length} yazı</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={addItem}
              className="h-10 rounded-xl border border-input bg-background px-4 text-sm font-semibold text-foreground hover:bg-secondary"
            >
              + Yeni Yazı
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
          {items.map((p) => (
            <div key={p.id} className="rounded-2xl border border-border/60 bg-card overflow-hidden">
              <button
                type="button"
                onClick={() => setEditing(editing === p.id ? null : p.id)}
                className="flex w-full items-center gap-4 p-4 text-left hover:bg-secondary/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-sm font-bold text-muted-foreground overflow-hidden">
                  {p.coverImageUrl ? (
                    <img src={p.coverImageUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    p.title.charAt(0) || "?"
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-semibold text-foreground">
                    {p.title || "Yeni Yazı"}
                  </h3>
                  <div className="flex gap-2 mt-0.5">
                    <span className="text-[11px] font-medium text-accent">
                      {p.author || "Yazar belirtilmemiş"}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {p.published ? "Yayında" : "Taslak"}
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
                  className={`text-muted-foreground transition-transform ${editing === p.id ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {editing === p.id && (
                <div className="border-t border-border/60 p-5 space-y-4">
                  {/* Row 1: Başlık + Slug */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`title-${p.id}`} className={labelClass}>
                        Başlık
                      </label>
                      <input
                        id={`title-${p.id}`}
                        type="text"
                        value={p.title}
                        onChange={(e) => {
                          update(p.id, "title", e.target.value);
                          update(p.id, "slug", slugify(e.target.value));
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`slug-${p.id}`} className={labelClass}>
                        Slug
                      </label>
                      <input
                        id={`slug-${p.id}`}
                        type="text"
                        value={p.slug}
                        onChange={(e) => update(p.id, "slug", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  {/* Row 2: Yazar + Yayınlandı */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`author-${p.id}`} className={labelClass}>
                        Yazar
                      </label>
                      <input
                        id={`author-${p.id}`}
                        type="text"
                        value={p.author}
                        onChange={(e) => update(p.id, "author", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-5">
                      <input
                        id={`published-${p.id}`}
                        type="checkbox"
                        checked={p.published}
                        onChange={(e) => togglePublished(p.id, e.target.checked)}
                        className="h-4 w-4 rounded border-input"
                      />
                      <label
                        htmlFor={`published-${p.id}`}
                        className="text-[12px] font-medium text-foreground"
                      >
                        Yayınlandı
                      </label>
                    </div>
                  </div>
                  {/* Row 3: Özet */}
                  <div>
                    <label htmlFor={`excerpt-${p.id}`} className={labelClass}>
                      Özet
                    </label>
                    <textarea
                      id={`excerpt-${p.id}`}
                      value={p.excerpt ?? ""}
                      onChange={(e) => update(p.id, "excerpt", e.target.value || null)}
                      rows={3}
                      className={textareaClass}
                    />
                  </div>
                  {/* Row 4: İçerik TR + İçerik EN */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`contentTr-${p.id}`} className={labelClass}>
                        İçerik (TR)
                      </label>
                      <textarea
                        id={`contentTr-${p.id}`}
                        value={p.contentTr ?? ""}
                        onChange={(e) => update(p.id, "contentTr", e.target.value || null)}
                        rows={10}
                        className={textareaClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`contentEn-${p.id}`} className={labelClass}>
                        İçerik (EN)
                      </label>
                      <textarea
                        id={`contentEn-${p.id}`}
                        value={p.contentEn ?? ""}
                        onChange={(e) => update(p.id, "contentEn", e.target.value || null)}
                        rows={10}
                        className={textareaClass}
                      />
                    </div>
                  </div>
                  {/* Row 5: Kapak Görseli */}
                  <div>
                    <span className={labelClass}>Kapak Görseli</span>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex h-10 w-16 items-center justify-center rounded-lg bg-secondary overflow-hidden">
                        {p.coverImageUrl ? (
                          <img
                            src={p.coverImageUrl}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="text-[9px] text-muted-foreground">Yok</span>
                        )}
                      </div>
                      <label
                        htmlFor={`cover-${p.id}`}
                        className="cursor-pointer rounded-lg border border-input px-3 py-2 text-[12px] font-medium hover:bg-secondary"
                      >
                        {uploading === p.id ? "..." : "Yükle"}
                      </label>
                      <input
                        id={`cover-${p.id}`}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleUpload(p.id, f);
                        }}
                      />
                    </div>
                  </div>
                  {/* Delete */}
                  <div className="pt-2 border-t border-border/40">
                    <button
                      type="button"
                      onClick={() => removeItem(p.id)}
                      className="text-[12px] font-medium text-destructive hover:underline"
                    >
                      Bu yazıyı sil
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="text-[14px] text-muted-foreground">Henüz blog yazısı eklenmemiş.</p>
              <button
                type="button"
                onClick={addItem}
                className="mt-3 text-[13px] font-semibold text-accent hover:underline"
              >
                + İlk yazıyı ekle
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
