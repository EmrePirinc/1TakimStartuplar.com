import { TeamCard } from "@/components/features/team-card";
import { founders } from "@/data/team";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const values = [
  { key: "community", icon: "users" },
  { key: "innovation", icon: "lightbulb" },
  { key: "transparency", icon: "eye" },
  { key: "support", icon: "heart" },
] as const;

const timeline = [
  { date: "2025 Güz", text: "Fikir aşaması ve ekip kurulumu" },
  { date: "2026 Bahar", text: "Platform geliştirme başlangıcı" },
  { date: "2026 Nisan", text: "Beta lansman ve ilk startuplar" },
  { date: "2026 Mayıs", text: "Demo Day ve resmi lansman" },
];

export default function AboutPage() {
  const t = useTranslations("About");

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
        </div>

        {/* Vision & Mission */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">{t("vision_title")}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {t("vision_text")}
            </p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">{t("mission_title")}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {t("mission_text")}
            </p>
          </div>
        </div>

        {/* Story */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">{t("story_title")}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            {t("story_text")}
          </p>
        </div>

        {/* Partnership */}
        <div className="mt-12 rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex items-center gap-4">
              <img src="/images/sau-logo.png" alt="SAÜ" className="h-12 w-auto object-contain" />
              <img
                src="/images/ybs-logo.png"
                alt="YBS"
                className="h-12 w-auto rounded-lg object-contain"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground">{t("partnership_title")}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                {t("partnership_text")}
              </p>
            </div>
          </div>
        </div>

        {/* Portfolio Link */}
        <div className="mt-12 rounded-2xl border border-cta/20 bg-cta/5 p-6 sm:p-8 text-center">
          <h3 className="text-lg font-semibold text-foreground">{t("portfolio_title")}</h3>
          <p className="mt-2 text-[14px] text-muted-foreground">{t("portfolio_text")}</p>
          <Link
            href="/EmrePirinc-Portfolio"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-cta px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-cta/90 hover:shadow-lg"
          >
            {t("portfolio_link")}
          </Link>
        </div>

        {/* Close inner container for full-width team section */}
      </div>

      {/* Founding Team — full width, 5 columns, using TeamCard */}
      <div className="mt-16 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold tracking-tight text-foreground">
          Kurucu Ekip
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {founders.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>

      {/* Re-open inner container for remaining sections */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Values */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">{t("values_title")}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.key}
                className="rounded-2xl border border-border/60 bg-card p-6 transition-all duration-200 hover:border-accent/30 hover:shadow-md"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {t(`value_${v.key}` as "value_community")}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                  {t(`value_${v.key}_text` as "value_community_text")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Yol Haritası</h2>
          <div className="mt-8 space-y-0">
            {timeline.map((item, i) => (
              <div key={item.date} className="relative flex gap-4 pb-8 last:pb-0">
                {i < timeline.length - 1 && (
                  <div className="absolute left-[11px] top-6 h-full w-px bg-border" />
                )}
                <div className="relative z-10 mt-1.5 h-[22px] w-[22px] shrink-0 rounded-full border-2 border-accent bg-background" />
                <div>
                  <p className="text-[13px] font-semibold text-accent">{item.date}</p>
                  <p className="mt-0.5 text-[14px] text-muted-foreground">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
