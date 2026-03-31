import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const SESSION_TOKEN = "1takim-admin-session-2026";

export async function GET() {
  const cookieStore = await cookies();
  const authenticated = cookieStore.get("admin-session")?.value === SESSION_TOKEN;
  return NextResponse.json({ authenticated });
}
