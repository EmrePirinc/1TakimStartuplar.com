"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { ThemeToggle } from "../theme-toggle";
import { LocaleSwitcher } from "./locale-switcher";

const navItems = [
  { key: "home", href: "/" },
  { key: "startups", href: "/startuplar" },
  { key: "events", href: "/etkinlikler" },
  { key: "mentors", href: "/mentorler" },
  { key: "blog", href: "/blog" },
  { key: "about", href: "/hakkimizda" },
  { key: "contact", href: "/iletisim" },
] as const;

interface UserInfo {
  authenticated: boolean;
  user?: {
    name: string | null;
    image: string | null;
    role: string;
  };
}

export function Header() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo>({ authenticated: false });

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-check auth on navigation
  useEffect(() => {
    fetch("/api/admin/me", { credentials: "same-origin" })
      .then((r) => r.json())
      .then((d: UserInfo) => setUserInfo(d))
      .catch(() => setUserInfo({ authenticated: false }));
  }, [pathname]);

  const hasPanel =
    userInfo.user?.role === "ADMIN" ||
    userInfo.user?.role === "SUPER_ADMIN" ||
    userInfo.user?.role === "MENTOR";

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl shadow-md shadow-brand/20 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-brand/30 group-hover:scale-105">
            <img
              src="/images/logo.jpg"
              alt="1TakimStartuplar"
              className="hidden h-9 w-9 rounded-xl object-contain dark:block"
              style={{ filter: "invert(1) hue-rotate(180deg)" }}
            />
            <img
              src="/images/logo.jpg"
              alt="1TakimStartuplar"
              className="block h-9 w-9 rounded-xl object-contain dark:hidden"
            />
          </span>
          <span className="flex items-baseline text-lg font-extrabold tracking-tight">
            <span className="text-brand">1Takim</span>
            <span className="text-muted-foreground font-semibold">Startuplar</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`nav-link relative rounded-lg px-2.5 py-2 text-[12px] font-medium transition-all duration-300 lg:px-3.5 lg:text-[13px] ${
                  isActive ? "text-accent font-semibold" : "text-muted-foreground"
                }`}
              >
                <span className="relative z-10">{t(item.key)}</span>
                <span className="absolute inset-0 -z-0 scale-90 rounded-lg bg-accent/0 transition-all duration-300 group-hover:scale-100" />
                {isActive && (
                  <span className="absolute bottom-0.5 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1">
          {userInfo.authenticated ? (
            <>
              {hasPanel && (
                <Link
                  href="/admin"
                  className="hidden items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-[13px] font-semibold text-white shadow-md shadow-accent/10 transition-all hover:shadow-lg hover:-translate-y-px sm:inline-flex"
                >
                  {userInfo.user?.role === "MENTOR" ? "Mentör Paneli" : "Admin Panel"}
                </Link>
              )}
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  href="/profil"
                  className="flex items-center gap-2 rounded-xl px-2 py-1.5 transition-colors hover:bg-secondary"
                >
                  {userInfo.user?.image ? (
                    <img
                      src={userInfo.user.image}
                      alt=""
                      className="h-8 w-8 rounded-full border border-border"
                    />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-[12px] font-bold text-brand">
                      {(userInfo.user?.name ?? "?").charAt(0).toUpperCase()}
                    </span>
                  )}
                  {userInfo.user?.name && (
                    <span className="text-[12px] font-medium text-foreground">
                      {userInfo.user.name}
                    </span>
                  )}
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    const { signOut } = await import("next-auth/react");
                    await signOut({ callbackUrl: "/" });
                  }}
                  className="items-center rounded-xl px-3 py-2 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground inline-flex"
                >
                  Çıkış
                </button>
              </div>
            </>
          ) : (
            <Link
              href="/giris"
              className="hidden items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-[13px] font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg hover:-translate-y-px sm:inline-flex"
            >
              {t("login")}
            </Link>
          )}
          <LocaleSwitcher />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-200"
            >
              {mobileMenuOpen ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <nav
          className="animate-[slideUp_0.2s_ease-out] border-t border-border/40 bg-background px-4 pb-5 pt-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-0.5">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-accent/10 text-accent font-semibold"
                      : "text-muted-foreground active:bg-secondary"
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
            {userInfo.authenticated && hasPanel && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-accent"
              >
                {userInfo.user?.role === "MENTOR" ? "Mentör Paneli" : "Admin Panel"}
              </Link>
            )}
            {userInfo.authenticated ? (
              <>
                <Link
                  href="/profil"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-foreground active:bg-secondary"
                >
                  Profilim
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    const { signOut } = await import("next-auth/react");
                    await signOut({ callbackUrl: "/" });
                  }}
                  className="rounded-xl px-4 py-3 text-left text-sm font-medium text-muted-foreground"
                >
                  Çıkış Yap
                </button>
              </>
            ) : (
              <Link
                href="/giris"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-brand"
              >
                {t("login")}
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
