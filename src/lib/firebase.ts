// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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

export { app, auth };
