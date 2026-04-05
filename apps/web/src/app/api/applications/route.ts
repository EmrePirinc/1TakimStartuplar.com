import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Giriş yapmalısınız" }, { status: 401 });
  }

  const body = await request.json();
  const { name, tagline, description, stage, categories, websiteUrl, teamMembers } = body as {
    name: string;
    tagline: string;
    description: string;
    stage: string;
    categories: string[];
    websiteUrl: string;
    teamMembers: string[];
  };

  if (!name || !description || !stage) {
    return NextResponse.json({ error: "Zorunlu alanlar eksik" }, { status: 400 });
  }

  try {
    const { firestore } = await import("@1takim/db/client");

    const slug = name
      .replace(/[çÇ]/g, "c")
      .replace(/[şŞ]/g, "s")
      .replace(/[ğĞ]/g, "g")
      .replace(/[üÜ]/g, "u")
      .replace(/[öÖ]/g, "o")
      .replace(/[ıİ]/g, "i")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

    await firestore.collection("applications").add({
      name,
      slug,
      tagline: tagline || null,
      descriptionTr: description,
      descriptionEn: null,
      stage,
      categories: categories ?? [],
      websiteUrl: websiteUrl || null,
      teamMembers: teamMembers ?? [],
      founderName: session.user.name ?? null,
      founderEmail: session.user.email,
      status: "PENDING",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Başvuru gönderilemedi" }, { status: 500 });
  }
}
