import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { firestore } = await import("@1takim/db/client");
    const doc = await firestore.collection("site_data").doc("sponsors").get();
    if (doc.exists) {
      const items = doc.data()?.items;
      if (Array.isArray(items)) {
        return NextResponse.json(items);
      }
    }
  } catch {
    // Firestore unavailable
  }
  return NextResponse.json([]);
}
