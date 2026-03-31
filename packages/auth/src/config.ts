import type { NextAuthConfig } from "next-auth";
import type { Adapter } from "next-auth/adapters";
import Google from "next-auth/providers/google";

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
  ],
  pages: {
    signIn: "/giris",
    error: "/giris",
  },
  callbacks: {
    session({ session, user, token }) {
      if (session.user && user) {
        session.user.id = user.id;
        // @ts-expect-error -- role is added by Firestore adapter
        session.user.role = user.role;
      }
      if (session.user && token) {
        session.user.id = token.sub ?? "";
      }
      return session;
    },
  },
  session: {
    strategy: getAdapter() ? "database" : "jwt",
  },
};
