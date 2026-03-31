import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

interface StartupCardProps {
  startup: {
    slug: string;
    name: string;
    tagline: string | null;
    logoUrl: string | null;
    stage: string;
    healthTier: string;
    healthScore: number;
    isHiring: boolean;
    _count?: { teamMembers: number };
    tags?: { tag: { name: string } }[];
  };
}

const stageColors: Record<string, string> = {
  IDEA: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  VALIDATION: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  MVP: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
  GROWTH: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  SCALE: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

const tierColors: Record<string, string> = {
  BRONZE: "border-orange-300 text-orange-600",
  SILVER: "border-gray-400 text-gray-500",
  GOLD: "border-yellow-400 text-yellow-500",
};

export function StartupCard({ startup }: StartupCardProps) {
  const t = useTranslations("Startup");

  const stageKey = `stage_${startup.stage.toLowerCase()}` as
    | "stage_idea"
    | "stage_validation"
    | "stage_mvp"
    | "stage_growth"
    | "stage_scale";

  return (
    <Link href={`/startuplar/${startup.slug}` as "/startuplar"} className="group block">
      <article className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1">
        {/* Hiring badge */}
        {startup.isHiring && (
          <span className="absolute right-3 top-3 rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
            {t("hiring_badge")}
          </span>
        )}

        {/* Logo + Name */}
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-lg font-bold text-muted-foreground">
            {startup.logoUrl ? (
              <img
                src={startup.logoUrl}
                alt={startup.name}
                className="h-full w-full rounded-xl object-cover"
              />
            ) : (
              startup.name.charAt(0)
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-foreground transition-colors group-hover:text-accent">
              {startup.name}
            </h3>
            {startup.tagline && (
              <p className="mt-0.5 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                {startup.tagline}
              </p>
            )}
          </div>
        </div>

        {/* Tags */}
        {startup.tags && startup.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {startup.tags.slice(0, 3).map(({ tag }) => (
              <span
                key={tag.name}
                className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Footer: Stage + Health + Team */}
        <div className="mt-4 flex items-center gap-2">
          <span
            className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${stageColors[startup.stage] ?? "bg-secondary text-muted-foreground"}`}
          >
            {t(stageKey)}
          </span>

          {startup.healthTier !== "NONE" && (
            <span
              className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${tierColors[startup.healthTier] ?? ""}`}
            >
              {startup.healthScore}
            </span>
          )}

          {startup._count && (
            <span className="ml-auto text-[11px] text-muted-foreground">
              {t("team_size", { count: startup._count.teamMembers })}
            </span>
          )}
        </div>
      </article>
    </Link>
  );
}
