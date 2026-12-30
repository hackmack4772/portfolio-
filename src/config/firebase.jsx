import { initializeApp } from 'firebase/app';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore/lite';
export const usingEmulators = import.meta.env.VITE_USE_FIREBASE_EMULATORS === 'true';
const FirebaseConfig = usingEmulators ? {
  apiKey: 'demo-portfolio-key', authDomain: 'demo-portfolio.local',
  projectId: 'demo-portfolio', storageBucket: 'demo-portfolio.appspot.com',
  appId: '1:123456789:web:demoportfolio'
} : {
  apiKey: "AIzaSyBtm9WpPn-WT0IFVKOW6Xs-dcX474oW16o",
  authDomain: "hackmack4772.firebaseapp.com",
  projectId: "hackmack4772",
  storageBucket: "hackmack4772.firebasestorage.app",
  messagingSenderId: "38931846023",
  appId: "1:38931846023:web:2ed96aa0b1912c0fa6b922",
};
export const app = initializeApp(FirebaseConfig);
export const db = getFirestore(app);
if (usingEmulators) connectFirestoreEmulator(db, '127.0.0.1', 8080);
