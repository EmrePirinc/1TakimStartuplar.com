import { checkAdminOnly } from "@/lib/admin-api";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    if (!(await checkAdminOnly())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { projectKey, storagePath, fileName, contentType } = await request.json();

    if (!projectKey || !storagePath || !fileName) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const { getStorageBucket, firestore } = await import("@1takim/db/client");
    const bucket = getStorageBucket();

    const blob = bucket.file(storagePath);
    const [downloadUrl] = await blob.getSignedUrl({
      action: "read" as const,
      expires: Date.now() + 7 * 365 * 24 * 60 * 60 * 1000,
    });

    const docRef = firestore.collection("portfolio_files").doc(projectKey);
    const doc = await docRef.get();
    const existing = doc.exists ? (doc.data()?.files ?? []) : [];
    await docRef.set(
      {
        files: [
          ...existing,
          {
            url: downloadUrl,
            storagePath,
            name: fileName,
            type: contentType,
            createdAt: new Date(),
          },
        ],
        updatedAt: new Date(),
      },
      { merge: true },
    );

    return NextResponse.json({ url: downloadUrl, storagePath, name: fileName, type: contentType });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
