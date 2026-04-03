import { checkAuth, unauthorizedResponse } from "@/lib/admin-api";
import { NextResponse } from "next/server";

async function readTeam() {
  try {
    const { firestore } = await import("@1takim/db/client");
    const doc = await firestore.collection("site_data").doc("team").get();
    if (doc.exists) return doc.data()?.members ?? [];
  } catch {
    // Firestore unavailable, fall back to static data
  }
  const { founders } = await import("@/data/team");
  return founders;
}

async function writeTeam(data: unknown) {
  const { firestore } = await import("@1takim/db/client");
  await firestore
    .collection("site_data")
    .doc("team")
    .set({ members: data, updatedAt: new Date() }, { merge: true });
}

export async function GET() {
  if (!(await checkAuth())) {
    return unauthorizedResponse();
  }
  const team = await readTeam();
  return NextResponse.json(team);
}

export async function PUT(request: Request) {
  if (!(await checkAuth())) {
    return unauthorizedResponse();
  }

  const body = await request.json();
  await writeTeam(body);
  return NextResponse.json({ success: true });
}
