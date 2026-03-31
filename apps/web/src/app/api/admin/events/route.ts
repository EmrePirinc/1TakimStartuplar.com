import type { EventData } from "@/data/events-data";
import { checkAuth, readJsonFile, unauthorizedResponse, writeJsonFile } from "@/lib/admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  if (!(await checkAuth())) return unauthorizedResponse();
  return NextResponse.json(await readJsonFile<EventData[]>("events-data.json", []));
}

export async function PUT(request: Request) {
  if (!(await checkAuth())) return unauthorizedResponse();
  await writeJsonFile("events-data.json", await request.json());
  return NextResponse.json({ success: true });
}
