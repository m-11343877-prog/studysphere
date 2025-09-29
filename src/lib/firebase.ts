// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMsmIyoDFMrIpEObZEBa0IPvDqwcyp34c",
  authDomain: "studysphere-411b2.firebaseapp.com",
  projectId: "studysphere-411b2",
  storageBucket: "studysphere-411b2.firebasestorage.app",
  messagingSenderId: "876125431081",
  appId: "1:876125431081:web:1338ae715bc8b9bc880338",
  measurementId: "G-2C7HSKDXK1"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
// This is reverted, so we don't initialize db
// const db = getFirestore(app);

export { app, auth };
