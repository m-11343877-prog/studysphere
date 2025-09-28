// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "SECRET_API_KEY",
  authDomain: "studysphere-3e357.firebaseapp.com",
  projectId: "studysphere-3e357",
  storageBucket: "studysphere-3e357.appspot.com",
  messagingSenderId: "935816999336",
  appId: "1:935816999336:web:130b35522709651586d795"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
