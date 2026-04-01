import { firestore } from "../client";

const collection = firestore.collection("users");

export async function getUserById(id: string) {
  const doc = await collection.doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
}

export async function getUserByEmail(email: string) {
  const snap = await collection.where("email", "==", email).limit(1).get();
  if (snap.empty) return null;
  const doc = snap.docs[0];
  if (!doc) return null;
  return { id: doc.id, ...doc.data() };
}

export async function updateUser(id: string, data: Record<string, unknown>) {
  await collection.doc(id).update({ ...data, updatedAt: new Date() });
  const doc = await collection.doc(id).get();
  return { id: doc.id, ...doc.data() };
}

export async function getUsers(params?: { role?: string; page?: number; pageSize?: number }) {
  const { role, page = 1, pageSize = 20 } = params ?? {};

  let query: FirebaseFirestore.Query = collection.orderBy("createdAt", "desc");

  if (role) query = query.where("role", "==", role);

  const countSnap = await query.count().get();
  const total = countSnap.data().count;

  const snap = await query
    .offset((page - 1) * pageSize)
    .limit(pageSize)
    .get();

  const users = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  return { users, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}
