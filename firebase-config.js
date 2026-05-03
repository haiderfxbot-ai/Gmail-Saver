// Firebase Setup for Gmail Saver App
// Import the functions you need from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-database.js";

// Your web app's Firebase configuration based on your provided SDK
const firebaseConfig = {
  apiKey: "AIzaSyBEwbdi5VTgSac8V85rSo39WqZiRmcBu_0",
  authDomain: "saver-933a9.firebaseapp.com",
  databaseURL: "https://saver-933a9-default-rtdb.firebaseio.com",
  projectId: "saver-933a9",
  storageBucket: "saver-933a9.firebasestorage.app",
  messagingSenderId: "460065268551",
  appId: "1:460065268551:web:1d96ad9d786e060b24a262"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getDatabase(app);

console.log("Firebase Initialized Successfully for Gmail Saver");