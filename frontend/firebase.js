// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "quickbit-178d0.firebaseapp.com",
  projectId: "quickbit-178d0",
  storageBucket: "quickbit-178d0.firebasestorage.app",
  messagingSenderId: "170809867699",
  appId: "1:170809867699:web:6f186750b7b98efc601fc6",
  measurementId: "G-YCB1LV9FVC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {app,auth};