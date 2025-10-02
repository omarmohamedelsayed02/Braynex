// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSy...XyZ", // من Firebase Console
  authDomain: "braynex-1b6d4.firebaseapp.com",
  projectId: "braynex-1b6d4",
  storageBucket: "braynex-1b6d4.appspot.com",
  messagingSenderId: "1234567890", // من Firebase Console
  appId: "1:1234567890:web:abcdef12345" // من Firebase Console
};

// تهيئة Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
