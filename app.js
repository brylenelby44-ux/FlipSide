// ===== 1. PASTE YOUR FIREBASE CONFIG HERE =====
// Firebase Console > Project settings > Your apps > Web app > "firebaseConfig"
const firebaseConfig = {
  apiKey: "AIzaSyB3Xt1FQtt51sjgayVgo5o9CimKl4gIb5g",
  authDomain: "database-91671.firebaseapp.com",
  projectId: "database-91671",
  storageBucket: "database-91671.firebasestorage.app",
  messagingSenderId: "79398329573",
  appId: "1:79398329573:web:ff664dbfeda2cfe5c8880c"
};
// ===============================================

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const cards = db.collection("flashcards"); // main collection

const $ = (s) => document.querySelector(s);
const param = (k) => new URLSearchParams(location.search).get(k) || "";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

if (firebaseConfig.apiKey.startsWith("PASTE")) {
  document.addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("div");
    b.className = "banner";
    b.textContent = "Firebase is not connected yet. Open app.js and paste your firebaseConfig at the top.";
    document.body.prepend(b);
  });
}
