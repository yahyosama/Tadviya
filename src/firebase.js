// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase konfiguratsiyasi (Firebase konsolidan olingan ma'lumot)
const firebaseConfig = {
  apiKey: "AIzaSyB2zvWCD2x-VzytqMBemRTS4spGYsN2ZdY",
  authDomain: "tadviya-shop.firebaseapp.com",
  projectId: "tadviya-shop",
  storageBucket: "tadviya-shop.firebasestorage.app",
  messagingSenderId: "405316558433",
  appId: "1:405316558433:web:330d6cc8cd6e01ae4d1420",
  measurementId: "G-XP59M049PN",
};

// Firebase ilovasini ishga tushirish
const app = initializeApp(firebaseConfig);

// Firestore'ni o'rnatish
const db = getFirestore(app);

export { db };
