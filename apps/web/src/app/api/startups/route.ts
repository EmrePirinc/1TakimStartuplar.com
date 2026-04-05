import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { firestore } = await import("@1takim/db/client");
    const doc = await firestore.collection("site_data").doc("startups").get();
    if (doc.exists) {
      const items = doc.data()?.items;
      if (Array.isArray(items)) {
        const approved = items.filter((s: Record<string, unknown>) => s.status === "APPROVED");
        return NextResponse.json(approved);
      }
    }
  } catch {
    // Firestore unavailable
  }
  return NextResponse.json([]);
}
