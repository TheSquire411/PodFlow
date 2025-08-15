// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBrMfYzu8-uJKCgqVHiiV-EKg8WiYiigSU",
  authDomain: "articleforge-ai-t3eiq.firebaseapp.com",
  projectId: "articleforge-ai-t3eiq",
  storageBucket: "articleforge-ai-t3eiq.firebasestorage.app",
  messagingSenderId: "1053005387291",
  appId: "1:1053005387291:web:80ed50509313dace164abe"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
