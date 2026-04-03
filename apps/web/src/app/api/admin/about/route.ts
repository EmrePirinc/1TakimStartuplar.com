import { getAboutData } from "@/data/about-data";
import { checkAuth, unauthorizedResponse } from "@/lib/admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  if (!(await checkAuth())) return unauthorizedResponse();
  try {
    const { firestore } = await import("@1takim/db/client");
    if (firestore) {
      const doc = await firestore.collection("site_data").doc("about").get();
      if (doc.exists) return NextResponse.json(doc.data());
    }
  } catch {
    // fallback below
  }
  return NextResponse.json(await getAboutData());
}

export async function PUT(request: Request) {
  if (!(await checkAuth())) return unauthorizedResponse();
  const data = await request.json();
  const { firestore } = await import("@1takim/db/client");
  if (!firestore) {
    return NextResponse.json({ error: "Firestore not available" }, { status: 500 });
  }
  await firestore
    .collection("site_data")
    .doc("about")
    .set({ ...data, updatedAt: new Date() }, { merge: true });
  return NextResponse.json({ success: true });
}
