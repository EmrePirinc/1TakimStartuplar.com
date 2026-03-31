import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const SESSION_TOKEN = "1takim-admin-session-2026";
const ALLOWED_TYPES = ["team", "startups", "events", "mentors", "blog", "sponsors", "site"];

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get("admin-session")?.value === SESSION_TOKEN;
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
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

  const ext = file.name.split(".").pop() ?? "jpg";
  const fileName = `${itemId}.${ext}`;
  const uploadDir = join(process.cwd(), "public/uploads", type);

  await mkdir(uploadDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(join(uploadDir, fileName), buffer);

  const imageUrl = `/uploads/${type}/${fileName}`;
  return NextResponse.json({ imageUrl });
}
