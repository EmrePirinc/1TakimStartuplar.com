import { getSiteSettings } from "@/data/site-settings";
import { checkAuth, unauthorizedResponse } from "@/lib/admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  if (!(await checkAuth())) return unauthorizedResponse();
  try {
    const { firestore } = await import("@1takim/db/client");
    if (firestore) {
      const doc = await firestore.collection("site_data").doc("site_settings").get();
      if (doc.exists) return NextResponse.json(doc.data());
    }
  } catch {
    // fallback below
  }
  return NextResponse.json(await getSiteSettings());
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
    .doc("site_settings")
    .set({ ...data, updatedAt: new Date() }, { merge: true });
  return NextResponse.json({ success: true });
}
