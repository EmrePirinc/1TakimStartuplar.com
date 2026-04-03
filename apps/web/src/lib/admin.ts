import { auth } from "@/lib/auth";
import { cookies } from "next/headers";

/* ===== TEMPORARY ADMIN TOKEN CHECK - REMOVE WHEN GOOGLE AUTH IS FIXED ===== */
async function hasTempAdminToken(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get("temp-admin-token")?.value === "authenticated";
}

function tempAdminSession() {
  return {
    user: {
      id: "temp-admin",
      name: "Admin",
      email: "info@1takimstartuplar.com",
      image: null,
      role: "ADMIN",
    },
  };
}
/* ===== END TEMPORARY ADMIN TOKEN CHECK ===== */

export async function getSession() {
  if (await hasTempAdminToken()) return tempAdminSession();
  return auth();
}

export async function getUserRole(): Promise<string | null> {
  if (await hasTempAdminToken()) return "ADMIN";
  const session = await auth();
  return session?.user?.role ?? null;
}

export async function isAdmin(): Promise<boolean> {
  if (await hasTempAdminToken()) return true;
  const session = await auth();
  const role = session?.user?.role;
  return role === "ADMIN" || role === "SUPER_ADMIN";
}

export async function isMentor(): Promise<boolean> {
  const session = await auth();
  return session?.user?.role === "MENTOR";
}

export async function hasAdminAccess(): Promise<boolean> {
  if (await hasTempAdminToken()) return true;
  const session = await auth();
  const role = session?.user?.role;
  return role === "ADMIN" || role === "SUPER_ADMIN" || role === "MENTOR";
}
