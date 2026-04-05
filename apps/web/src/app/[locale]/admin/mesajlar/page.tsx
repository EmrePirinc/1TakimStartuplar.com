"use client";

import { useEffect, useState } from "react";

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
}

const TYPE_LABELS: Record<string, string> = {
  general: "Genel",
  partner: "Partner",
  mentor: "Mentör",
  sponsor: "Sponsor",
};

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin/messages")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setMessages(data);
      });
  }, []);

  async function toggleRead(id: string, read: boolean) {
    const res = await fetch("/api/admin/messages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read }),
    });
    if (res.ok) {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read } : m)));
    }
  }

  async function deleteMessage(id: string) {
    if (!confirm("Bu mesajı silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/messages?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      setEditing(null);
      setStatusMsg("Mesaj silindi.");
    }
  }

  function formatDate(dateStr: string) {
    try {
      const d =
        typeof dateStr === "object" && "_seconds" in (dateStr as Record<string, unknown>)
          ? new Date((dateStr as unknown as { _seconds: number })._seconds * 1000)
          : new Date(dateStr);
      return d.toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "-";
    }
  }

  const filtered = messages.filter((m) => {
    if (filter === "unread") return !m.read;
    if (filter === "read") return m.read;
    return true;
  });

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <main className="py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mesaj Yönetimi</h1>
          <p className="mt-1 text-[14px] text-muted-foreground">
            İletişim formundan gelen mesajlar. {unreadCount > 0 && `${unreadCount} okunmamış.`}
          </p>
        </div>

        {/* Filter */}
        <div className="mt-6 flex gap-1 rounded-xl bg-secondary p-1 sm:w-fit">
          {(["all", "unread", "read"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-2 text-[13px] font-semibold transition-all ${
                filter === f
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f === "all" ? "Tümü" : f === "unread" ? "Okunmamış" : "Okunmuş"}
            </button>
          ))}
        </div>

        {statusMsg && (
          <div className="mt-4 rounded-xl bg-success/10 px-4 py-3 text-[13px] font-medium text-success">
            {statusMsg}
          </div>
        )}

        {/* Messages */}
        <div className="mt-6 space-y-3">
          {filtered.length === 0 && (
            <p className="py-12 text-center text-[14px] text-muted-foreground">Mesaj bulunamadı.</p>
          )}

          {filtered.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-2xl border overflow-hidden ${msg.read ? "border-border/60 bg-card" : "border-accent/30 bg-accent/5"}`}
            >
              <button
                type="button"
                onClick={() => {
                  setEditing(editing === msg.id ? null : msg.id);
                  if (!msg.read) toggleRead(msg.id, true);
                }}
                className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-secondary/50"
              >
                {/* Unread dot */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-accent/20 text-lg font-bold text-brand">
                  {!msg.read ? (
                    <div className="h-3 w-3 rounded-full bg-accent" />
                  ) : (
                    msg.name.charAt(0).toUpperCase()
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3
                      className={`text-[15px] truncate ${msg.read ? "font-medium text-foreground" : "font-bold text-foreground"}`}
                    >
                      {msg.subject}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        msg.type === "mentor"
                          ? "bg-blue-500/10 text-blue-600"
                          : msg.type === "sponsor"
                            ? "bg-emerald-500/10 text-emerald-600"
                            : msg.type === "partner"
                              ? "bg-violet-500/10 text-violet-600"
                              : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {TYPE_LABELS[msg.type] ?? msg.type}
                    </span>
                  </div>
                  <p className="text-[12px] text-muted-foreground truncate">
                    {msg.name} — {msg.email} — {formatDate(msg.createdAt)}
                  </p>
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
                  className={`text-muted-foreground transition-transform ${editing === msg.id ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {editing === msg.id && (
                <div className="border-t border-border/60 p-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <span className="block text-[12px] font-medium text-muted-foreground">
                        Gönderen
                      </span>
                      <p className="mt-0.5 text-[14px] text-foreground">{msg.name}</p>
                    </div>
                    <div>
                      <span className="block text-[12px] font-medium text-muted-foreground">
                        E-posta
                      </span>
                      <a
                        href={`mailto:${msg.email}`}
                        className="mt-0.5 block text-[14px] text-accent hover:underline"
                      >
                        {msg.email}
                      </a>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[12px] font-medium text-muted-foreground">
                      Mesaj
                    </span>
                    <p className="mt-1 text-[14px] text-foreground whitespace-pre-line">
                      {msg.message}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 border-t border-border/60 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleRead(msg.id, !msg.read)}
                      className="h-9 rounded-lg border border-input bg-background px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      {msg.read ? "Okunmadı İşaretle" : "Okundu İşaretle"}
                    </button>
                    <a
                      href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                      className="h-9 rounded-lg bg-brand px-4 py-2 text-[13px] font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg"
                    >
                      Yanıtla
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteMessage(msg.id)}
                      className="ml-auto text-[12px] font-medium text-destructive hover:underline"
                    >
                      Sil
                    </button>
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
