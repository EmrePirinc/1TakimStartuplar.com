import type { UserRole } from "@1takim/shared/enums";
import type { Session } from "next-auth";

export function hasRole(session: Session | null, role: UserRole): boolean {
  if (!session?.user) return false;
  // @ts-expect-error -- role is added via session callback
  return session.user.role === role;
}

export function hasAnyRole(session: Session | null, roles: UserRole[]): boolean {
  if (!session?.user) return false;
  // @ts-expect-error -- role is added via session callback
  return roles.includes(session.user.role);
}

export function isAdmin(session: Session | null): boolean {
  if (!session?.user) return false;
  // @ts-expect-error -- role is added via session callback
  const role = session.user.role;
  return role === "ADMIN" || role === "SUPER_ADMIN";
}
