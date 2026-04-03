import { auth } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

/* ===== TEMPORARY ADMIN TOKEN CHECK - REMOVE WHEN GOOGLE AUTH IS FIXED ===== */
async function hasTempAdminToken(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get("temp-admin-token")?.value === "authenticated";
}
/* ===== END TEMPORARY ADMIN TOKEN CHECK ===== */

export async function checkAuth(): Promise<boolean> {
  if (await hasTempAdminToken()) return true;
  const session = await auth();
  if (!session?.user?.role) return false;
  const role = session.user.role;
  return role === "ADMIN" || role === "SUPER_ADMIN" || role === "MENTOR";
}

export async function checkAdminOnly(): Promise<boolean> {
  if (await hasTempAdminToken()) return true;
  const session = await auth();
  if (!session?.user?.role) return false;
  const role = session.user.role;
  return role === "ADMIN" || role === "SUPER_ADMIN";
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
}
