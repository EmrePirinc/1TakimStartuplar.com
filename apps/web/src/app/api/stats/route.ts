import { NextResponse } from "next/server";

export async function GET() {
  let startups = 0;
  let members = 0;
  let events = 0;
  let mentors = 0;

  try {
    const { firestore } = await import("@1takim/db/client");

    const usersSnap = await firestore.collection("users").count().get();
    members = usersSnap.data().count;

    const startupsDoc = await firestore.collection("site_data").doc("startups").get();
    if (startupsDoc.exists) {
      const items = startupsDoc.data()?.items;
      if (Array.isArray(items)) {
        startups = items.filter((s: Record<string, unknown>) => s.status === "APPROVED").length;
      }
    }

    const eventsDoc = await firestore.collection("site_data").doc("events").get();
    if (eventsDoc.exists) {
      const items = eventsDoc.data()?.items;
      if (Array.isArray(items)) events = items.length;
    }

    const mentorsDoc = await firestore.collection("site_data").doc("mentors").get();
    if (mentorsDoc.exists) {
      const items = mentorsDoc.data()?.items;
      if (Array.isArray(items)) {
        mentors = items.filter((m: Record<string, unknown>) => m.isAvailable !== false).length;
      }
    }
  } catch {
    // Firestore unavailable
  }

  return NextResponse.json({ startups, members, events, mentors });
}
