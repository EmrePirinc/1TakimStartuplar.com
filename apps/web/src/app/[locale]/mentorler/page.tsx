"use client";

import { TeamCard } from "@/components/features/team-card";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

interface MentorItem {
  id: string;
  name: string;
  slug: string;
  expertise: string[];
  bio: string | null;
  photoUrl: string | null;
  isAvailable: boolean;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  websiteUrl: string | null;
  email: string | null;
}

export default function MentorsPage() {
  const t = useTranslations("Common");
  const [mentors, setMentors] = useState<MentorItem[]>([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/mentors")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setMentors(data);
      })
      .finally(() => setLoading(false));
  }, []);

  // Tum benzersiz uzmanliklari topla
  const allExpertise = [...new Set(mentors.flatMap((m) => m.expertise))].sort();

  const filtered = filter ? mentors.filter((m) => m.expertise.includes(filter)) : mentors;

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Mentörler
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">
            Deneyimli girişimciler ve akademisyenlerden oluşan mentör kadromuz
          </p>
        </div>

        {/* Expertise filter */}
        {allExpertise.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter("")}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                !filter
                  ? "bg-brand text-brand-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {t("view_all")}
            </button>
            {allExpertise.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => setFilter(filter === skill ? "" : skill)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                  filter === skill
                    ? "bg-brand text-brand-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <p className="mt-16 text-center text-muted-foreground">{t("loading")}</p>
        ) : filtered.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">{t("no_results")}</p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((mentor) => (
              <TeamCard
                key={mentor.id}
                member={{
                  name: mentor.name,
                  role: "Mentör",
                  image: mentor.photoUrl,
                  department: null,
                  bio: mentor.bio,
                  email: mentor.email,
                  expertise: mentor.expertise,
                  linkedinUrl: mentor.linkedinUrl,
                  githubUrl: null,
                  websiteUrl: mentor.websiteUrl,
                  cvUrl: null,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
