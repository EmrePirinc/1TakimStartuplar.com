import { readFile } from "node:fs/promises";
import { join } from "node:path";

export interface BlogPostData {
  id: string;
  title: string;
  slug: string;
  contentTr: string | null;
  contentEn: string | null;
  excerpt: string | null;
  coverImageUrl: string | null;
  author: string;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function getBlogPostsData(): Promise<BlogPostData[]> {
  try {
    const raw = await readFile(join(process.cwd(), "src/data/blog-data.json"), "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
