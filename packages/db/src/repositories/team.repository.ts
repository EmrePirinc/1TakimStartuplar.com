import { prisma } from "../client";

export async function getTeamMembers(startupId: string) {
  return prisma.teamMember.findMany({
    where: { startupId },
    include: { user: true },
    orderBy: { joinedAt: "asc" },
  });
}

export async function getFounders() {
  return prisma.user.findMany({
    where: {
      startups: { some: {} },
    },
    include: {
      startups: { include: { startup: true } },
    },
  });
}
