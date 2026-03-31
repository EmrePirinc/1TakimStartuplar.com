import { isAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

const navLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/startuplar", label: "Startuplar" },
  { href: "/admin/etkinlikler", label: "Etkinlikler" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/mentorler", label: "Mentörler" },
  { href: "/admin/ekip", label: "Ekip" },
  { href: "/admin/sponsorlar", label: "Sponsorlar" },
  { href: "/admin/hakkimizda", label: "Hakkımızda" },
  { href: "/admin/ayarlar", label: "Ayarlar" },
  { href: "/admin/sosyal-medya", label: "Sosyal" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const authenticated = await isAdmin();

  if (!authenticated) {
    redirect("/giris");
  }

  return (
    <div className="min-h-[60vh]">
      <div className="border-b border-border/60 bg-card">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="shrink-0 rounded-lg bg-destructive/10 px-2.5 py-1 text-[11px] font-bold text-destructive">
              ADMIN
            </span>
            <nav className="flex items-center gap-0.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="shrink-0 rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <form action="/api/admin/logout" method="POST">
            <button
              type="submit"
              className="shrink-0 rounded-lg px-3 py-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              Çıkış
            </button>
          </form>
        </div>
      </div>
      {children}
    </div>
  );
}
