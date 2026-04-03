import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { firestore } = await import("@1takim/db/client");
    const doc = await firestore.collection("site_data").doc("team").get();
    if (doc.exists) {
      const members = doc.data()?.members;
      if (Array.isArray(members) && members.length > 0) {
        return NextResponse.json(members);
      }
    }
  } catch {
    // Firestore unavailable
  }
  const { founders } = await import("@/data/team");
  return NextResponse.json(founders);
}
