import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyDY-8-a1mv-pQNaFGmP2xBs1M8M1G4bUeA",
    authDomain: "portfolio-7076f.firebaseapp.com",
    projectId: "portfolio-7076f",
    storageBucket: "portfolio-7076f.firebasestorage.app",
    messagingSenderId: "1064985080118",
    appId: "1:1064985080118:web:21df7b42ac3c2d02324397",
    measurementId: "G-HQW07344G8"
};

const app = initializeApp(firebaseConfig);

export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
