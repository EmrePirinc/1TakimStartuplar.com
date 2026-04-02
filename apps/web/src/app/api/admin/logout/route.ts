import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.redirect(
    new URL("/api/auth/signout", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  );
  response.cookies.delete("admin-session");
  /* ===== TEMPORARY - REMOVE WHEN GOOGLE AUTH IS FIXED ===== */
  response.cookies.delete("temp-admin-token");
  /* ===== END TEMPORARY ===== */
  return response;
}
