// Firebase configuration and initialization
import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyAgR0e1OMlz05MMfNTDVdQN8kLwzp-gLVQ",
  authDomain: "notesara-82a51.firebaseapp.com",
  projectId: "notesara-82a51",
  storageBucket: "notesara-82a51.firebasestorage.app",
  messagingSenderId: "931033850307",
  appId: "1:931033850307:web:99f78c1cfd69fea5ac1d76",
  measurementId: "G-KYJ8QTPG68",
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)
