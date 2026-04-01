import type { NextAuthConfig } from "next-auth";
import type { Adapter } from "next-auth/adapters";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";

function getAdapter(): Adapter | undefined {
  try {
    const { firestore } = require("@1takim/db/client");
    const { FirestoreAdapter } = require("@auth/firebase-adapter");
    return FirestoreAdapter(firestore);
  } catch {
    return undefined;
  }
}

export const authConfig: NextAuthConfig = {
  adapter: getAdapter(),
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Resend({
      apiKey: process.env.AUTH_RESEND_KEY,
      from: "1TakimStartuplar <noreply@1takimstartuplar.com>",
    }),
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

          if (snap.empty) {
            await usersRef.doc(user.id ?? crypto.randomUUID()).set({
              email: user.email,
              name: user.name ?? null,
              image: user.image ?? null,
              role: "STUDENT",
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
          }
        } catch {
          // Firestore unavailable — allow sign-in anyway
        }
      }
      return true;
    },
    async jwt({ token, user, account }) {
      // On initial sign-in, fetch role from Firestore
      if (account && user?.email) {
        token.role = "STUDENT";
        try {
          const { firestore } = require("@1takim/db/client");
          const usersRef = firestore.collection("users");
          const snap = await usersRef.where("email", "==", user.email).limit(1).get();
          if (!snap.empty) {
            const userData = snap.docs[0].data();
            token.role = userData.role ?? "STUDENT";
            token.firestoreId = snap.docs[0].id;
          }
        } catch {
          // Firestore unavailable — default to STUDENT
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
