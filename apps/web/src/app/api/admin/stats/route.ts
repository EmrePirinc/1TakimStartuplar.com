import { checkAuth, unauthorizedResponse } from "@/lib/admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  if (!(await checkAuth())) return unauthorizedResponse();

  let startups = 0;
  let members = 0;
  let events = 0;
  let blogPosts = 0;
  let mentors = 0;

  try {
    const { firestore } = await import("@1takim/db/client");

    // Üye sayısı
    const usersSnap = await firestore.collection("users").count().get();
    members = usersSnap.data().count;

    // Startup sayısı
    const startupsDoc = await firestore.collection("site_data").doc("startups").get();
    if (startupsDoc.exists) {
      const items = startupsDoc.data()?.items;
      if (Array.isArray(items)) startups = items.length;
    }

    // Etkinlik sayısı
    const eventsDoc = await firestore.collection("site_data").doc("events").get();
    if (eventsDoc.exists) {
      const items = eventsDoc.data()?.items;
      if (Array.isArray(items)) events = items.length;
    }

    // Blog yazısı sayısı
    const blogDoc = await firestore.collection("site_data").doc("blog-posts").get();
    if (blogDoc.exists) {
      const items = blogDoc.data()?.items;
      if (Array.isArray(items)) blogPosts = items.length;
    }

    // Mentör sayısı
    const mentorsDoc = await firestore.collection("site_data").doc("mentors").get();
    if (mentorsDoc.exists) {
      const items = mentorsDoc.data()?.items;
      if (Array.isArray(items)) mentors = items.length;
    }
  } catch {
    // Firestore unavailable
  }

  return NextResponse.json({ startups, members, events, blogPosts, mentors });
}
