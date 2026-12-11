// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAvJpVcwq2cqv4aj6dejNwY7CogFr4ljQU",
  authDomain: "fir-9cbb0.firebaseapp.com",
  projectId: "fir-9cbb0",
  storageBucket: "fir-9cbb0.firebasestorage.app",
  messagingSenderId: "1053034824814",
  appId: "1:1053034824814:web:f3f63238c808106d02527f",
  measurementId: "G-6RY5R2MQL1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


const auth = getAuth()
const provider = new GoogleAuthProvider()

export {auth, provider}