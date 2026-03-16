
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "ai-notes-generator-42ddc.firebaseapp.com",
  projectId: "ai-notes-generator-42ddc",
  storageBucket: "ai-notes-generator-42ddc.firebasestorage.app",
  messagingSenderId: "587077130600",
  appId: "1:587077130600:web:60397143830241f53adedd"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth , provider}