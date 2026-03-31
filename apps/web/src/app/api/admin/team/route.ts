import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const SESSION_TOKEN = "1takim-admin-session-2026";
const TEAM_FILE = join(process.cwd(), "src/data/team.json");

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get("admin-session")?.value === SESSION_TOKEN;
}

async function readTeam() {
  try {
    const data = await readFile(TEAM_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    // If file doesn't exist, read from default
    const { founders } = await import("@/data/team");
    return founders;
  }
}

async function writeTeam(data: unknown) {
  await writeFile(TEAM_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  const team = await readTeam();
  return NextResponse.json(team);
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }

  const body = await request.json();
  await writeTeam(body);
  return NextResponse.json({ success: true });
}
