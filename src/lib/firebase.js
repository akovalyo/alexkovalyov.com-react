import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import firebaseConfig from "../firebase-config";

// Initialize Firebase (guarded for HMR)
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Realtime Database instance
const db = getDatabase(app);

export { app, db };
