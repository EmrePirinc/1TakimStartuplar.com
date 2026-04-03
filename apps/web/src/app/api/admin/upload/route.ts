import { checkAuth, unauthorizedResponse } from "@/lib/admin-api";
import { NextResponse } from "next/server";

const ALLOWED_TYPES = ["team", "startups", "events", "mentors", "blog", "sponsors", "site"];

export async function POST(request: Request) {
  if (!(await checkAuth())) {
    return unauthorizedResponse();
  }

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const itemId = formData.get("itemId") as string | null;
  const type = (formData.get("type") as string) ?? "team";

  if (!file || !itemId) {
    return NextResponse.json({ error: "Dosya ve ID gerekli" }, { status: 400 });
  }

  if (!ALLOWED_TYPES.includes(type)) {
    return NextResponse.json({ error: "Geçersiz tür" }, { status: 400 });
  }

  const allowedMimes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedMimes.includes(file.type)) {
    return NextResponse.json({ error: "Sadece JPG, PNG, WebP yüklenebilir" }, { status: 400 });
  }

  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "Dosya 5MB'dan küçük olmalı" }, { status: 400 });
  }

  try {
    const { getStorageBucket } = await import("@1takim/db/client");
    const bucket = getStorageBucket();

    const ext = file.name.split(".").pop() ?? "jpg";
    const fileName = `uploads/${type}/${itemId}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const blob = bucket.file(fileName);
    await blob.save(buffer, {
      metadata: { contentType: file.type },
    });

    const [imageUrl] = await blob.getSignedUrl({
      action: "read" as const,
      expires: Date.now() + 7 * 365 * 24 * 60 * 60 * 1000,
    });

    return NextResponse.json({ imageUrl });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return NextResponse.json({ error: `Yükleme başarısız: ${message}` }, { status: 500 });
  }
}
