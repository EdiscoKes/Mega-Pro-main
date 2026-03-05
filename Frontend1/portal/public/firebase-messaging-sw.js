importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js");

firebase.initializeApp({
//   apiKey: "XXXX",
//   authDomain: "XXXX",
//   projectId: "XXXX",
//   messagingSenderId: "XXXX",
//   appId: "XXXX",
  apiKey: "AIzaSyCXfz4hjkhiCLBxrrM1rcsJF0BH4uyiuro",
  authDomain: "school-management-system-6b442.firebaseapp.com",
  projectId: "school-management-system-6b442",
//   storageBucket: "school-management-system-6b442.firebasestorage.app",
  messagingSenderId: "475467113575",
  appId: "1:475467113575:web:9c7bf41e53df11667520c2",
//   measurementId: "G-2H15PM9KYR"
});


const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
  });
});