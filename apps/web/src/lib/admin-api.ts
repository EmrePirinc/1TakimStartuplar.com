import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function checkAuth(): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.role) return false;
  const role = session.user.role;
  return role === "ADMIN" || role === "SUPER_ADMIN" || role === "MENTOR";
}

export async function checkAdminOnly(): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.role) return false;
  const role = session.user.role;
  return role === "ADMIN" || role === "SUPER_ADMIN";
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
}
