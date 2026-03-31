import type { Prisma } from "@prisma/client";
import { prisma } from "../client";

export async function getBlogPosts(params?: {
  published?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
}) {
  const { published = true, search, page = 1, pageSize = 12 } = params ?? {};

  const where: Prisma.BlogPostWhereInput = {
    ...(published && { published: true }),
    ...(search && {
      OR: [
        { title: { contains: search, mode: "insensitive" as const } },
        { excerpt: { contains: search, mode: "insensitive" as const } },
      ],
    }),
  };

  const [posts, total] = await Promise.all([
    prisma.blogPost.findMany({
      where,
      include: { author: true },
      orderBy: { publishedAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.blogPost.count({ where }),
  ]);

  return { posts, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

export async function getBlogPostBySlug(slug: string) {
  return prisma.blogPost.findUnique({
    where: { slug },
    include: { author: true },
  });
}

export async function createBlogPost(data: Prisma.BlogPostCreateInput) {
  return prisma.blogPost.create({ data });
}

export async function updateBlogPost(id: string, data: Prisma.BlogPostUpdateInput) {
  return prisma.blogPost.update({ where: { id }, data });
}
