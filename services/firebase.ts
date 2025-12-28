
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
import { UserProfile, Project, GeneratedLetter } from "../types";

const firebaseConfig = {
  apiKey: "AIzaSyAeY9NH9eP2ghad_L0Vh3PqWEBkSpNxs9E",
  authDomain: "scenic-index-457801-p3.firebaseapp.com",
  projectId: "scenic-index-457801-p3",
  storageBucket: "scenic-index-457801-p3.firebasestorage.app",
  messagingSenderId: "819420305075",
  appId: "1:819420305075:web:1be0ef98cba85eaf3102c6",
  measurementId: "G-JQCZREREZF"
};

let app: firebase.app.App | undefined;
let auth: firebase.auth.Auth;
let db: firebase.firestore.Firestore;
let isFirebaseConfigured = true;

try {
  if (!firebase.apps.length) {
    app = firebase.initializeApp(firebaseConfig);
    console.log("[Firebase Debug] Initialized successfully");
  } else {
    app = firebase.app();
  }

  auth = firebase.auth();
  db = firebase.firestore();

  // Set persistence to local to ensure session survives refreshes
  // This is handled as an async background task by Firebase
  if (typeof window !== 'undefined') {
    auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
      .catch(err => console.error("[Firebase Debug] Persistence error:", err));
  }

} catch (error) {
  console.error("[Firebase Debug] Initialization failed:", error);
  isFirebaseConfigured = false;
}

export { auth, db, isFirebaseConfigured };

const googleProvider = new firebase.auth.GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Auth Helpers
export const signInWithGoogle = () => {
  if (typeof window === 'undefined') return Promise.reject("Cannot sign in on server");
  return auth.signInWithPopup(googleProvider);
};

export const logout = () => auth.signOut();
export const resetPassword = (email: string) => auth.sendPasswordResetEmail(email);

// User Profile Helpers
export const saveUserProfile = async (uid: string, profile: Partial<UserProfile>) => {
  await db.collection("users").doc(uid).set({
    ...profile,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const snap = await db.collection("users").doc(uid).get();
  return snap.exists ? (snap.data() as UserProfile) : null;
};

export const checkProfileCompletion = async (uid: string): Promise<boolean> => {
  const profile = await getUserProfile(uid);
  if (!profile) return false;

  const hasDetails = !!(
    profile.firstName &&
    profile.lastName &&
    profile.title &&
    profile.experienceSummary &&
    profile.skills && profile.skills.length > 0
  );

  if (!hasDetails) return false;

  const projects = await getProjects(uid);
  return projects.length > 0;
};

// Portfolio Project Helpers
export const getProjects = async (uid: string): Promise<Project[]> => {
  const snap = await db.collection("projects")
    .where("userId", "==", uid)
    .get();
  return snap.docs
    .map((doc: any) => ({ id: doc.id, ...doc.data() } as Project))
    .sort((a, b) => b.createdAt - a.createdAt);
};

export const addProject = async (uid: string, project: Omit<Project, 'id' | 'userId'>) => {
  return await db.collection("projects").add({
    ...project,
    userId: uid,
    createdAt: Date.now()
  });
};

export const updateProject = async (projectId: string, project: Partial<Project>) => {
  await db.collection("projects").doc(projectId).update({
    ...project,
    updatedAt: Date.now()
  });
};

export const deleteProject = async (projectId: string) => {
  await db.collection("projects").doc(projectId).delete();
};

// Cover Letter Helpers
export const saveCoverLetter = async (uid: string, letter: Omit<GeneratedLetter, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
  return await db.collection("coverLetters").add({
    ...letter,
    userId: uid,
    createdAt: Date.now(),
    updatedAt: Date.now()
  });
};

export const getCoverLetters = async (uid: string): Promise<GeneratedLetter[]> => {
  const snap = await db.collection("coverLetters")
    .where("userId", "==", uid)
    .get();
  return snap.docs
    .map((doc: any) => ({ id: doc.id, ...doc.data() } as GeneratedLetter))
    .sort((a, b) => b.createdAt - a.createdAt);
};

export const deleteCoverLetter = async (letterId: string) => {
  await db.collection("coverLetters").doc(letterId).delete();
};

// Award Helpers
export const getAwards = async (uid: string): Promise<any[]> => {
  const snap = await db.collection("awards")
    .where("userId", "==", uid)
    .get();
  return snap.docs
    .map((doc: any) => ({ id: doc.id, ...doc.data() }))
    .sort((a, b) => b.createdAt - a.createdAt);
};

export const addAward = async (uid: string, award: any) => {
  return await db.collection("awards").add({
    ...award,
    userId: uid,
    createdAt: Date.now()
  });
};

export const deleteAward = async (awardId: string) => {
  await db.collection("awards").doc(awardId).delete();
};
