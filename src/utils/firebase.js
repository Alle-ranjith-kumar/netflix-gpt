// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAnRr8FYE6N-KzH_l0wHJV2HeQ6j_W6aK8",
  authDomain: "netfilxgpt-4a0a0.firebaseapp.com",
  projectId: "netfilxgpt-4a0a0",
  storageBucket: "netfilxgpt-4a0a0.firebasestorage.app",
  messagingSenderId: "57218638408",
  appId: "1:57218638408:web:d57f61b71740980348ee7d",
  measurementId: "G-XVWBXQ4XFY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();