import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { firestore } = await import("@1takim/db/client");
    const doc = await firestore.collection("site_data").doc("blog_posts").get();
    if (doc.exists) {
      const items = doc.data()?.items;
      if (Array.isArray(items)) {
        const published = items
          .filter((p: Record<string, unknown>) => p.published === true)
          .sort((a, b) => {
            const da = new Date((a.publishedAt as string) ?? (a.createdAt as string)).getTime();
            const db = new Date((b.publishedAt as string) ?? (b.createdAt as string)).getTime();
            return db - da;
          });
        return NextResponse.json(published);
      }
    }
  } catch {
    // Firestore unavailable
  }
  return NextResponse.json([]);
}
