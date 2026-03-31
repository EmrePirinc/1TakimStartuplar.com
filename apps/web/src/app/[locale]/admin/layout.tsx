import { isAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const authenticated = await isAdmin();

  if (!authenticated) {
    redirect("/giris");
  }

  return (
    <div className="min-h-[60vh]">
      {/* Admin topbar */}
      <div className="border-b border-border/60 bg-card">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-destructive/10 px-2.5 py-1 text-[11px] font-bold text-destructive">
              ADMIN
            </span>
            <nav className="flex items-center gap-1">
              <a
                href="/admin"
                className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Dashboard
              </a>
              <a
                href="/admin/ekip"
                className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Ekip
              </a>
              <a
                href="/admin/sosyal-medya"
                className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Sosyal Medya
              </a>
            </nav>
          </div>
          <form action="/api/admin/logout" method="POST">
            <button
              type="submit"
              className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              Çıkış Yap
            </button>
          </form>
        </div>
      </div>
      {children}
    </div>
  );
}
