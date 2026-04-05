import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { firestore } = await import("@1takim/db/client");
    const doc = await firestore.collection("site_data").doc("mentors").get();
    if (doc.exists) {
      const items = doc.data()?.items;
      if (Array.isArray(items)) {
        const available = items.filter((m: Record<string, unknown>) => m.isAvailable !== false);
        return NextResponse.json(available);
      }
    }
  } catch {
    // Firestore unavailable
  }
  return NextResponse.json([]);
}
