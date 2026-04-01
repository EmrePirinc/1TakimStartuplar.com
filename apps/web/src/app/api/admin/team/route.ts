import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { checkAuth, unauthorizedResponse } from "@/lib/admin-api";
import { NextResponse } from "next/server";

const TEAM_FILE = join(process.cwd(), "src/data/team.json");

async function readTeam() {
  try {
    const data = await readFile(TEAM_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    const { founders } = await import("@/data/team");
    return founders;
  }
}

async function writeTeam(data: unknown) {
  await writeFile(TEAM_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  if (!(await checkAuth())) {
    return unauthorizedResponse();
  }
  const team = await readTeam();
  return NextResponse.json(team);
}

export async function PUT(request: Request) {
  if (!(await checkAuth())) {
    return unauthorizedResponse();
  }

  const body = await request.json();
  await writeTeam(body);
  return NextResponse.json({ success: true });
}
