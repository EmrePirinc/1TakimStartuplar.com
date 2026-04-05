"use client";

import { Link } from "@/i18n/navigation";
import { useEffect, useState } from "react";

interface Stats {
  startups: number;
  members: number;
  events: number;
  blogPosts: number;
  mentors: number;
}

const adminPages = [
  {
    href: "/admin/ekip" as const,
    title: "Ekip Yönetimi",
    description: "Kurucu ekip üyelerini düzenle, fotoğraf ekle, roller ata.",
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    active: true,
  },
  {
    href: "/admin/startuplar" as const,
    title: "Startup Yönetimi",
    description: "Startupları onayla, düzenle, kategorize et.",
    icon: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z",
    active: true,
  },
  {
    href: "/admin/blog" as const,
    title: "Blog Yönetimi",
    description: "Blog yazıları oluştur, düzenle, yayınla.",
    icon: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2M18 14h-8M15 18h-5",
    active: true,
  },
  {
    href: "/admin/etkinlikler" as const,
    title: "Etkinlik Yönetimi",
    description: "Etkinlik oluştur, RSVP listesi, geri bildirim.",
    icon: "M8 2v4M16 2v4M3 10h18M21 8v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z",
    active: true,
  },
  {
    href: "/admin/kullanicilar" as const,
    title: "Kullanıcı Yönetimi",
    description: "Rol atama, izinler, engelleme.",
    icon: "M18 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
    active: true,
  },
  {
    href: "/admin/mesajlar" as const,
    title: "Mesaj Yönetimi",
    description: "İletişim mesajları: okundu/yanıtla.",
    icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
    active: false,
  },
  {
    href: "/admin/sosyal-medya" as const,
    title: "Sosyal Medya",
    description: "3 platforma eşzamanlı paylaşım, şablon ve zamanlama.",
    icon: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13",
    active: true,
  },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((data) => setStats(data));
  }, []);

  const statCards = [
    { label: "Startup", value: stats?.startups ?? 0 },
    { label: "Üye", value: stats?.members ?? 0 },
    { label: "Etkinlik", value: stats?.events ?? 0 },
    { label: "Blog Yazısı", value: stats?.blogPosts ?? 0 },
  ];

  return (
    <main className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="mt-2 text-[14px] text-muted-foreground">
          Platform yönetim paneline hoş geldiniz.
        </p>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-border/60 bg-card p-5">
              <p className="text-[12px] font-medium text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-3xl font-bold text-foreground">
                {stats === null ? "..." : stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Admin pages */}
        <h2 className="mt-12 text-lg font-semibold text-foreground">Yönetim</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {adminPages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className={`group rounded-2xl border bg-card p-6 transition-all duration-200 hover:shadow-lg ${
                page.active
                  ? "border-accent/30 hover:border-accent/50"
                  : "border-border/60 hover:border-border"
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${page.active ? "bg-accent/10 text-accent" : "bg-secondary text-muted-foreground"}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={page.icon} />
                </svg>
              </div>
              <h3
                className={`mt-3 text-[15px] font-semibold ${page.active ? "text-foreground group-hover:text-accent" : "text-foreground"}`}
              >
                {page.title}
              </h3>
              <p className="mt-1 text-[13px] text-muted-foreground">{page.description}</p>
              {!page.active && (
                <span className="mt-2 inline-block rounded bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                  Çok Yakında
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
