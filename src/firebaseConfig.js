// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBFzsJhuB4ue-lMtkNwGBaN92NGwcRXhVk",

    authDomain: "defect-tracker-app-30d50.firebaseapp.com",
  
    projectId: "defect-tracker-app-30d50",
  
    storageBucket: "defect-tracker-app-30d50.firebasestorage.app",
  
    messagingSenderId: "291062547939",
  
    appId: "1:291062547939:web:7c753cc6e91f3b47e90cd6"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
