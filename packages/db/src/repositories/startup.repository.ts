import type { Prisma } from "@prisma/client";
import { prisma } from "../client";

export async function getStartups(params?: {
  status?: string;
  stage?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}) {
  const { status, stage, search, page = 1, pageSize = 12 } = params ?? {};

  const where: Prisma.StartupWhereInput = {
    ...(status && { status: status as Prisma.EnumStartupStatusFilter["equals"] }),
    ...(stage && { stage: stage as Prisma.EnumStartupStageFilter["equals"] }),
    ...(search && {
      OR: [
        { name: { contains: search, mode: "insensitive" as const } },
        { tagline: { contains: search, mode: "insensitive" as const } },
      ],
    }),
  };

  const [startups, total] = await Promise.all([
    prisma.startup.findMany({
      where,
      include: {
        tags: { include: { tag: true } },
        founder: true,
        _count: { select: { teamMembers: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.startup.count({ where }),
  ]);

  return { startups, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

export async function getStartupBySlug(slug: string) {
  return prisma.startup.findUnique({
    where: { slug },
    include: {
      founder: true,
      teamMembers: { include: { user: true } },
      tags: { include: { tag: true } },
      milestones: { orderBy: { order: "asc" } },
    },
  });
}

export async function createStartup(data: Prisma.StartupCreateInput) {
  return prisma.startup.create({ data });
}

export async function updateStartup(id: string, data: Prisma.StartupUpdateInput) {
  return prisma.startup.update({ where: { id }, data });
}

export async function deleteStartup(id: string) {
  return prisma.startup.delete({ where: { id } });
}
