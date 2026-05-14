// import { messaging } from "../firebase/firebase";
// import { getToken } from "firebase/messaging";
// import axios from "axios";

// export const requestNotificationPermission = async () => {
//   try {
//     const permission = await Notification.requestPermission();

//     if (permission !== "granted") {
//       console.log("Notification permission denied");
//       return;
//     }

//     const token = await getToken(messaging, {
    //   vapidKey: "BIzSk5MeIAzaWbht9I1PADp-E5BljVD8El9U_Wy2gGFCS0UEL4QmuHzROBypQoQ9HmH9mxoOzP4e__kgHmbFfbU",
//     });

//     console.log("FCM Token:", token);

//     // Send token to backend
//     await axios.post(
//       "http://localhost:3000/api/notifications/save-device-token",
//       { token },
//       {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       }
//     );

//   } catch (error) {
//     console.error("Notification setup error:", error);
//   }
// };



import { messaging } from "../firebase/firebase";
import { getToken } from "firebase/messaging";

import api from "../api/api";

export const requestNotificationPermission = async () => {
  try {
      if (!user) return; // ❗ prevent call if not logged in
    const permission = await Notification.requestPermission();

    if (permission === "granted") {
      const token = await getToken(messaging, {
        // vapidKey:
          vapidKey: "BIzSk5MeIAzaWbht9I1PADp-E5BljVD8El9U_Wy2gGFCS0UEL4QmuHzROBypQoQ9HmH9mxoOzP4e__kgHmbFfbU",

      });

      // console.log("FCM Token:", token);

      // ✅ Send token using authenticated API
      await api.post("/api/notifications/save-device-token", {
        token,
      });

      // console.log("Device token saved successfully");
    }
  } catch (err) {
    console.error("Notification setup error:", err);
  }
};