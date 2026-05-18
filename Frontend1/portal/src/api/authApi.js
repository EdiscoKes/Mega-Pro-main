// import api from "./api";

// // // Send OTP
// // export const sendOtp = (email) => {
// //   return api.post("/api/auth/forgot-password", { email });
// // };

// export const sendOtp = (email) => {
//   return api.post("/api/auth/forgot-password", {
//     email: email,   // MUST be object
//   });
// };

// // Verify OTP + Reset Password
// export const resetPasswordWithOtp = (data) => {
//   return api.post("/api/auth/reset-password", data);
// };



import api from "./api";

// STEP 1: request OTP (forgot password)
export const requestPasswordOtp = (email) => {
  return api.post("/api/auth/forgot-password", { email });
};

// STEP 2: reset password (after OTP/token)
export const sendOtp = (data) => {
  return api.post("/api/auth/reset-password", data);
};