// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "TODO: YOUR_API_KEY",
  authDomain: "TODO: YOUR_AUTH_DOMAIN",
  projectId: "TODO: YOUR_PROJECT_ID",
  storageBucket: "TODO: YOUR_STORAGE_BUCKET",
  messagingSenderId: "TODO: YOUR_MESSAGING_SENDER_ID",
  appId: "TODO: YOUR_APP_ID",
  measurementId: "TODO: YOUR_MEASUREMENT_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
