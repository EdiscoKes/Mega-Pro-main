import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

// const firebaseConfig = {
//   apiKey: "XXXX",
//   authDomain: "XXXX",
//   projectId: "XXXX",
//   messagingSenderId: "XXXX",
//   appId: "XXXX",
// };
const firebaseConfig = {
  apiKey: "AIzaSyCXfz4hjkhiCLBxrrM1rcsJF0BH4uyiuro",
  authDomain: "school-management-system-6b442.firebaseapp.com",
  projectId: "school-management-system-6b442",
  storageBucket: "school-management-system-6b442.firebasestorage.app",
  messagingSenderId: "475467113575",
  appId: "1:475467113575:web:9c7bf41e53df11667520c2",
  measurementId: "G-2H15PM9KYR"
};

const app = initializeApp(firebaseConfig);

export const messaging = getMessaging(app);