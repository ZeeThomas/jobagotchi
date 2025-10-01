// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getFirestore, collection, getDocs } from 'firebase/firestore/lite';
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC-APneVd8eB0Ag08BFAeb_vL_9037Xz78",
  authDomain: "jobagotchi.firebaseapp.com",
  projectId: "jobagotchi",
  storageBucket: "jobagotchi.firebasestorage.app",
  messagingSenderId: "1072249391455",
  appId: "1:1072249391455:web:d0b40ac42f9f09bad50eea",
  measurementId: "G-YG4RM9XT7S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app);
const analytics = getAnalytics(app);
export{app, auth};