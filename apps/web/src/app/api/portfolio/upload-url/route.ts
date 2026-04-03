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

export async function POST(request: Request) {
  try {
    if (!(await checkAdminOnly())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { projectKey, fileName, contentType } = await request.json();

    if (!projectKey || !fileName || !contentType) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(contentType)) {
      return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
    }

    const { getStorageBucket } = await import("@1takim/db/client");
    const bucket = getStorageBucket();

    const ext = fileName.split(".").pop() ?? "bin";
    const storagePath = `portfolio/${projectKey}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;

    const blob = bucket.file(storagePath);
    const [uploadUrl] = await blob.generateSignedPostPolicyV4({
      expires: Date.now() + 15 * 60 * 1000, // 15 min
      conditions: [["content-length-range", 0, 100 * 1024 * 1024]], // max 100MB
      fields: { "Content-Type": contentType },
    });

    return NextResponse.json({ uploadUrl, storagePath });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
