import { cookies } from "next/headers";
import { NextResponse } from "next/server";

/* ===== TEMPORARY ADMIN LOGIN - REMOVE WHEN GOOGLE AUTH IS FIXED ===== */
const TEMP_ADMIN_EMAIL = "info@1takimstartuplar.com";
const TEMP_ADMIN_PASSWORD = "1takim2026!";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (email === TEMP_ADMIN_EMAIL && password === TEMP_ADMIN_PASSWORD) {
      const cookieStore = await cookies();
      cookieStore.set("temp-admin-token", "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      });

      return NextResponse.json({
        success: true,
        user: { email: TEMP_ADMIN_EMAIL, role: "ADMIN", name: "Admin" },
      });
    }

    return NextResponse.json({ error: "Geçersiz e-posta veya şifre" }, { status: 401 });
  } catch {
    return NextResponse.json({ error: "Giriş başarısız" }, { status: 500 });
  }
}
/* ===== END TEMPORARY ADMIN LOGIN ===== */
