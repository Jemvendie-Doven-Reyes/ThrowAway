import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCL88KF4Gs-_ZLGXOegJRRAKu0j-tzF76I",
  authDomain: "throwaway-bf48c.firebaseapp.com",
  projectId: "throwaway-bf48c",
  storageBucket: "throwaway-bf48c.firebasestorage.app",
  messagingSenderId: "446930050911",
  appId: "1:446930050911:web:386a45352f57ca66e160ea"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const auth = getAuth(app)

export { auth, db };
