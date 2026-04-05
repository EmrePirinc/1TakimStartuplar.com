"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  role: string;
  bio: string | null;
  department: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  xp: number;
  level: number;
  createdAt: string;
}

interface LevelInfo {
  level: number;
  titleTr: string;
  titleEn: string;
  currentXP: number;
  nextLevelXP: number | null;
  progress: number;
}

const ROLE_LABELS: Record<string, Record<string, string>> = {
  tr: {
    STUDENT: "Öğrenci",
    MENTOR: "Mentör",
    ADMIN: "Admin",
    SUPER_ADMIN: "Süper Admin",
    JURY: "Jüri",
    SPONSOR: "Sponsor",
  },
  en: {
    STUDENT: "Student",
    MENTOR: "Mentor",
    ADMIN: "Admin",
    SUPER_ADMIN: "Super Admin",
    JURY: "Jury",
    SPONSOR: "Sponsor",
  },
};

const ROLE_COLORS: Record<string, string> = {
  STUDENT: "bg-secondary text-foreground",
  MENTOR: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  ADMIN: "bg-destructive/10 text-destructive",
  SUPER_ADMIN: "bg-destructive/10 text-destructive",
  JURY: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  SPONSOR: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

const inputClass =
  "mt-1 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
const labelClass = "block text-[12px] font-medium text-foreground";

export default function ProfilePage() {
  const t = useTranslations("Profile");
  const locale = useLocale();

  const [user, setUser] = useState<UserProfile | null>(null);
  const [levelInfo, setLevelInfo] = useState<LevelInfo | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name: "",
    bio: "",
    department: "",
    linkedinUrl: "",
    githubUrl: "",
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => {
        if (r.status === 401) {
          setLoading(false);
          return null;
        }
        return r.json();
      })
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
          setLevelInfo(data.levelInfo);
          setForm({
            name: data.user.name ?? "",
            bio: data.user.bio ?? "",
            department: data.user.department ?? "",
            linkedinUrl: data.user.linkedinUrl ?? "",
            githubUrl: data.user.githubUrl ?? "",
          });
        }
        setLoading(false);
      });
  }, []);

  async function handleSave() {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name || undefined,
          bio: form.bio || null,
          department: form.department || null,
          linkedinUrl: form.linkedinUrl || null,
          githubUrl: form.githubUrl || null,
        }),
      });
      if (res.ok) {
        const updated = await res.json();
        setUser((prev) => (prev ? { ...prev, ...updated } : prev));
        setMessage(t("saved"));
        setEditMode(false);
      } else {
        setMessage(t("error"));
      }
    } catch {
      setMessage(t("error"));
    } finally {
      setSaving(false);
    }
  }

  async function handlePhotoUpload(file: File) {
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/profile/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.imageUrl) {
        setUser((prev) => (prev ? { ...prev, image: data.imageUrl } : prev));
      } else {
        setMessage(data.error ?? t("error"));
      }
    } catch {
      setMessage(t("error"));
    } finally {
      setUploading(false);
    }
  }

  function formatDate(dateStr: string) {
    try {
      const d =
        dateStr && typeof dateStr === "object" && "_seconds" in (dateStr as Record<string, unknown>)
          ? new Date((dateStr as unknown as { _seconds: number })._seconds * 1000)
          : new Date(dateStr);
      return d.toLocaleDateString(locale === "tr" ? "tr-TR" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return "-";
    }
  }

  if (loading) {
    return (
      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-muted-foreground">{t("saving")}</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">{t("title")}</h1>
          <p className="mt-4 text-muted-foreground">{t("not_logged_in")}</p>
          <a
            href="/giris"
            className="mt-6 inline-block h-10 rounded-xl bg-brand px-6 py-2.5 text-sm font-semibold text-brand-foreground shadow-md"
          >
            {t("login_button")}
          </a>
        </div>
      </main>
    );
  }

  const roleLabel = ROLE_LABELS[locale]?.[user.role] ?? user.role;
  const levelTitle = levelInfo ? (locale === "tr" ? levelInfo.titleTr : levelInfo.titleEn) : "";

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Message */}
        {message && (
          <div className="rounded-xl bg-success/10 px-4 py-3 text-[13px] font-medium text-success">
            {message}
          </div>
        )}

        {/* Profile Header */}
        <div className="rounded-2xl border border-border/60 bg-card p-6">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            {/* Avatar */}
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/20 to-accent/20 text-3xl font-bold text-brand overflow-hidden">
                {user.image ? (
                  <img src={user.image} alt="" className="h-full w-full object-cover" />
                ) : (
                  (user.name ?? user.email).charAt(0).toUpperCase()
                )}
              </div>
              <label
                htmlFor="photo-upload"
                className="absolute -bottom-2 -right-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-brand text-brand-foreground shadow-md transition-transform hover:scale-110"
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
              </label>
              <input
                id="photo-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handlePhotoUpload(file);
                }}
              />
              {uploading && (
                <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-background/70">
                  <span className="text-[11px] font-medium">...</span>
                </div>
              )}
            </div>

            {/* Name + Role */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-bold text-foreground">{user.name ?? user.email}</h1>
              <p className="mt-1 text-[14px] text-muted-foreground">{user.email}</p>
              <div className="mt-2 flex items-center justify-center gap-2 sm:justify-start">
                <span
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold ${ROLE_COLORS[user.role] ?? ROLE_COLORS.STUDENT}`}
                >
                  {roleLabel}
                </span>
                {user.department && (
                  <span className="text-[12px] text-muted-foreground">{user.department}</span>
                )}
              </div>
            </div>

            {/* Edit button */}
            {!editMode && (
              <button
                type="button"
                onClick={() => setEditMode(true)}
                className="h-10 rounded-xl border border-input bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                {t("edit")}
              </button>
            )}
          </div>
        </div>

        {/* XP / Level Card */}
        {levelInfo && (
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[14px] font-semibold text-foreground">
                  {t("level")} {levelInfo.level} — {levelTitle}
                </h2>
                <p className="mt-0.5 text-[12px] text-muted-foreground">
                  {levelInfo.nextLevelXP
                    ? t("xp_progress", {
                        current: String(levelInfo.currentXP),
                        next: String(levelInfo.nextLevelXP),
                      })
                    : t("max_level")}
                </p>
              </div>
              <span className="text-2xl font-bold text-brand">{levelInfo.currentXP} XP</span>
            </div>
            {/* Progress bar */}
            <div className="mt-4 h-2 w-full rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand to-accent transition-all"
                style={{ width: `${levelInfo.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Profile Info / Edit Form */}
        <div className="rounded-2xl border border-border/60 bg-card p-6">
          {editMode ? (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="edit-name" className={labelClass}>
                    {t("name")}
                  </label>
                  <input
                    id="edit-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="edit-dept" className={labelClass}>
                    {t("department")}
                  </label>
                  <input
                    id="edit-dept"
                    type="text"
                    value={form.department}
                    onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
                    placeholder={t("department_placeholder")}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-bio" className={labelClass}>
                  {t("bio")}
                </label>
                <textarea
                  id="edit-bio"
                  value={form.bio}
                  onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                  rows={4}
                  placeholder={t("bio_placeholder")}
                  className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="edit-li" className={labelClass}>
                    {t("linkedin")}
                  </label>
                  <input
                    id="edit-li"
                    type="url"
                    value={form.linkedinUrl}
                    onChange={(e) => setForm((f) => ({ ...f, linkedinUrl: e.target.value }))}
                    placeholder="https://linkedin.com/in/..."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="edit-gh" className={labelClass}>
                    {t("github")}
                  </label>
                  <input
                    id="edit-gh"
                    type="url"
                    value={form.githubUrl}
                    onChange={(e) => setForm((f) => ({ ...f, githubUrl: e.target.value }))}
                    placeholder="https://github.com/..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="h-10 rounded-xl bg-brand px-6 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg hover:-translate-y-px disabled:opacity-70"
                >
                  {saving ? t("saving") : t("save")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditMode(false);
                    if (user) {
                      setForm({
                        name: user.name ?? "",
                        bio: user.bio ?? "",
                        department: user.department ?? "",
                        linkedinUrl: user.linkedinUrl ?? "",
                        githubUrl: user.githubUrl ?? "",
                      });
                    }
                  }}
                  className="h-10 rounded-xl border border-input bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  {t("cancel")}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {user.bio && (
                <div>
                  <span className="block text-[12px] font-medium text-muted-foreground">
                    {t("bio")}
                  </span>
                  <p className="mt-1 text-[14px] text-foreground whitespace-pre-line">{user.bio}</p>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                {user.linkedinUrl && (
                  <div>
                    <span className="block text-[12px] font-medium text-muted-foreground">
                      {t("linkedin")}
                    </span>
                    <a
                      href={user.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[14px] text-brand hover:underline truncate"
                    >
                      {user.linkedinUrl}
                    </a>
                  </div>
                )}
                {user.githubUrl && (
                  <div>
                    <span className="block text-[12px] font-medium text-muted-foreground">
                      {t("github")}
                    </span>
                    <a
                      href={user.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[14px] text-brand hover:underline truncate"
                    >
                      {user.githubUrl}
                    </a>
                  </div>
                )}
              </div>

              {/* Read-only info */}
              <div className="border-t border-border/60 pt-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <span className="block text-[12px] font-medium text-muted-foreground">
                      {t("email")}
                    </span>
                    <p className="mt-0.5 text-[14px] text-foreground">{user.email}</p>
                  </div>
                  <div>
                    <span className="block text-[12px] font-medium text-muted-foreground">
                      {t("role")}
                    </span>
                    <p className="mt-0.5 text-[14px] text-foreground">{roleLabel}</p>
                  </div>
                  <div>
                    <span className="block text-[12px] font-medium text-muted-foreground">
                      {t("joined")}
                    </span>
                    <p className="mt-0.5 text-[14px] text-foreground">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
