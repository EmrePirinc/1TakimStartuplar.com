import { firestore } from "../client";

const collection = firestore.collection("events");

export async function getEvents(params?: {
  upcoming?: boolean;
  type?: string;
  page?: number;
  pageSize?: number;
}) {
  const { upcoming = false, type, page = 1, pageSize = 12 } = params ?? {};

  const direction = upcoming ? "asc" : "desc";
  let query: FirebaseFirestore.Query = collection.orderBy("startDate", direction);

  if (upcoming) query = query.where("startDate", ">=", new Date());
  if (type) query = query.where("type", "==", type);

  const countSnap = await query.count().get();
  const total = countSnap.data().count;

  const snap = await query
    .offset((page - 1) * pageSize)
    .limit(pageSize)
    .get();

  const events = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  return { events, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

export async function getEventBySlug(slug: string) {
  const snap = await collection.where("slug", "==", slug).limit(1).get();
  if (snap.empty) return null;
  const doc = snap.docs[0];
  if (!doc) return null;
  return { id: doc.id, ...doc.data() };
}
