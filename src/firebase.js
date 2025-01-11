import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB2zvWCD2x-VzytqMBemRTS4spGYsN2ZdY",
  authDomain: "tadviya-shop.firebaseapp.com",
  projectId: "tadviya-shop",
  storageBucket: "tadviya-shop.appspot.com",
  messagingSenderId: "405316558433",
  appId: "1:405316558433:web:330d6cc8cd6e01ae4d1420",
  measurementId: "G-XP59M049PN",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
