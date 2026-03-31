import { getSiteSettings } from "@/data/site-settings";
import { checkAuth, unauthorizedResponse, writeJsonFile } from "@/lib/admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  if (!(await checkAuth())) return unauthorizedResponse();
  return NextResponse.json(await getSiteSettings());
}

export async function PUT(request: Request) {
  if (!(await checkAuth())) return unauthorizedResponse();
  await writeJsonFile("site-settings.json", await request.json());
  return NextResponse.json({ success: true });
}
