import dotenv from "dotenv";
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

dotenv.config();

const firebaseConfig = {
    apiKey: "AIzaSyDgfqwdnIYPgcgWhybX6s-azqLmsXZW4TY",

    authDomain: "node26225-danielsandoval.firebaseapp.com",

    projectId: "node26225-danielsandoval",

    storageBucket: "node26225-danielsandoval.firebasestorage.app",

    messagingSenderId: "628293206034",

    appId: "1:628293206034:web:e90a52e8efe19a2fdf98cb",

    measurementId: "G-RHCSVFQYLD"

};

const firebaseApp = initializeApp(firebaseConfig);
const database = getFirestore(firebaseApp);

export { database };