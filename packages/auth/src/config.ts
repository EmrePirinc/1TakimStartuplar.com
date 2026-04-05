import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";

// Lazy adapter initialization - prevents crash if Firebase is unavailable
// biome-ignore lint/suspicious/noExplicitAny: adapter type varies
let resolvedAdapter: any = undefined;
try {
  const { firestore } = require("@1takim/db/client");
  const { FirestoreAdapter } = require("@auth/firebase-adapter");
  resolvedAdapter = FirestoreAdapter(firestore);
} catch {
  // Adapter unavailable — Google OAuth still works without adapter
}

export const authConfig: NextAuthConfig = {
  adapter: resolvedAdapter,
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    ...(process.env.AUTH_RESEND_KEY
      ? [
          Resend({
            apiKey: process.env.AUTH_RESEND_KEY,
            from: "1TakimStartuplar <onboarding@resend.dev>",
          }),
        ]
      : []),
  ],
  pages: {
    signIn: "/giris",
    error: "/giris",
    verifyRequest: "/giris/dogrula",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async signIn({ user }) {
      if (user.email) {
        try {
          const { firestore } = require("@1takim/db/client");
          const usersRef = firestore.collection("users");
          const snap = await usersRef.where("email", "==", user.email).limit(1).get();

          const isAdminEmail = user.email === "info@1takimstartuplar.com";

          if (snap.empty) {
            await usersRef.doc(user.id ?? crypto.randomUUID()).set({
              email: user.email,
              name: user.name ?? null,
              image: user.image ?? null,
              role: isAdminEmail ? "ADMIN" : "STUDENT",
              bio: null,
              department: null,
              linkedinUrl: null,
              githubUrl: null,
              xp: 0,
              level: 1,
              emailVerified: new Date(),
              createdAt: new Date(),
              updatedAt: new Date(),
            });
          } else if (isAdminEmail) {
            const existingDoc = snap.docs[0];
            if (existingDoc && existingDoc.data().role !== "ADMIN") {
              await usersRef.doc(existingDoc.id).update({ role: "ADMIN" });
            }
          }
        } catch {
          // Firestore unavailable — allow sign-in anyway
        }
      }
      return true;
    },
    async jwt({ token, user, account }) {
      if (account && user?.email) {
        token.role = user.email === "info@1takimstartuplar.com" ? "ADMIN" : "STUDENT";
      }

      // Her token yenilemesinde Firestore'dan taze rol oku
      const email = token.email ?? user?.email;
      if (email) {
        try {
          const { firestore } = require("@1takim/db/client");
          const usersRef = firestore.collection("users");
          const snap = await usersRef.where("email", "==", email).limit(1).get();
          const doc = snap.docs[0];
          if (doc) {
            const userData = doc.data();
            token.role = userData.role ?? token.role ?? "STUDENT";
            token.firestoreId = doc.id;
          }
        } catch {
          // Firestore unavailable — keep existing role
        }
      }

      return token;
    },
    session({ session, token }) {
      if (session.user && token) {
        session.user.id = token.sub ?? "";
        session.user.role = (token.role as string) ?? "STUDENT";
      }
      return session;
    },
  },
};
