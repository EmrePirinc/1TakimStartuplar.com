interface HealthScoreBadgeProps {
  score: number;
  tier: "NONE" | "BRONZE" | "SILVER" | "GOLD";
  size?: "sm" | "md" | "lg";
}

const tierConfig = {
  NONE: { bg: "bg-muted", text: "text-muted-foreground", ring: "", label: "" },
  BRONZE: {
    bg: "bg-orange-50 dark:bg-orange-950/30",
    text: "text-orange-600 dark:text-orange-400",
    ring: "ring-orange-200 dark:ring-orange-800",
    label: "Bronz",
  },
  SILVER: {
    bg: "bg-slate-50 dark:bg-slate-900/30",
    text: "text-slate-500 dark:text-slate-400",
    ring: "ring-slate-200 dark:ring-slate-700",
    label: "Gümüş",
  },
  GOLD: {
    bg: "bg-yellow-50 dark:bg-yellow-950/30",
    text: "text-yellow-600 dark:text-yellow-400",
    ring: "ring-yellow-200 dark:ring-yellow-800",
    label: "Altın",
  },
} as const;

const sizeConfig = {
  sm: { wrapper: "h-8 w-8", score: "text-[11px]", label: "hidden" },
  md: { wrapper: "h-12 w-12", score: "text-[15px]", label: "text-[9px]" },
  lg: { wrapper: "h-16 w-16", score: "text-xl", label: "text-[10px]" },
} as const;

export function HealthScoreBadge({ score, tier, size = "md" }: HealthScoreBadgeProps) {
  if (tier === "NONE") return null;

  const t = tierConfig[tier];
  const s = sizeConfig[size];

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl ${t.bg} ${s.wrapper} ring-2 ${t.ring}`}
    >
      <span className={`font-bold leading-none ${t.text} ${s.score}`}>{score}</span>
      {size !== "sm" && t.label && (
        <span className={`font-semibold uppercase tracking-wider ${t.text} ${s.label}`}>
          {t.label}
        </span>
      )}
    </div>
  );
}
