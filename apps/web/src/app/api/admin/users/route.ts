import { checkAdminOnly, unauthorizedResponse } from "@/lib/admin-api";
import { auth } from "@/lib/auth";
import { updateUserRoleSchema } from "@1takim/shared/schemas";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  if (!(await checkAdminOnly())) {
    return unauthorizedResponse();
  }

  const { searchParams } = new URL(request.url);
  const role = searchParams.get("role") || undefined;
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "20");

  try {
    const { getUsers } = await import("@1takim/db/repositories");
    const result = await getUsers({ role, page, pageSize });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Kullanıcılar yüklenemedi" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!(await checkAdminOnly())) {
    return unauthorizedResponse();
  }

  const body = await request.json();
  const parsed = updateUserRoleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz veri" }, { status: 400 });
  }

  const { userId, role } = parsed.data;

  // SUPER_ADMIN atamasi sadece SUPER_ADMIN yapabilir
  if (role === "SUPER_ADMIN") {
    const session = await auth();
    if (!session?.user?.email) {
      return unauthorizedResponse();
    }
    const { getUserByEmail } = await import("@1takim/db/repositories");
    const currentUser = await getUserByEmail(session.user.email);
    if (!currentUser || (currentUser as Record<string, unknown>).role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "SUPER_ADMIN atama yetkiniz yok" }, { status: 403 });
    }
  }

  try {
    const { updateUser } = await import("@1takim/db/repositories");
    const updated = await updateUser(userId, { role });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Güncelleme başarısız" }, { status: 500 });
  }
}
