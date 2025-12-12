import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAWPXWFSlM6O_drWntZuHuYuPAAN_xHZQY",
  authDomain: "pmt-machines-230ea.firebaseapp.com",
  projectId: "pmt-machines-230ea",
  storageBucket: "pmt-machines-230ea.firebasestorage.app",
  messagingSenderId: "753460419174",
  appId: "1:753460419174:web:f9ee5300a0d8d0a5832ba7",
  measurementId: "G-9RV6ZDPS4G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);