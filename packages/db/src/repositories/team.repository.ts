import { firestore } from "../client";

export async function getTeamMembers(startupId: string) {
  const snap = await firestore
    .collection("team_members")
    .where("startupId", "==", startupId)
    .orderBy("joinedAt", "asc")
    .get();

  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

export async function getFounders() {
  const snap = await firestore.collection("users").where("isFounder", "==", true).get();

  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
