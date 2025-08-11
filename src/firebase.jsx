// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyAvek4yonv9JNRIF-FokYORrlw3odULkXM",
  authDomain: "login-b64cb.firebaseapp.com",
  projectId: "login-b64cb",
  storageBucket: "login-b64cb.firebasestorage.app",
  messagingSenderId: "661888470952",
  appId: "1:661888470952:web:1c4f8008718e423729179d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);