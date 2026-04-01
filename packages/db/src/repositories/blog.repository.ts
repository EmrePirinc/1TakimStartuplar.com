import { firestore } from "../client";

const collection = firestore.collection("blog_posts");

export async function getBlogPosts(params?: {
  published?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
}) {
  const { published = true, page = 1, pageSize = 12 } = params ?? {};

  let query: FirebaseFirestore.Query = collection.orderBy("publishedAt", "desc");

  if (published) query = query.where("published", "==", true);

  const countSnap = await query.count().get();
  const total = countSnap.data().count;

  const snap = await query
    .offset((page - 1) * pageSize)
    .limit(pageSize)
    .get();

  const posts = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

  return { posts, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
}

export async function getBlogPostBySlug(slug: string) {
  const snap = await collection.where("slug", "==", slug).limit(1).get();
  if (snap.empty) return null;
  const doc = snap.docs[0];
  if (!doc) return null;
  return { id: doc.id, ...doc.data() };
}

export async function createBlogPost(data: Record<string, unknown>) {
  const ref = await collection.add({
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return { id: ref.id, ...data };
}

export async function updateBlogPost(id: string, data: Record<string, unknown>) {
  await collection.doc(id).update({ ...data, updatedAt: new Date() });
  const doc = await collection.doc(id).get();
  return { id: doc.id, ...doc.data() };
}
