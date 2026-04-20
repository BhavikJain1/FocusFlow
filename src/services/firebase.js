import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBx235R7KZomhye3CNNLC0ZvTiiM0AQcwE",
  authDomain: "focusflow-b4329.firebaseapp.com",
  projectId: "focusflow-b4329",
  storageBucket: "focusflow-b4329.firebasestorage.app",
  messagingSenderId: "810033441802",
  appId: "1:810033441802:web:ad08ae5a733615e29c43f3",
  measurementId: "G-Q9SGN41M4V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
