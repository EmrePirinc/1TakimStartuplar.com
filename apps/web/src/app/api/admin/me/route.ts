import { auth } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  /* ===== TEMPORARY ADMIN CHECK - REMOVE WHEN GOOGLE AUTH IS FIXED ===== */
  const cookieStore = await cookies();
  const tempToken = cookieStore.get("temp-admin-token");
  if (tempToken?.value === "authenticated") {
    return NextResponse.json({
      authenticated: true,
      user: {
        id: "temp-admin",
        name: "Admin",
        email: "info@1takimstartuplar.com",
        image: null,
        role: "ADMIN",
      },
    });
  }
  /* ===== END TEMPORARY ADMIN CHECK ===== */

  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ authenticated: false });
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
      role: session.user.role,
    },
  });
}
