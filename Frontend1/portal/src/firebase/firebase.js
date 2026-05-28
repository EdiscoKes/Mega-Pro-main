// import { initializeApp } from "firebase/app";
// import { getMessaging } from "firebase/messaging";

// // const firebaseConfig = {
// //   apiKey: "XXXX",
// //   authDomain: "XXXX",
// //   projectId: "XXXX",
// //   messagingSenderId: "XXXX",
// //   appId: "XXXX",
// // };
// const firebaseConfig = {
//   apiKey: "AIzaSyCXfz4hjkhiCLBxrrM1rcsJF0BH4uyiuro",
//   authDomain: "school-management-system-6b442.firebaseapp.com",
//   projectId: "school-management-system-6b442",
//   storageBucket: "school-management-system-6b442.firebasestorage.app",
//   messagingSenderId: "475467113575",
//   appId: "1:475467113575:web:9c7bf41e53df11667520c2",
//   measurementId: "G-2H15PM9KYR"
// };

// const app = initializeApp(firebaseConfig);

// export const messaging = getMessaging(app);

import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);

export const messaging = getMessaging(app);