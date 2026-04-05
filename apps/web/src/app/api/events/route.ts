import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { firestore } = await import("@1takim/db/client");
    const doc = await firestore.collection("site_data").doc("events").get();
    if (doc.exists) {
      const items = doc.data()?.items;
      if (Array.isArray(items)) {
        const sorted = [...items].sort((a, b) => {
          const dateA = new Date(a.startDate as string).getTime();
          const dateB = new Date(b.startDate as string).getTime();
          return dateA - dateB;
        });
        return NextResponse.json(sorted);
      }
    }
  } catch {
    // Firestore unavailable
  }
  return NextResponse.json([]);
}
