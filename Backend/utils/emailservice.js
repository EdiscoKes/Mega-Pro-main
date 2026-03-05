// const Brevo = require("@getbrevo/brevo");

// const apiInstance = new Brevo.TransactionalEmailsApi();

// apiInstance.setApiKey(
//   Brevo.TransactionalEmailsApiApiKeys.apiKey,
//   process.env.BREVO_API_KEY
// );

// exports.sendEmail = async (toEmail, subject, htmlContent) => {
//   const sendSmtpEmail = {
//     sender: {
//       name: "School Management System",
//       email: "edwardkoranteng2002@gmail.com",
//     },
//     to: [{ email: toEmail }],
//     subject: subject,
//     htmlContent: htmlContent,
//   };

//   return apiInstance.sendTransacEmail(sendSmtpEmail);
// };


const { BrevoClient } = require("@getbrevo/brevo");

const client = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY,
});

exports.sendEmail = async (toEmail, subject, htmlContent) => {
  const sendSmtpEmail = {
    sender: {
      name: "School Management System",
      email: "edwardkoranteng2002@gmail.com",  // Make sure this sender is verified in Brevo!
    },
    to: [{ email: toEmail }],
    subject: subject,
    htmlContent: htmlContent,
  };

  try {
    const response = await client.transactionalEmails.sendTransacEmail(sendSmtpEmail);
    console.log("Email sent successfully:", response.body);
    return response;
  } catch (error) {
    console.error("Brevo send error:", error.response ? error.response.body : error.message);
    throw error;
  }
};