"use client";

import { useEffect, useState } from "react";

interface Member {
  id: string;
  name: string;
  role: string;
  image: string | null;
  department: string | null;
  bio: string | null;
  expertise: string[];
  linkedinUrl: string | null;
  githubUrl: string | null;
}

export default function AdminTeamPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [expertiseInput, setExpertiseInput] = useState("");

  useEffect(() => {
    fetch("/api/admin/team")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setMembers(data);
      });
  }, []);

  function updateMember(id: string, field: keyof Member, value: unknown) {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  }

  function addExpertise(id: string) {
    if (!expertiseInput.trim()) return;
    const member = members.find((m) => m.id === id);
    if (!member) return;
    updateMember(id, "expertise", [...member.expertise, expertiseInput.trim()]);
    setExpertiseInput("");
  }

  function removeExpertise(id: string, index: number) {
    const member = members.find((m) => m.id === id);
    if (!member) return;
    updateMember(
      id,
      "expertise",
      member.expertise.filter((_, i) => i !== index),
    );
  }

  async function handlePhotoUpload(memberId: string, file: File) {
    setUploading(memberId);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("itemId", memberId);
    formData.append("type", "team");

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.imageUrl) {
        updateMember(memberId, "image", data.imageUrl);
        setMessage("Fotoğraf yüklendi!");
      } else {
        setMessage(data.error ?? "Yükleme başarısız");
      }
    } catch {
      setMessage("Yükleme hatası");
    } finally {
      setUploading(null);
    }
  }

  async function saveAll() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/team", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(members),
      });
      if (res.ok) {
        setMessage("Değişiklikler kaydedildi!");
        setEditing(null);
      } else {
        setMessage("Kayıt başarısız.");
      }
    } catch {
      setMessage("Bir hata oluştu.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Ekip Yönetimi</h1>
            <p className="mt-1 text-[14px] text-muted-foreground">
              Kurucu ekip üyelerinin bilgilerini düzenleyin.
            </p>
          </div>
          <button
            type="button"
            onClick={saveAll}
            disabled={saving}
            className="h-10 rounded-xl bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg hover:-translate-y-px disabled:opacity-70"
          >
            {saving ? "Kaydediliyor..." : "Tümünü Kaydet"}
          </button>
        </div>

        {message && (
          <div className="mt-4 rounded-xl bg-success/10 px-4 py-3 text-[13px] font-medium text-success">
            {message}
          </div>
        )}

        <div className="mt-8 space-y-4">
          {members.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl border border-border/60 bg-card overflow-hidden"
            >
              {/* Header - always visible */}
              <button
                type="button"
                onClick={() => setEditing(editing === member.id ? null : member.id)}
                className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-secondary/50"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-accent/20 text-lg font-bold text-brand">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt=""
                      className="h-full w-full rounded-xl object-cover"
                    />
                  ) : (
                    member.name.charAt(0)
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[15px] font-semibold text-foreground">{member.name}</h3>
                  <p className="text-[13px] text-muted-foreground">{member.role}</p>
                </div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`text-muted-foreground transition-transform ${editing === member.id ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {/* Edit form - collapsible */}
              {editing === member.id && (
                <div className="border-t border-border/60 p-5 space-y-4">
                  {/* Name + Role */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`name-${member.id}`}
                        className="block text-[12px] font-medium text-foreground"
                      >
                        Ad Soyad
                      </label>
                      <input
                        id={`name-${member.id}`}
                        type="text"
                        value={member.name}
                        onChange={(e) => updateMember(member.id, "name", e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`role-${member.id}`}
                        className="block text-[12px] font-medium text-foreground"
                      >
                        Rol / Ünvan
                      </label>
                      <input
                        id={`role-${member.id}`}
                        type="text"
                        value={member.role}
                        onChange={(e) => updateMember(member.id, "role", e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>

                  {/* Department + Image URL */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`dept-${member.id}`}
                        className="block text-[12px] font-medium text-foreground"
                      >
                        Bölüm
                      </label>
                      <input
                        id={`dept-${member.id}`}
                        type="text"
                        value={member.department ?? ""}
                        onChange={(e) =>
                          updateMember(member.id, "department", e.target.value || null)
                        }
                        className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div>
                      <span className="block text-[12px] font-medium text-foreground">
                        Profil Fotoğrafı
                      </span>
                      <div className="mt-1.5 flex items-center gap-3">
                        {/* Current photo preview */}
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-sm font-bold text-muted-foreground overflow-hidden">
                          {member.image ? (
                            <img src={member.image} alt="" className="h-full w-full object-cover" />
                          ) : (
                            member.name.charAt(0)
                          )}
                        </div>
                        {/* Upload button */}
                        <label
                          htmlFor={`photo-${member.id}`}
                          className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-input bg-background px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-secondary"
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
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" x2="12" y1="3" y2="15" />
                          </svg>
                          {uploading === member.id ? "Yükleniyor..." : "Fotoğraf Yükle"}
                        </label>
                        <input
                          id={`photo-${member.id}`}
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handlePhotoUpload(member.id, file);
                          }}
                        />
                        {member.image && (
                          <button
                            type="button"
                            onClick={() => updateMember(member.id, "image", null)}
                            className="h-10 rounded-xl px-3 text-[12px] font-medium text-destructive transition-colors hover:bg-destructive/10"
                          >
                            Kaldır
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* LinkedIn + GitHub */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`li-${member.id}`}
                        className="block text-[12px] font-medium text-foreground"
                      >
                        LinkedIn URL
                      </label>
                      <input
                        id={`li-${member.id}`}
                        type="url"
                        value={member.linkedinUrl ?? ""}
                        onChange={(e) =>
                          updateMember(member.id, "linkedinUrl", e.target.value || null)
                        }
                        placeholder="https://linkedin.com/in/..."
                        className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`gh-${member.id}`}
                        className="block text-[12px] font-medium text-foreground"
                      >
                        GitHub URL
                      </label>
                      <input
                        id={`gh-${member.id}`}
                        type="url"
                        value={member.githubUrl ?? ""}
                        onChange={(e) =>
                          updateMember(member.id, "githubUrl", e.target.value || null)
                        }
                        placeholder="https://github.com/..."
                        className="mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  </div>

                  {/* Expertise */}
                  <div>
                    <span className="block text-[12px] font-medium text-foreground">
                      Uzmanlık Alanları
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {member.expertise.map((skill, i) => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => removeExpertise(member.id, i)}
                          className="group inline-flex items-center gap-1 rounded-full bg-brand/5 px-2.5 py-1 text-[11px] font-semibold text-brand transition-colors hover:bg-destructive/10 hover:text-destructive dark:bg-brand/10"
                        >
                          {skill}
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="10"
                            height="10"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="opacity-50 group-hover:opacity-100"
                            aria-hidden="true"
                          >
                            <path d="M18 6 6 18M6 6l12 12" />
                          </svg>
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={editing === member.id ? expertiseInput : ""}
                        onChange={(e) => setExpertiseInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addExpertise(member.id);
                          }
                        }}
                        placeholder="Yeni uzmanlık ekle..."
                        className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-[13px] focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                      <button
                        type="button"
                        onClick={() => addExpertise(member.id)}
                        className="h-9 rounded-lg bg-secondary px-3 text-[13px] font-medium text-foreground transition-colors hover:bg-secondary/80"
                      >
                        Ekle
                      </button>
                    </div>
                  </div>

                  {/* Bio */}
                  <div>
                    <label
                      htmlFor={`bio-${member.id}`}
                      className="block text-[12px] font-medium text-foreground"
                    >
                      Biyografi
                    </label>
                    <textarea
                      id={`bio-${member.id}`}
                      value={member.bio ?? ""}
                      onChange={(e) => updateMember(member.id, "bio", e.target.value || null)}
                      rows={4}
                      placeholder="Kısa biyografi yazın..."
                      className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
