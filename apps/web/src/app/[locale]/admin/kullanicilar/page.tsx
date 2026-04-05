"use client";

import { useEffect, useState } from "react";

interface UserItem {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  role: string;
  department: string | null;
  xp: number;
  level: number;
  createdAt: string;
}

const ROLES = ["STUDENT", "MENTOR", "JURY", "SPONSOR", "ADMIN", "SUPER_ADMIN"] as const;

const ROLE_LABELS: Record<string, string> = {
  STUDENT: "Öğrenci",
  MENTOR: "Mentör",
  ADMIN: "Admin",
  SUPER_ADMIN: "Süper Admin",
  JURY: "Jüri",
  SPONSOR: "Sponsor",
};

const ROLE_COLORS: Record<string, string> = {
  STUDENT: "bg-secondary text-foreground",
  MENTOR: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  ADMIN: "bg-destructive/10 text-destructive",
  SUPER_ADMIN: "bg-destructive/10 text-destructive",
  JURY: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  SPONSOR: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [roleFilter, setRoleFilter] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [sessionRole, setSessionRole] = useState("");
  const [pendingRoles, setPendingRoles] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/admin/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.role) setSessionRole(d.role);
      });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("pageSize", "20");
    if (roleFilter) params.set("role", roleFilter);

    fetch(`/api/admin/users?${params}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.users) {
          setUsers(data.users);
          setTotalPages(data.totalPages ?? 1);
          setTotal(data.total ?? 0);
        }
      });
  }, [page, roleFilter]);

  const filteredUsers = search
    ? users.filter(
        (u) =>
          (u.name ?? "").toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase()),
      )
    : users;

  async function saveRole(userId: string) {
    const newRole = pendingRoles[userId];
    if (!newRole) return;

    setSaving(userId);
    setMessage("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role: newRole }),
      });
      if (res.ok) {
        setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)));
        setPendingRoles((prev) => {
          const next = { ...prev };
          delete next[userId];
          return next;
        });
        setMessage("Rol güncellendi!");
      } else {
        const err = await res.json();
        setMessage(err.error ?? "Güncelleme başarısız.");
      }
    } catch {
      setMessage("Bir hata oluştu.");
    } finally {
      setSaving(null);
    }
  }

  function formatDate(dateStr: string) {
    try {
      const d =
        dateStr && typeof dateStr === "object" && "_seconds" in (dateStr as Record<string, unknown>)
          ? new Date((dateStr as unknown as { _seconds: number })._seconds * 1000)
          : new Date(dateStr);
      return d.toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" });
    } catch {
      return "-";
    }
  }

  const availableRoles = ROLES.filter((r) => r !== "SUPER_ADMIN" || sessionRole === "SUPER_ADMIN");

  return (
    <main className="py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Üye Yönetimi</h1>
          <p className="mt-1 text-[14px] text-muted-foreground">
            Kayıtlı üyelerin rollerini yönetin. Toplam {total} üye.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <select
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Tüm Roller</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {ROLE_LABELS[r] ?? r}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="İsim veya e-posta ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 flex-1 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Message */}
        {message && (
          <div className="mt-4 rounded-xl bg-success/10 px-4 py-3 text-[13px] font-medium text-success">
            {message}
          </div>
        )}

        {/* User list */}
        <div className="mt-6 space-y-3">
          {filteredUsers.length === 0 && (
            <p className="py-12 text-center text-[14px] text-muted-foreground">
              Kullanıcı bulunamadı.
            </p>
          )}

          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="rounded-2xl border border-border/60 bg-card overflow-hidden"
            >
              {/* Header */}
              <button
                type="button"
                onClick={() => setEditing(editing === user.id ? null : user.id)}
                className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-secondary/50"
              >
                {/* Avatar */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-accent/20 text-lg font-bold text-brand overflow-hidden">
                  {user.image ? (
                    <img src={user.image} alt="" className="h-full w-full object-cover" />
                  ) : (
                    (user.name ?? user.email).charAt(0).toUpperCase()
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[15px] font-semibold text-foreground truncate">
                    {user.name ?? "İsimsiz"}
                  </h3>
                  <p className="text-[12px] text-muted-foreground truncate">{user.email}</p>
                </div>

                {/* Role badge */}
                <span
                  className={`hidden rounded-full px-2.5 py-1 text-[11px] font-semibold sm:inline-block ${ROLE_COLORS[user.role] ?? ROLE_COLORS.STUDENT}`}
                >
                  {ROLE_LABELS[user.role] ?? user.role}
                </span>

                {/* Chevron */}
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
                  className={`text-muted-foreground transition-transform ${editing === user.id ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {/* Expanded details */}
              {editing === user.id && (
                <div className="border-t border-border/60 p-5 space-y-4">
                  {/* Read-only info */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <span className="block text-[12px] font-medium text-muted-foreground">
                        E-posta
                      </span>
                      <p className="mt-0.5 text-[14px] text-foreground">{user.email}</p>
                    </div>
                    <div>
                      <span className="block text-[12px] font-medium text-muted-foreground">
                        Bölüm
                      </span>
                      <p className="mt-0.5 text-[14px] text-foreground">{user.department ?? "-"}</p>
                    </div>
                    <div>
                      <span className="block text-[12px] font-medium text-muted-foreground">
                        Katılım Tarihi
                      </span>
                      <p className="mt-0.5 text-[14px] text-foreground">
                        {formatDate(user.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <span className="block text-[12px] font-medium text-muted-foreground">
                        XP
                      </span>
                      <p className="mt-0.5 text-[14px] text-foreground">{user.xp ?? 0}</p>
                    </div>
                    <div>
                      <span className="block text-[12px] font-medium text-muted-foreground">
                        Seviye
                      </span>
                      <p className="mt-0.5 text-[14px] text-foreground">{user.level ?? 1}</p>
                    </div>
                  </div>

                  {/* Role change */}
                  <div className="border-t border-border/60 pt-4">
                    <label
                      htmlFor={`role-${user.id}`}
                      className="block text-[12px] font-medium text-foreground"
                    >
                      Rol Değiştir
                    </label>
                    <div className="mt-1.5 flex items-center gap-3">
                      <select
                        id={`role-${user.id}`}
                        value={pendingRoles[user.id] ?? user.role}
                        onChange={(e) =>
                          setPendingRoles((prev) => ({ ...prev, [user.id]: e.target.value }))
                        }
                        className="h-10 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        {availableRoles.map((r) => (
                          <option key={r} value={r}>
                            {ROLE_LABELS[r] ?? r}
                          </option>
                        ))}
                      </select>
                      {pendingRoles[user.id] && pendingRoles[user.id] !== user.role && (
                        <button
                          type="button"
                          onClick={() => saveRole(user.id)}
                          disabled={saving === user.id}
                          className="h-10 rounded-xl bg-brand px-5 text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg hover:-translate-y-px disabled:opacity-70"
                        >
                          {saving === user.id ? "Kaydediliyor..." : "Kaydet"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="h-9 rounded-lg border border-input bg-background px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
            >
              Önceki
            </button>
            <span className="text-[13px] text-muted-foreground">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="h-9 rounded-lg border border-input bg-background px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
            >
              Sonraki
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
