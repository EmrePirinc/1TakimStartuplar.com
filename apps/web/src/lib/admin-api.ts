import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const SESSION_TOKEN = "1takim-admin-session-2026";

export async function checkAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get("admin-session")?.value === SESSION_TOKEN;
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
