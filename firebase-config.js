import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDlY9ToRkGRs7XdZJ8PWY1i2Mwzsp7ZmPE",
  authDomain: "reasoniq99-3411b.firebaseapp.com",
  projectId: "reasoniq99-3411b",
  storageBucket: "reasoniq99-3411b.firebasestorage.app",
  messagingSenderId: "395126211554",
  appId: "1:395126211554:web:8ec3259a4cebb61f8aafbb"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
