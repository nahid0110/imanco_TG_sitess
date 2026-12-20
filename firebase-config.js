// firebase-config.js - Firebase Realtime Database Configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  update,
  remove,
  onValue,
  get
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

export const firebaseConfig = {
  apiKey: "AIzaSyAk40fzqB7IgWmkY2QImoko8EKzgntIWZI",
  authDomain: "ttmanagement.firebaseapp.com",
  databaseURL: "https://ttmanagement-default-rtdb.firebaseio.com/",
  projectId: "ttmanagement",
  storageBucket: "ttmanagement.firebasestorage.app",
  messagingSenderId: "367869331044",
  appId: "1:367869331044:web:10357c01aa3875ea34c171",
  measurementId: "G-MZMG0XW3N1"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const ttRef = ref(db, "ttList");

export { ref, set, update, remove, onValue, get };
