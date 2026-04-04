import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "Lütfen Google ile giriş yapın" }, { status: 410 });
}
