import { auth } from "@/lib/auth";
import { updateProfileSchema } from "@1takim/shared/schemas";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }

  try {
    const { getUserByEmail } = await import("@1takim/db/repositories");
    const user = await getUserByEmail(session.user.email);
    if (!user) {
      return NextResponse.json({ error: "Kullanıcı bulunamadı" }, { status: 404 });
    }

    let levelInfo = null;
    try {
      const { getLevelForXP } = await import("@1takim/shared/gamification/xp");
      levelInfo = getLevelForXP(((user as Record<string, unknown>).xp as number) ?? 0);
    } catch {
      // gamification module unavailable
    }

    return NextResponse.json({ user, levelInfo });
  } catch {
    return NextResponse.json({ error: "Profil yüklenemedi" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = updateProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Geçersiz veri", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const { getUserByEmail, updateUser } = await import("@1takim/db/repositories");
    const user = await getUserByEmail(session.user.email);
    if (!user) {
      return NextResponse.json({ error: "Kullanıcı bulunamadı" }, { status: 404 });
    }

    const updated = await updateUser(user.id, parsed.data);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Güncelleme başarısız" }, { status: 500 });
  }
}
