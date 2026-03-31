import type { HealthScoreResult } from "@1takim/shared";

interface HealthScoreDetailProps {
  result: HealthScoreResult;
}

const categoryLabels = [
  { key: "profile" as const, label: "Profil Tamlığı", max: 20 },
  { key: "team" as const, label: "Ekip Gücü", max: 15 },
  { key: "progress" as const, label: "Proje İlerlemesi", max: 25 },
  { key: "sdg" as const, label: "SDG Uyumu", max: 15 },
  { key: "funding" as const, label: "Fonlama Hazırlık", max: 15 },
  { key: "engagement" as const, label: "Platform Katılımı", max: 10 },
];

const tierColors = {
  NONE: "text-muted-foreground",
  BRONZE: "text-orange-500",
  SILVER: "text-slate-500",
  GOLD: "text-yellow-500",
};

export function HealthScoreDetail({ result }: HealthScoreDetailProps) {
  return (
    <div className="space-y-4">
      {/* Total score */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">Toplam Skor</span>
        <span className={`text-3xl font-bold ${tierColors[result.tier]}`}>{result.total}/100</span>
      </div>

      {/* Category bars */}
      <div className="space-y-3">
        {categoryLabels.map(({ key, label, max }) => {
          const value = result.categories[key];
          const pct = Math.round((value / max) * 100);
          return (
            <div key={key}>
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-foreground">{label}</span>
                <span className="text-muted-foreground">
                  {value}/{max}
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-brand transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
