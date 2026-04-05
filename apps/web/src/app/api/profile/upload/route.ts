import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "Dosya gerekli" }, { status: 400 });
  }

  const allowedMimes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedMimes.includes(file.type)) {
    return NextResponse.json({ error: "Sadece JPG, PNG, WebP yüklenebilir" }, { status: 400 });
  }

  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "Dosya 5MB'dan küçük olmalı" }, { status: 400 });
  }

  try {
    const { getUserByEmail } = await import("@1takim/db/repositories");
    const user = await getUserByEmail(session.user.email);
    if (!user) {
      return NextResponse.json({ error: "Kullanıcı bulunamadı" }, { status: 404 });
    }

    const { getStorageBucket } = await import("@1takim/db/client");
    const bucket = getStorageBucket();

    const ext = file.name.split(".").pop() ?? "jpg";
    const fileName = `uploads/profile/${user.id}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const blob = bucket.file(fileName);
    await blob.save(buffer, {
      metadata: { contentType: file.type },
    });

    const [imageUrl] = await blob.getSignedUrl({
      action: "read" as const,
      expires: Date.now() + 7 * 365 * 24 * 60 * 60 * 1000,
    });

    // Profil resmini kullanıcıya kaydet
    const { updateUser } = await import("@1takim/db/repositories");
    await updateUser(user.id, { image: imageUrl });

    return NextResponse.json({ imageUrl });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return NextResponse.json({ error: `Yükleme başarısız: ${message}` }, { status: 500 });
  }
}
