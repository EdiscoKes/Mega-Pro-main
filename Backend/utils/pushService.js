const admin = require("firebase-admin");
const serviceAccount = require("../school-management-system-6b442-firebase-adminsdk-fbsvc-4ddb521440.json");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

exports.sendPushNotification = async (tokens, title, message) => {
  if (!tokens || tokens.length === 0) return;

  const payload = {
    notification: {
      title,
      body: message,
    },
  };

  return admin.messaging().sendEachForMulticast({
    tokens,
    ...payload,
  });
};