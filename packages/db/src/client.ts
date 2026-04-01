import { type App, cert, getApps, initializeApp } from "firebase-admin/app";
import { type Firestore, getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";

let _firestore: Firestore | null = null;

function getFirebaseApp(): App | null {
  if (getApps().length > 0) {
    return getApps()[0] as App;
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  return initializeApp({
    credential: cert({ projectId, clientEmail, privateKey }),
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET ?? `${projectId}.firebasestorage.app`,
  });
}

export function getFirestoreClient(): Firestore {
  if (!_firestore) {
    const app = getFirebaseApp();
    if (!app) {
      throw new Error(
        "Firebase credentials missing. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY.",
      );
    }
    _firestore = getFirestore(app);
  }
  return _firestore;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-unknown
let _bucket: unknown = null;

export function getStorageBucket() {
  if (!_bucket) {
    const app = getFirebaseApp();
    if (!app) {
      throw new Error("Firebase credentials missing.");
    }
    _bucket = getStorage(app).bucket();
  }
  // biome-ignore lint/suspicious/noExplicitAny: Firebase Storage Bucket type is not portable
  return _bucket as any;
}

export const firestore = new Proxy({} as Firestore, {
  get(_target, prop, receiver) {
    const client = getFirestoreClient();
    const value = Reflect.get(client, prop, receiver);
    if (typeof value === "function") {
      return value.bind(client);
    }
    return value;
  },
});
