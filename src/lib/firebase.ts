import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase only if API key is present
// This prevents build-time errors when env vars are missing
const app = (typeof window !== "undefined" || process.env.NEXT_PUBLIC_FIREBASE_API_KEY)
  ? (getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0])
  : undefined;

const db = app ? getFirestore(app) : undefined;
const auth = app ? getAuth(app) : undefined;
const storage = app ? getStorage(app) : undefined;

export { app, db, auth, storage };
