import { firestore } from "../client";

const collection = firestore.collection("startups");

export async function getStartups(params?: {
  status?: string;
  stage?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}) {
  const { status, stage, page = 1, pageSize = 12 } = params ?? {};

  let query: FirebaseFirestore.Query = collection.orderBy("createdAt", "desc");

  if (status) query = query.where("status", "==", status);
  if (stage) query = query.where("stage", "==", stage);

  const countSnap = await query.count().get();
  const total = countSnap.data().count;

  const snap = await query
    .offset((page - 1) * pageSize)
    .limit(pageSize)
    .get();

  const startups = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  return { startups, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

export async function getStartupBySlug(slug: string) {
  const snap = await collection.where("slug", "==", slug).limit(1).get();
  if (snap.empty) return null;
  const doc = snap.docs[0];
  if (!doc) return null;
  return { id: doc.id, ...doc.data() };
}

export async function createStartup(data: Record<string, unknown>) {
  const ref = await collection.add({
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return { id: ref.id, ...data };
}

export async function updateStartup(id: string, data: Record<string, unknown>) {
  await collection.doc(id).update({ ...data, updatedAt: new Date() });
  const doc = await collection.doc(id).get();
  return { id: doc.id, ...doc.data() };
}

export async function deleteStartup(id: string) {
  await collection.doc(id).delete();
}
