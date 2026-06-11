import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC7GsmkErZ7zUJX-vV3u0r01KnKI0jbIRU",
  authDomain: "epsi-efcd3.firebaseapp.com",
  projectId: "epsi-efcd3",
  storageBucket: "epsi-efcd3.firebasestorage.app",
  messagingSenderId: "608117173570",
  appId: "1:608117173570:web:02c0efc315fdad554cacdb"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);