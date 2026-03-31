import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const ADMIN_EMAIL = "admin@1takimstartuplar.com";
const ADMIN_PASSWORD = "1takim2026";
const SESSION_TOKEN = "1takim-admin-session-2026";

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set("admin-session", SESSION_TOKEN, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Geçersiz e-posta veya şifre" }, { status: 401 });
}
