import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvsjGEkHA-MuMZXCTv8wgmOQ7xMY9nCXM",
  authDomain: "yourmeeng.firebaseapp.com",
  projectId: "yourmeeng",
  storageBucket: "yourmeeng.firebasestorage.app",
  messagingSenderId: "43913901579",
  appId: "1:43913901579:web:832b82dd15624b80da790e",
  measurementId: "G-LDLPZ5LVZS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);