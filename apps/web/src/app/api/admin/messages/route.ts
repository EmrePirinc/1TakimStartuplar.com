import { checkAdminOnly, unauthorizedResponse } from "@/lib/admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  if (!(await checkAdminOnly())) return unauthorizedResponse();

  try {
    const { firestore } = await import("@1takim/db/client");
    const snap = await firestore.collection("messages").orderBy("createdAt", "desc").get();
    const messages = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json(messages);
  } catch {
    return NextResponse.json([]);
  }
}

export async function PUT(request: Request) {
  if (!(await checkAdminOnly())) return unauthorizedResponse();

  const body = await request.json();
  const { id, read } = body as { id: string; read: boolean };

  if (!id) {
    return NextResponse.json({ error: "ID gerekli" }, { status: 400 });
  }

  try {
    const { firestore } = await import("@1takim/db/client");
    await firestore.collection("messages").doc(id).update({ read });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Güncelleme başarısız" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await checkAdminOnly())) return unauthorizedResponse();

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID gerekli" }, { status: 400 });
  }

  try {
    const { firestore } = await import("@1takim/db/client");
    await firestore.collection("messages").doc(id).delete();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Silme başarısız" }, { status: 500 });
  }
}
