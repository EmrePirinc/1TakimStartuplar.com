"use client";

import { useEffect, useState } from "react";

interface Event {
  id: string;
  title: string;
  slug: string;
  descriptionTr: string | null;
  descriptionEn: string | null;
  type: "WORKSHOP" | "DEMO_DAY" | "MEETUP" | "WEBINAR" | "HACKATHON";
  startDate: string;
  endDate: string;
  location: string | null;
  isOnline: boolean;
  capacity: number | null;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

const EVENT_TYPES = ["WORKSHOP", "DEMO_DAY", "MEETUP", "WEBINAR", "HACKATHON"] as const;

const EVENT_TYPE_LABELS: Record<string, string> = {
  WORKSHOP: "Workshop",
  DEMO_DAY: "Demo Day",
  MEETUP: "Meetup",
  WEBINAR: "Webinar",
  HACKATHON: "Hackathon",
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

function newEvent(): Event {
  const id = `event-${Date.now()}`;
  return {
    id,
    title: "",
    slug: "",
    descriptionTr: null,
    descriptionEn: null,
    type: "MEETUP",
    startDate: "",
    endDate: "",
    location: null,
    isOnline: false,
    capacity: null,
    imageUrl: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export default function AdminEventsPage() {
  const [items, setItems] = useState<Event[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/events")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d)) setItems(d);
      });
  }, []);

  function update(id: string, field: keyof Event, value: unknown) {
    setItems((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, [field]: value, updatedAt: new Date().toISOString() } : e,
      ),
    );
  }

  function addItem() {
    const item = newEvent();
    setItems((prev) => [item, ...prev]);
    setEditing(item.id);
  }

  function removeItem(id: string) {
    if (confirm("Bu etkinliği silmek istediğinize emin misiniz?")) {
      setItems((prev) => prev.filter((e) => e.id !== id));
    }
  }

  async function handleUpload(id: string, file: File) {
    setUploading(id);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("itemId", `${id}-imageUrl`);
    fd.append("type", "events");
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) update(id, "imageUrl", data.imageUrl);
    } finally {
      setUploading(null);
    }
  }

  async function saveAll() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/events", {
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
            <h1 className="text-2xl font-bold text-foreground">Etkinlik Yönetimi</h1>
            <p className="mt-1 text-[14px] text-muted-foreground">{items.length} etkinlik</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={addItem}
              className="h-10 rounded-xl border border-input bg-background px-4 text-sm font-semibold text-foreground hover:bg-secondary"
            >
              + Yeni Etkinlik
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
          {items.map((e) => (
            <div key={e.id} className="rounded-2xl border border-border/60 bg-card overflow-hidden">
              <button
                type="button"
                onClick={() => setEditing(editing === e.id ? null : e.id)}
                className="flex w-full items-center gap-4 p-4 text-left hover:bg-secondary/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-sm font-bold text-muted-foreground overflow-hidden">
                  {e.imageUrl ? (
                    <img src={e.imageUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    e.title.charAt(0) || "?"
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-semibold text-foreground">
                    {e.title || "Yeni Etkinlik"}
                  </h3>
                  <div className="flex gap-2 mt-0.5">
                    <span className="text-[11px] font-medium text-accent">
                      {EVENT_TYPE_LABELS[e.type]}
                    </span>
                    {e.startDate && (
                      <span className="text-[11px] text-muted-foreground">
                        {new Date(e.startDate).toLocaleDateString("tr-TR")}
                      </span>
                    )}
                    {e.isOnline && (
                      <span className="text-[11px] text-muted-foreground">• Çevrimiçi</span>
                    )}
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
                  className={`text-muted-foreground transition-transform ${editing === e.id ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {editing === e.id && (
                <div className="border-t border-border/60 p-5 space-y-4">
                  {/* Row 1: Başlık + Slug */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`title-${e.id}`} className={labelClass}>
                        Başlık
                      </label>
                      <input
                        id={`title-${e.id}`}
                        type="text"
                        value={e.title}
                        onChange={(ev) => {
                          update(e.id, "title", ev.target.value);
                          update(e.id, "slug", slugify(ev.target.value));
                        }}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`slug-${e.id}`} className={labelClass}>
                        Slug
                      </label>
                      <input
                        id={`slug-${e.id}`}
                        type="text"
                        value={e.slug}
                        onChange={(ev) => update(e.id, "slug", ev.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  {/* Row 2: Tür + Çevrimiçi + Kapasite */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor={`type-${e.id}`} className={labelClass}>
                        Tür
                      </label>
                      <select
                        id={`type-${e.id}`}
                        value={e.type}
                        onChange={(ev) => update(e.id, "type", ev.target.value)}
                        className={inputClass}
                      >
                        {EVENT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {EVENT_TYPE_LABELS[t]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center gap-2 pt-5">
                      <input
                        id={`online-${e.id}`}
                        type="checkbox"
                        checked={e.isOnline}
                        onChange={(ev) => update(e.id, "isOnline", ev.target.checked)}
                        className="h-4 w-4 rounded border-input"
                      />
                      <label
                        htmlFor={`online-${e.id}`}
                        className="text-[12px] font-medium text-foreground"
                      >
                        Çevrimiçi
                      </label>
                    </div>
                    <div>
                      <label htmlFor={`capacity-${e.id}`} className={labelClass}>
                        Kapasite
                      </label>
                      <input
                        id={`capacity-${e.id}`}
                        type="number"
                        value={e.capacity ?? ""}
                        onChange={(ev) =>
                          update(e.id, "capacity", ev.target.value ? Number(ev.target.value) : null)
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                  {/* Row 3: Başlangıç Tarihi + Bitiş Tarihi + Konum */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor={`start-${e.id}`} className={labelClass}>
                        Başlangıç Tarihi
                      </label>
                      <input
                        id={`start-${e.id}`}
                        type="datetime-local"
                        value={e.startDate ? e.startDate.slice(0, 16) : ""}
                        onChange={(ev) =>
                          update(
                            e.id,
                            "startDate",
                            ev.target.value ? new Date(ev.target.value).toISOString() : "",
                          )
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`end-${e.id}`} className={labelClass}>
                        Bitiş Tarihi
                      </label>
                      <input
                        id={`end-${e.id}`}
                        type="datetime-local"
                        value={e.endDate ? e.endDate.slice(0, 16) : ""}
                        onChange={(ev) =>
                          update(
                            e.id,
                            "endDate",
                            ev.target.value ? new Date(ev.target.value).toISOString() : "",
                          )
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`location-${e.id}`} className={labelClass}>
                        Konum
                      </label>
                      <input
                        id={`location-${e.id}`}
                        type="text"
                        value={e.location ?? ""}
                        onChange={(ev) => update(e.id, "location", ev.target.value || null)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  {/* Row 4: Açıklama TR + Açıklama EN */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`dTr-${e.id}`} className={labelClass}>
                        Açıklama (TR)
                      </label>
                      <textarea
                        id={`dTr-${e.id}`}
                        value={e.descriptionTr ?? ""}
                        onChange={(ev) => update(e.id, "descriptionTr", ev.target.value || null)}
                        rows={4}
                        className={textareaClass}
                      />
                    </div>
                    <div>
                      <label htmlFor={`dEn-${e.id}`} className={labelClass}>
                        Açıklama (EN)
                      </label>
                      <textarea
                        id={`dEn-${e.id}`}
                        value={e.descriptionEn ?? ""}
                        onChange={(ev) => update(e.id, "descriptionEn", ev.target.value || null)}
                        rows={4}
                        className={textareaClass}
                      />
                    </div>
                  </div>
                  {/* Row 5: Etkinlik Görseli */}
                  <div>
                    <span className={labelClass}>Etkinlik Görseli</span>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex h-10 w-16 items-center justify-center rounded-lg bg-secondary overflow-hidden">
                        {e.imageUrl ? (
                          <img src={e.imageUrl} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <span className="text-[9px] text-muted-foreground">Yok</span>
                        )}
                      </div>
                      <label
                        htmlFor={`img-${e.id}`}
                        className="cursor-pointer rounded-lg border border-input px-3 py-2 text-[12px] font-medium hover:bg-secondary"
                      >
                        {uploading === e.id ? "..." : "Yükle"}
                      </label>
                      <input
                        id={`img-${e.id}`}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(ev) => {
                          const f = ev.target.files?.[0];
                          if (f) handleUpload(e.id, f);
                        }}
                      />
                    </div>
                  </div>
                  {/* Delete */}
                  <div className="pt-2 border-t border-border/40">
                    <button
                      type="button"
                      onClick={() => removeItem(e.id)}
                      className="text-[12px] font-medium text-destructive hover:underline"
                    >
                      Bu etkinliği sil
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="text-[14px] text-muted-foreground">Henüz etkinlik eklenmemiş.</p>
              <button
                type="button"
                onClick={addItem}
                className="mt-3 text-[13px] font-semibold text-accent hover:underline"
              >
                + İlk etkinliği ekle
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
