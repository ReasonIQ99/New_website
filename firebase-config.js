import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDLY9ToRkGRs7XdZJ8PwY1i2MwZsp7ZmPE",
  authDomain: "reasoniq99-3411b.firebaseapp.com",
  projectId: "reasoniq99-3411b",
  storageBucket: "reasoniq99-3411b.firebasestorage.app",
  messagingSenderId: "395126211554",
  appId: "1:395126211554:web:8ec3259a4cebb61f8aafbb"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
