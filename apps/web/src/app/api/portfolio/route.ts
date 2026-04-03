import { checkAdminOnly } from "@/lib/admin-api";
import { NextResponse } from "next/server";

const ALLOWED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.ms-powerpoint",
  "image/jpeg",
  "image/png",
  "image/webp",
];
const MAX_SIZE = 20 * 1024 * 1024; // 20MB

export async function POST(request: Request) {
  try {
    if (!(await checkAdminOnly())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const projectKey = formData.get("projectKey") as string | null;

    if (!file || !projectKey) {
      return NextResponse.json({ error: "File and projectKey required" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "File too large (max 20MB)" }, { status: 400 });
    }

    const { getStorageBucket, firestore } = await import("@1takim/db/client");
    const storage = getStorageBucket();

    const ext = file.name.split(".").pop() ?? "bin";
    const fileName = `portfolio/${projectKey}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const blob = storage.file(fileName);
    await blob.save(buffer, {
      metadata: { contentType: file.type },
    });

    const [publicUrl] = await blob.getSignedUrl({
      action: "read" as const,
      expires: Date.now() + 7 * 365 * 24 * 60 * 60 * 1000,
    });

    // Save to Firestore
    const docRef = firestore.collection("portfolio_files").doc(projectKey);
    const doc = await docRef.get();
    const existing = doc.exists ? (doc.data()?.files ?? []) : [];
    await docRef.set(
      {
        files: [
          ...existing,
          {
            url: publicUrl,
            storagePath: fileName,
            name: file.name,
            type: file.type,
            createdAt: new Date(),
          },
        ],
        updatedAt: new Date(),
      },
      { merge: true },
    );

    return NextResponse.json({ url: publicUrl, name: file.name, type: file.type });
  } catch (error) {
    void error;
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const projectKey = searchParams.get("projectKey");

    const { firestore } = await import("@1takim/db/client");

    if (projectKey) {
      const doc = await firestore.collection("portfolio_files").doc(projectKey).get();
      return NextResponse.json({ files: doc.exists ? (doc.data()?.files ?? []) : [] });
    }

    const snapshot = await firestore.collection("portfolio_files").get();
    const allFiles: Record<string, unknown[]> = {};
    for (const doc of snapshot.docs) {
      allFiles[doc.id] = doc.data()?.files ?? [];
    }
    return NextResponse.json({ files: allFiles });
  } catch (error) {
    void error;
    return NextResponse.json({ files: {} });
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await checkAdminOnly())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { projectKey, fileUrl, storagePath } = await request.json();
    if (!projectKey || !fileUrl) {
      return NextResponse.json({ error: "projectKey and fileUrl required" }, { status: 400 });
    }

    const { getStorageBucket, firestore } = await import("@1takim/db/client");
    const storage = getStorageBucket();

    // Remove from Storage
    if (storagePath) {
      await storage
        .file(storagePath)
        .delete()
        .catch(() => {});
    }

    // Remove from Firestore
    const docRef = firestore.collection("portfolio_files").doc(projectKey);
    const doc = await docRef.get();
    if (doc.exists) {
      const files = (doc.data()?.files ?? []).filter((f: { url: string }) => f.url !== fileUrl);
      await docRef.set({ files, updatedAt: new Date() }, { merge: true });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    void error;
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
