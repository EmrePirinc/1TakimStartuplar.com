import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const quickLinks = [
  { key: "startups", href: "/startuplar" },
  { key: "events", href: "/etkinlikler" },
  { key: "mentors", href: "/mentorler" },
  { key: "blog", href: "/blog" },
  { key: "about", href: "/hakkimizda" },
  { key: "contact", href: "/iletisim" },
] as const;

const legalLinks = [
  { key: "privacy", href: "/gizlilik" },
  { key: "terms", href: "/kullanim-sartlari" },
] as const;

export function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Navigation");

  return (
    <footer className="relative mt-auto border-t border-border/40 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg">
                <img
                  src="/images/logo.jpg"
                  alt="1TakimStartuplar"
                  className="hidden h-8 w-8 rounded-lg object-contain dark:block"
                  style={{ filter: "invert(1) hue-rotate(180deg)" }}
                />
                <img
                  src="/images/logo.jpg"
                  alt="1TakimStartuplar"
                  className="block h-8 w-8 rounded-lg object-contain dark:hidden"
                />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                <span className="text-brand">1Takim</span>
                <span className="text-muted-foreground font-semibold">Startuplar</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
            <div className="mt-5 flex items-center gap-5">
              <img
                src="/images/sau-logo.png"
                alt="Sakarya Üniversitesi"
                width={72}
                height={32}
                className="h-auto w-[72px] object-contain opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
              <img
                src="/images/ybs-logo.png"
                alt="SAÜ YBS Topluluğu"
                width={72}
                height={32}
                className="h-auto w-[72px] rounded-md object-contain opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-foreground/70">
              {t("quick_links")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-foreground/70">
              {t("legal")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-foreground/70">
              {t("social_media")}
            </h3>
            <div className="mt-4 flex gap-2">
              {[
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com",
                  paths: [
                    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
                    "M2 9h4v12H2z",
                    "M4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
                  ],
                },
                {
                  label: "Instagram",
                  href: "https://instagram.com",
                  paths: [
                    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z",
                    "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
                    "M17.5 6.5h.01",
                  ],
                },
                {
                  label: "X (Twitter)",
                  href: "https://x.com",
                  paths: [
                    "M4 4l11.733 16h4.267l-11.733-16z",
                    "M4 20l6.768-6.768",
                    "M13.232 10.768L20 4",
                  ],
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-muted-foreground transition-all duration-200 hover:border-border hover:bg-background hover:text-foreground hover:shadow-sm"
                  aria-label={social.label}
                >
                  <span className="sr-only">{social.label}</span>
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
                    aria-hidden="true"
                  >
                    {social.paths.map((d) => (
                      <path key={d} d={d} />
                    ))}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border/40 pt-8 text-center text-[13px] text-muted-foreground">
          &copy; {new Date().getFullYear()} 1TakimStartuplar. {t("copyright")}
        </div>
      </div>
    </footer>
  );
}
