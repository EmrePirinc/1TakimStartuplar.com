import { cookies } from "next/headers";

const SESSION_TOKEN = "1takim-admin-session-2026";

export async function isAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get("admin-session")?.value === SESSION_TOKEN;
}
