// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCopSuGCx2w2gBI2oXJpdLPrx7O5wM6Crw",
  authDomain: "cinemate-ai-45dfe.firebaseapp.com",
  projectId: "cinemate-ai-45dfe",
  storageBucket: "cinemate-ai-45dfe.firebasestorage.app",
  messagingSenderId: "709170000262",
  appId: "1:709170000262:web:c731ffb5f4b8da23a6bc07",
  measurementId: "G-T15798V2G3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth=getAuth();
