import { contactFormSchema } from "@1takim/shared/schemas";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz veri" }, { status: 400 });
  }

  try {
    const { firestore } = await import("@1takim/db/client");
    await firestore.collection("messages").add({
      ...parsed.data,
      read: false,
      createdAt: new Date(),
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Mesaj gönderilemedi" }, { status: 500 });
  }
}
