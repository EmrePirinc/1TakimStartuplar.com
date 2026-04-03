import { TeamCard } from "@/components/features/team-card";
import { type TeamMemberData, founders } from "@/data/team";
import { useTranslations } from "next-intl";

async function getTeamMembers(): Promise<TeamMemberData[]> {
  try {
    const { firestore } = await import("@1takim/db/client");
    const doc = await firestore.collection("site_data").doc("team").get();
    if (doc.exists) {
      const members = doc.data()?.members;
      if (Array.isArray(members) && members.length > 0) return members;
    }
  } catch {
    // Firestore unavailable
  }
  return founders;
}

export default async function TeamPage() {
  const t = useTranslations("Team");
  const team = await getTeamMembers();

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-[15px] text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        {/* Founders — 5 columns */}
        <div className="mt-14">
          <h2 className="text-center text-xl font-semibold text-foreground">{t("founders")}</h2>
          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
