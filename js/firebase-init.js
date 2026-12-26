// Firebase Modular Web SDK v11 Initialization (CDN ESM)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  collection,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
  connectFirestoreEmulator
} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";

export const firebaseConfig = {
  projectId: "os-sec-battle-arena",
  appId: "1:694998303304:web:32e06db32d3ccbeaee0e7d",
  storageBucket: "os-sec-battle-arena.firebasestorage.app",
  apiKey: "AIzaSyBDZ8CGp66xFA0LCWbDJiD4_szXxZOZG0w",
  authDomain: "os-sec-battle-arena.firebaseapp.com",
  messagingSenderId: "694998303304"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Optional local emulator hook if URL has ?emulator=1
if (new URLSearchParams(window.location.search).get("emulator") === "1") {
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
}

export function ensureSignedIn() {
  return new Promise((resolve, reject) => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        unsub();
        resolve(user);
      } else {
        try {
          const cred = await signInAnonymously(auth);
          unsub();
          resolve(cred.user);
        } catch (err) {
          unsub();
          reject(err);
        }
      }
    });
  });
}

export { doc, collection, getDoc, getDocs, setDoc, updateDoc, deleteDoc, onSnapshot, serverTimestamp };
