import type { StartupData } from "@/data/startups";
import { checkAuth, readJsonFile, unauthorizedResponse, writeJsonFile } from "@/lib/admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  if (!(await checkAuth())) return unauthorizedResponse();
  const data = await readJsonFile<StartupData[]>("startups.json", []);
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  if (!(await checkAuth())) return unauthorizedResponse();
  const body = await request.json();
  await writeJsonFile("startups.json", body);
  return NextResponse.json({ success: true });
}
