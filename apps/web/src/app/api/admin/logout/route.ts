import { NextResponse } from "next/server";

export async function POST() {
  // Clear old admin-session cookie if exists, then redirect to NextAuth signout
  const response = NextResponse.redirect(
    new URL("/api/auth/signout", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  );
  response.cookies.delete("admin-session");
  return response;
}
