import type { Prisma } from "@prisma/client";
import { prisma } from "../client";

export async function getUserById(id: string) {
  return prisma.user.findUnique({ where: { id } });
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export async function updateUser(id: string, data: Prisma.UserUpdateInput) {
  return prisma.user.update({ where: { id }, data });
}

export async function getUsers(params?: { role?: string; page?: number; pageSize?: number }) {
  const { role, page = 1, pageSize = 20 } = params ?? {};

  const where: Prisma.UserWhereInput = {
    ...(role && { role: role as Prisma.EnumUserRoleFilter["equals"] }),
  };

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.user.count({ where }),
  ]);

  return { users, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}
