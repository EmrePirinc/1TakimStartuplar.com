import { getSession, hasAdminAccess } from "@/lib/admin";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

const adminLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/startuplar", label: "Startuplar" },
  { href: "/admin/etkinlikler", label: "Etkinlikler" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/mentorler", label: "Mentörler" },
  { href: "/admin/ekip", label: "Ekip" },
  { href: "/admin/sponsorlar", label: "Sponsorlar" },
  { href: "/admin/hakkimizda", label: "Hakkımızda" },
  { href: "/admin/kullanicilar", label: "Kullanıcılar" },
  { href: "/admin/ayarlar", label: "Ayarlar" },
  { href: "/admin/sosyal-medya", label: "Sosyal" },
];

const mentorLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/startuplar", label: "Startuplar" },
  { href: "/admin/mentorler", label: "Mentörler" },
  { href: "/admin/etkinlikler", label: "Etkinlikler" },
];

function getRoleBadge(role: string) {
  switch (role) {
    case "SUPER_ADMIN":
      return { label: "SÜPER ADMİN", className: "bg-destructive/10 text-destructive" };
    case "ADMIN":
      return { label: "ADMİN", className: "bg-destructive/10 text-destructive" };
    case "MENTOR":
      return { label: "MENTÖR", className: "bg-blue-500/10 text-blue-600 dark:text-blue-400" };
    default:
      return { label: role, className: "bg-muted text-muted-foreground" };
  }
}

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getSession();

  if (!session?.user) {
    redirect("/giris");
  }

  const canAccess = await hasAdminAccess();

  if (!canAccess) {
    redirect("/");
  }

  const role = session.user.role;
  const isAdminRole = role === "ADMIN" || role === "SUPER_ADMIN";
  const navLinks = isAdminRole ? adminLinks : mentorLinks;
  const badge = getRoleBadge(role);

  return (
    <div className="min-h-[60vh]">
      <div className="border-b border-border/60 bg-card">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span
              className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold ${badge.className}`}
            >
              {badge.label}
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
          <div className="flex items-center gap-2">
            {session.user.image && (
              <img src={session.user.image} alt="" className="h-7 w-7 rounded-full" />
            )}
            <span className="hidden text-[12px] font-medium text-muted-foreground sm:inline">
              {session.user.name}
            </span>
            <form action="/api/auth/signout" method="POST">
              <button
                type="submit"
                className="shrink-0 rounded-lg px-3 py-1.5 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Çıkış
              </button>
            </form>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
