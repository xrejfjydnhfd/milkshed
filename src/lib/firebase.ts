// Firebase Configuration for Doodh Wala App
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyD4BLlfqX-cb9a4JMwkd_gAzXWv1ES8HfQ",
  authDomain: "doodh-wala-f1f21.firebaseapp.com",
  databaseURL: "https://doodh-wala-f1f21-default-rtdb.firebaseio.com",
  projectId: "doodh-wala-f1f21",
  storageBucket: "doodh-wala-f1f21.firebasestorage.app",
  messagingSenderId: "750838255132",
  appId: "1:750838255132:web:40c0220c5549f4db7c99d9",
  measurementId: "G-KD78Z0CSB3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const database = getDatabase(app);
export const storage = getStorage(app);

export default app;
