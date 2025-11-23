// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA4lX6UZOB5rmw3TIL0wo4GTXRkBq7ewcE",
  authDomain: "flyterra.firebaseapp.com",
  projectId: "flyterra",
  storageBucket: "flyterra.firebasestorage.app",
  messagingSenderId: "1024056923710",
  appId: "1:1024056923710:web:b76028951767e97241a36f",
  measurementId: "G-Z2660HNL54"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
