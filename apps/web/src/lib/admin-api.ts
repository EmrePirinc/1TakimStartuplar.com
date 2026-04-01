import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function checkAuth(): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.role) return false;
  const role = session.user.role;
  return role === "ADMIN" || role === "SUPER_ADMIN" || role === "MENTOR";
}

export async function checkAdminOnly(): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.role) return false;
  const role = session.user.role;
  return role === "ADMIN" || role === "SUPER_ADMIN";
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
}

export async function readJsonFile<T>(fileName: string, fallback: T): Promise<T> {
  try {
    const filePath = join(process.cwd(), "src/data", fileName);
    const data = await readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return fallback;
  }
}

export async function writeJsonFile(fileName: string, data: unknown): Promise<void> {
  const filePath = join(process.cwd(), "src/data", fileName);
  await writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}
