import type { Prisma } from "@prisma/client";
import { prisma } from "../client";

export async function getEvents(params?: {
  upcoming?: boolean;
  type?: string;
  page?: number;
  pageSize?: number;
}) {
  const { upcoming = false, type, page = 1, pageSize = 12 } = params ?? {};

  const where: Prisma.EventWhereInput = {
    ...(upcoming && { startDate: { gte: new Date() } }),
    ...(type && { type: type as Prisma.EnumEventTypeFilter["equals"] }),
  };

  const [events, total] = await Promise.all([
    prisma.event.findMany({
      where,
      orderBy: { startDate: upcoming ? "asc" : "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.event.count({ where }),
  ]);

  return { events, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

export async function getEventBySlug(slug: string) {
  return prisma.event.findUnique({ where: { slug } });
}
