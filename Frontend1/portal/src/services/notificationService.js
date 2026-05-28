


import { messaging } from "../firebase/firebase.js";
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