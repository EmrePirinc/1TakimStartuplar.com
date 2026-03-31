"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"main" | "admin">("main");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [magicEmail, setMagicEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [magicSent, setMagicSent] = useState(false);

  async function handleAdminLogin(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error ?? "Giriş başarısız");
      }
    } catch {
      setError("Bir hata oluştu");
    } finally {
      setLoading(false);
    }
  }

  function handleMagicLink(e: FormEvent) {
    e.preventDefault();
    // TODO: Auth.js magic link entegrasyonu
    setMagicSent(true);
  }

  return (
    <main className="flex min-h-[60vh] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-base font-black text-brand-foreground shadow-lg shadow-brand/20">
            1T
          </div>
          <h1 className="mt-6 text-2xl font-bold tracking-tight text-foreground">
            {mode === "admin" ? "Admin Girişi" : "Giriş Yap"}
          </h1>
          <p className="mt-2 text-[14px] text-muted-foreground">
            {mode === "admin"
              ? "Admin paneline erişmek için giriş yapın"
              : "Hesabınıza giriş yapın veya yeni hesap oluşturun"}
          </p>
        </div>

        {mode === "main" ? (
          <div className="mt-8 space-y-3">
            {/* Google OAuth */}
            <button
              type="button"
              disabled
              className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-input bg-background text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google ile Giriş Yap
              <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                Yakında
              </span>
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-[12px] text-muted-foreground">veya</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Magic Link */}
            {magicSent ? (
              <div className="rounded-xl border border-success/30 bg-success/5 p-4 text-center">
                <p className="text-[13px] font-medium text-success">Giriş linki gönderildi!</p>
                <p className="mt-1 text-[12px] text-muted-foreground">E-postanızı kontrol edin.</p>
              </div>
            ) : (
              <form onSubmit={handleMagicLink} className="space-y-3">
                <div>
                  <label
                    htmlFor="magic-email"
                    className="block text-[13px] font-medium text-foreground"
                  >
                    E-posta ile Giriş
                  </label>
                  <input
                    id="magic-email"
                    type="email"
                    required
                    value={magicEmail}
                    onChange={(e) => setMagicEmail(e.target.value)}
                    placeholder="ornek@sakarya.edu.tr"
                    className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <button
                  type="submit"
                  disabled
                  className="h-11 w-full rounded-xl bg-brand text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg hover:-translate-y-px disabled:opacity-50"
                >
                  Giriş Linki Gönder
                  <span className="ml-2 rounded bg-brand-foreground/20 px-1.5 py-0.5 text-[10px]">
                    Yakında
                  </span>
                </button>
              </form>
            )}

            {/* Admin link */}
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setMode("admin")}
                className="text-[12px] text-muted-foreground transition-colors hover:text-foreground"
              >
                Admin girişi →
              </button>
            </div>
          </div>
        ) : (
          /* Admin Login Form */
          <div className="mt-8">
            <form onSubmit={handleAdminLogin} className="space-y-4">
              {error && (
                <div className="rounded-xl bg-destructive/10 px-4 py-3 text-[13px] font-medium text-destructive">
                  {error}
                </div>
              )}
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-[13px] font-medium text-foreground"
                >
                  E-posta
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@1takimstartuplar.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-[13px] font-medium text-foreground"
                >
                  Şifre
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="h-11 w-full rounded-xl bg-brand text-sm font-semibold text-brand-foreground shadow-md shadow-brand/10 transition-all hover:shadow-lg hover:-translate-y-px disabled:opacity-70"
              >
                {loading ? "Giriş yapılıyor..." : "Admin Girişi"}
              </button>
            </form>
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setMode("main")}
                className="text-[12px] text-muted-foreground transition-colors hover:text-foreground"
              >
                ← Normal giriş
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
