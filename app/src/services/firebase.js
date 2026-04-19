// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhYVAVA4kELprtKCh-8gSV9Fmc6j6h8Vk",
  authDomain: "ajudaja-ead9d.firebaseapp.com",
  projectId: "ajudaja-ead9d",
  storageBucket: "ajudaja-ead9d.firebasestorage.app",
  messagingSenderId: "1025664394934",
  appId: "1:1025664394934:web:12ebdae5c0bd594891a817",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
