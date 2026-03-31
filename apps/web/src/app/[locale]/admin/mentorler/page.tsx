"use client";

import { useEffect, useState } from "react";

interface Mentor {
  id: string;
  name: string;
  slug: string;
  expertise: string[];
  bio: string | null;
  photoUrl: string | null;
  isAvailable: boolean;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  websiteUrl: string | null;
  email: string | null;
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

function newMentor(): Mentor {
  const id = `mentor-${Date.now()}`;
  return {
    id,
    name: "",
    slug: "",
    expertise: [],
    bio: null,
    photoUrl: null,
    isAvailable: true,
    linkedinUrl: null,
    twitterUrl: null,
    websiteUrl: null,
    email: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export default function AdminMentorsPage() {
  const [items, setItems] = useState<Mentor[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [expertiseInput, setExpertiseInput] = useState("");

  useEffect(() => {
    fetch("/api/admin/mentors")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d)) setItems(d);
      });
  }, []);

  function update(id: string, field: keyof Mentor, value: unknown) {
    setItems((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, [field]: value, updatedAt: new Date().toISOString() } : m,
      ),
    );
  }

  function addItem() {
    const item = newMentor();
    setItems((prev) => [item, ...prev]);
    setEditing(item.id);
  }

  function removeItem(id: string) {
    if (confirm("Bu mentörü silmek istediğinize emin misiniz?")) {
      setItems((prev) => prev.filter((m) => m.id !== id));
    }
  }

  async function handleUpload(id: string, file: File) {
    setUploading(id);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("itemId", `${id}-photoUrl`);
    fd.append("type", "mentors");
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) update(id, "photoUrl", data.imageUrl);
    } finally {
      setUploading(null);
    }
  }

  async function saveAll() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/mentors", {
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
            <h1 className="text-2xl font-bold text-foreground">Mentör Yönetimi</h1>
            <p className="mt-1 text-[14px] text-muted-foreground">{items.length} mentör</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={addItem}
              className="h-10 rounded-xl border border-input bg-background px-4 text-sm font-semibold text-foreground hover:bg-secondary"
            >
              + Yeni Mentör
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
          {items.map((m) => (
            <div key={m.id} className="rounded-2xl border border-border/60 bg-card overflow-hidden">
              <button
                type="button"
                onClick={() => setEditing(editing === m.id ? null : m.id)}
                className="flex w-full items-center gap-4 p-4 text-left hover:bg-secondary/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-sm font-bold text-muted-foreground overflow-hidden">
                  {m.photoUrl ? (
                    <img src={m.photoUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    m.name.charAt(0) || "?"
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-semibold text-foreground">
                    {m.name || "Yeni Mentör"}
                  </h3>
                  <div className="flex gap-2 mt-0.5">
                    <span className="text-[11px] font-medium text-accent">
                      {m.expertise.slice(0, 3).join(", ")}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {m.isAvailable ? "Müsait" : "Müsait Değil"}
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
                  className={`text-muted-foreground transition-transform ${editing === m.id ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {editing === m.id && (
                <div className="border-t border-border/60 p-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`name-${m.id}`} className={labelClass}>
                        Ad
                      </label>
                      <input
                        id={`name-${m.id}`}
                        type="text"
                        value={m.name}
                        onChange={(e) => {
                          update(m.id, "name", e.target.value);
                          update(m.id, "slug", slugify(e.target.value));
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`slug-${m.id}`} className={labelClass}>
                        Slug
                      </label>
                      <input
                        id={`slug-${m.id}`}
                        type="text"
                        value={m.slug}
                        onChange={(e) => update(m.id, "slug", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`email-${m.id}`} className={labelClass}>
                        E-posta
                      </label>
                      <input
                        id={`email-${m.id}`}
                        type="email"
                        value={m.email ?? ""}
                        onChange={(e) => update(m.id, "email", e.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-5">
                      <input
                        id={`avail-${m.id}`}
                        type="checkbox"
                        checked={m.isAvailable}
                        onChange={(e) => update(m.id, "isAvailable", e.target.checked)}
                        className="h-4 w-4 rounded border-input"
                      />
                      <label
                        htmlFor={`avail-${m.id}`}
                        className="text-[12px] font-medium text-foreground"
                      >
                        Müsait
                      </label>
                    </div>
                  </div>
                  <div>
                    <label htmlFor={`bio-${m.id}`} className={labelClass}>
                      Biyografi
                    </label>
                    <textarea
                      id={`bio-${m.id}`}
                      value={m.bio ?? ""}
                      onChange={(e) => update(m.id, "bio", e.target.value || null)}
                      rows={4}
                      className={textareaClass}
                    />
                  </div>
                  <div>
                    <span className={labelClass}>Uzmanlık Alanları</span>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {m.expertise.map((exp, i) => (
                        <button
                          key={exp}
                          type="button"
                          onClick={() =>
                            update(
                              m.id,
                              "expertise",
                              m.expertise.filter((_, idx) => idx !== i),
                            )
                          }
                          className="rounded-full bg-brand/5 px-2.5 py-1 text-[11px] font-semibold text-brand hover:bg-destructive/10 hover:text-destructive"
                        >
                          {exp} ×
                        </button>
                      ))}
                    </div>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        type="text"
                        value={expertiseInput}
                        onChange={(e) => setExpertiseInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            if (expertiseInput.trim()) {
                              update(m.id, "expertise", [...m.expertise, expertiseInput.trim()]);
                              setExpertiseInput("");
                            }
                          }
                        }}
                        placeholder="Uzmanlık alanı ekle..."
                        className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-[12px]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (expertiseInput.trim()) {
                            update(m.id, "expertise", [...m.expertise, expertiseInput.trim()]);
                            setExpertiseInput("");
                          }
                        }}
                        className="h-9 rounded-lg bg-secondary px-3 text-[12px] font-medium"
                      >
                        Ekle
                      </button>
                    </div>
                  </div>
                  <div>
                    <span className={labelClass}>Fotoğraf</span>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary overflow-hidden">
                        {m.photoUrl ? (
                          <img src={m.photoUrl} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <span className="text-[9px] text-muted-foreground">Yok</span>
                        )}
                      </div>
                      <label
                        htmlFor={`photo-${m.id}`}
                        className="cursor-pointer rounded-lg border border-input px-3 py-2 text-[12px] font-medium hover:bg-secondary"
                      >
                        {uploading === m.id ? "..." : "Yükle"}
                      </label>
                      <input
                        id={`photo-${m.id}`}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleUpload(m.id, f);
                        }}
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor={`li-${m.id}`} className={labelClass}>
                        LinkedIn
                      </label>
                      <input
                        id={`li-${m.id}`}
                        type="url"
                        value={m.linkedinUrl ?? ""}
                        onChange={(e) => update(m.id, "linkedinUrl", e.target.value || null)}
                        placeholder="https://..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`tw-${m.id}`} className={labelClass}>
                        Twitter/X
                      </label>
                      <input
                        id={`tw-${m.id}`}
                        type="url"
                        value={m.twitterUrl ?? ""}
                        onChange={(e) => update(m.id, "twitterUrl", e.target.value || null)}
                        placeholder="https://..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`web-${m.id}`} className={labelClass}>
                        Web Sitesi
                      </label>
                      <input
                        id={`web-${m.id}`}
                        type="url"
                        value={m.websiteUrl ?? ""}
                        onChange={(e) => update(m.id, "websiteUrl", e.target.value || null)}
                        placeholder="https://..."
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border/40">
                    <button
                      type="button"
                      onClick={() => removeItem(m.id)}
                      className="text-[12px] font-medium text-destructive hover:underline"
                    >
                      Bu mentörü sil
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="text-[14px] text-muted-foreground">Henüz mentör eklenmemiş.</p>
              <button
                type="button"
                onClick={addItem}
                className="mt-3 text-[13px] font-semibold text-accent hover:underline"
              >
                + İlk mentörü ekle
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
