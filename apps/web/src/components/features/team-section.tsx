"use client";

import { type TeamMemberData, founders } from "@/data/team";
import { useEffect, useState } from "react";
import { TeamCard } from "./team-card";

export function TeamSection() {
  const [members, setMembers] = useState<TeamMemberData[]>(founders);

  useEffect(() => {
    fetch("/api/team")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("fetch failed");
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setMembers(data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      {members.map((member) => (
        <TeamCard key={member.id} member={member} />
      ))}
    </div>
  );
}
