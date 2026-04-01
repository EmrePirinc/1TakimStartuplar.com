import { NextResponse } from "next/server";

export async function POST() {
  // Admin login is now handled via Google OAuth + role-based access
  return NextResponse.json({ error: "Lütfen Google ile giriş yapın" }, { status: 410 });
}
