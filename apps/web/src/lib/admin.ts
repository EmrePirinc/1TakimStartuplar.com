import { auth } from "@/lib/auth";

export async function getSession() {
  return auth();
}

export async function getUserRole(): Promise<string | null> {
  const session = await auth();
  return session?.user?.role ?? null;
}

export async function isAdmin(): Promise<boolean> {
  const session = await auth();
  const role = session?.user?.role;
  return role === "ADMIN" || role === "SUPER_ADMIN";
}

export async function isMentor(): Promise<boolean> {
  const session = await auth();
  return session?.user?.role === "MENTOR";
}

export async function hasAdminAccess(): Promise<boolean> {
  const session = await auth();
  const role = session?.user?.role;
  return role === "ADMIN" || role === "SUPER_ADMIN" || role === "MENTOR";
}
