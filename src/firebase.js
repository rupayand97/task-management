import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD1SWMwZBTlzCuP89AIxi6W78u2zVcP4dY",
  authDomain: "task-management-dashboar-308c7.firebaseapp.com",
  projectId: "task-management-dashboar-308c7",
  storageBucket: "task-management-dashboar-308c7.firebasestorage.app",
  messagingSenderId: "635259096069",
  appId: "1:635259096069:web:64003336b0dc23f361606c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
