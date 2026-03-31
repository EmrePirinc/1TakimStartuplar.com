import { getAboutData } from "@/data/about-data";
import { checkAuth, unauthorizedResponse, writeJsonFile } from "@/lib/admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  if (!(await checkAuth())) return unauthorizedResponse();
  return NextResponse.json(await getAboutData());
}

export async function PUT(request: Request) {
  if (!(await checkAuth())) return unauthorizedResponse();
  await writeJsonFile("about-data.json", await request.json());
  return NextResponse.json({ success: true });
}
