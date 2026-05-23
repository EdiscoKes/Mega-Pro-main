// // import React, { useState } from "react";
// // import { sendOtp } from "../../api/authApi";
// // import styled from "styled-components";
// // import { useNavigate } from "react-router-dom";

// // const Container = styled.div`
// //   height: 100vh;
// //   display: grid;
// //   place-items: center;
// //   background: #f5f7fb;
// // `;

// // const Card = styled.div`
// //   width: 380px;
// //   background: white;
// //   padding: 30px;
// //   border-radius: 16px;
// //   box-shadow: 0 10px 30px rgba(0,0,0,0.08);

// //   h2 {
// //     margin-bottom: 5px;
// //   }

// //   p {
// //     color: #666;
// //     margin-bottom: 20px;
// //   }

// //   input {
// //     width: 100%;
// //     padding: 12px;
// //     margin-bottom: 15px;
// //     border-radius: 10px;
// //     border: 1px solid #ddd;
// //   }

// //   button {
// //     width: 100%;
// //     padding: 12px;
// //     background: #3498db;
// //     border: none;
// //     color: white;
// //     border-radius: 10px;
// //     cursor: pointer;
// //   }

// //   small {
// //     display: block;
// //     margin-top: 10px;
// //     color: green;
// //   }
// // `;

// // const ForgotPasswordOTP = () => {
// //   const [email, setEmail] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");
// //   const navigate = useNavigate();

// //   const handleSendOtp = async (e) => {
// //     e.preventDefault();

// //     try {
// //       setLoading(true);
// //       setMessage("");

// //       await sendOtp(email);

// //       setMessage("OTP sent to your email ✔");

// //       // move to OTP page
// //       setTimeout(() => {
// //         navigate("/verify-otp", { state: { email } });
// //       }, 1000);
// //     } catch (err) {
// //       setMessage(err.response?.data?.message || "Failed to send OTP");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <Container>
// //       <Card>
// //         <h2>Forgot Password</h2>
// //         <p>Enter your email to receive a verification code</p>

// //         <form onSubmit={handleSendOtp}>
// //           <input
// //             type="email"
// //             placeholder="Email address"
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //             required
// //           />

// //           <button disabled={loading}>
// //             {loading ? "Sending..." : "Send OTP"}
// //           </button>
// //         </form>

// //         {message && <small>{message}</small>}
// //       </Card>
// //     </Container>
// //   );
// // };

// // export default ForgotPasswordOTP;






// // import React, { useState } from "react";
// // import { resetPasswordWithOtp } from "../../api/authApi";
// // import { useNavigate } from "react-router-dom";
// // import styled from "styled-components";
// // import { useCountdown } from "./useCountdown";


// // import React, { useState } from "react";
// // import { requestPasswordOtp } from "../../api/authApi";
// // import { useNavigate } from "react-router-dom";
// // import styled from "styled-components";
// // import { useCountdown } from "./useCountdown";

// // const Container = styled.div`
// //   height: 100vh;
// //   display: grid;
// //   place-items: center;
// //   background: #f5f6fa;
// // `;

// // const Card = styled.div`
// //   width: 100%;
// //   max-width: 400px;
// //   background: white;
// //   padding: 2rem;
// //   border-radius: 12px;
// //   box-shadow: 0 10px 30px rgba(0,0,0,0.1);

// //   h2 {
// //     margin-bottom: 1rem;
// //   }

// //   input {
// //     width: 100%;
// //     padding: 12px;
// //     margin-bottom: 10px;
// //     border: 1px solid #ddd;
// //     border-radius: 8px;
// //   }

// //   button {
// //     width: 100%;
// //     padding: 12px;
// //     background: #3498db;
// //     color: white;
// //     border: none;
// //     border-radius: 8px;
// //     cursor: pointer;
// //   }

// //   .error {
// //     color: red;
// //     font-size: 14px;
// //     margin-bottom: 10px;
// //   }
// // `;

// // const ForgotPasswordOTP = () => {
// //   const [email, setEmail] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");

// //   const navigate = useNavigate();

// //   // ✅ TIMER HOOK ADDED HERE
// //   const { timeLeft, reset } = useCountdown(60);




// // const handleSubmit = async (e) => {
// //   e.preventDefault();

// //   try {
// //     setLoading(true);
// //     setMessage("");

// //     await requestPasswordOtp(email);

// //     reset(); // start timer

// //     navigate("/reset-password", { state: { email } });
// //   } catch (err) {
// //     setMessage(err?.response?.data?.message || "Error sending OTP");
// //   } finally {
// //     setLoading(false);
// //   }
// // };


// // //   const handleResend = async () => {
// // //     if (timeLeft > 0) return;

// // //     try {
// // //       setLoading(true);

// // //       await resetPasswordWithOtp(email);

// // //       reset(); // restart timer
// // //       setMessage("OTP resent successfully");
// // //     } catch (err) {
// // //       setMessage("Failed to resend OTP");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };


// // const handleResend = async () => {
// //   if (timeLeft > 0) return;

// //   try {
// //     setLoading(true);

// //     await requestPasswordOtp(email); // FIXED

// //     reset();
// //     setMessage("OTP resent successfully");
// //   } catch (err) {
// //     setMessage("Failed to resend OTP");
// //   } finally {
// //     setLoading(false);
// //   }
// // };

// //   return (
// //     <Container>
// //       <Card>
// //         <h2>Forgot Password</h2>

// //         <form onSubmit={handleSubmit}>
// //           <input
// //             type="email"
// //             placeholder="Enter email"
// //             onChange={(e) => setEmail(e.target.value)}
// //           />

// //           {message && <p className="msg">{message}</p>}

// //           <button disabled={loading}>
// //             {loading ? "Sending..." : "Send OTP"}
// //           </button>
// //         </form>

// //         {/* ✅ RESEND SECTION WITH TIMER */}
// //         <div style={{ marginTop: "15px", textAlign: "center" }}>
// //           <button
// //             onClick={handleResend}
// //             disabled={timeLeft > 0 || loading}
// //           >
// //             {timeLeft > 0
// //               ? `Resend OTP in ${timeLeft}s`
// //               : "Resend OTP"}
// //           </button>
// //         </div>
// //       </Card>
// //     </Container>
// //   );
// // };

// // export default ForgotPasswordOTP;



// // src/pages/Auth/ForgotPasswordOTP.jsx
// import React, { useState } from "react";
// import { requestPasswordOtp } from "../../api/authApi";
// import { useNavigate, Link } from "react-router-dom";
// import styled, { keyframes } from "styled-components";
// import { useCountdown } from "./useCountdown";
// import { motion } from "framer-motion";

// /* ══════════════════════════════════════════
//    ANIMATIONS
// ══════════════════════════════════════════ */
// const floatBg = keyframes`
//   0%   { transform: translateY(0px) scale(1); }
//   50%  { transform: translateY(-18px) scale(1.04); }
//   100% { transform: translateY(0px) scale(1); }
// `;

// const shimmer = keyframes`
//   0%   { background-position: -200% center; }
//   100% { background-position:  200% center; }
// `;

// const spin = keyframes`to { transform: rotate(360deg); }`;

// const countdownPulse = keyframes`
//   0%, 100% { opacity: 1; transform: scale(1); }
//   50%       { opacity: 0.7; transform: scale(0.96); }
// `;

// /* ══════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════ */

// const PageWrap = styled.div`
//   inset: 0;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: linear-gradient(135deg, #0ea5e9 0%, #2563eb 50%, #4f46e5 100%);
//   padding: 24px 20px;
//   position: fixed;
//   overflow: hidden;

//   &::before, &::after {
//     content: '';
//     position: absolute;
//     border-radius: 50%;
//     opacity: 0.12;
//     animation: ${floatBg} 9s ease-in-out infinite;
//   }

//   &::before {
//     width: 460px; height: 460px;
//     background: #bfdbfe;
//     top: -120px; right: -80px;
//   }

//   &::after {
//     width: 320px; height: 320px;
//     background: #a5f3fc;
//     bottom: -90px; left: -70px;
//     animation-delay: -4.5s;
//   }
// `;

// const GlassCard = styled(motion.div)`
//   background: rgba(255, 255, 255, 0.97);
//   backdrop-filter: blur(20px);
//   border-radius: 28px;
//   padding: 48px 44px;
//   width: 100%;
//   max-width: 420px;
//   box-shadow:
//     0 32px 64px rgba(0, 0, 0, 0.18),
//     0 0 0 1px rgba(255, 255, 255, 0.4);
//   position: relative;
//   z-index: 1;

//   @media (max-width: 480px) {
//     padding: 36px 24px;
//     border-radius: 22px;
//   }
// `;

// const IconBox = styled.div`
//   width: 68px;
//   height: 68px;
//   border-radius: 20px;
//   background: linear-gradient(135deg, #0ea5e9, #2563eb);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   margin: 0 auto 20px;
//   box-shadow: 0 12px 28px rgba(14, 165, 233, 0.4);
//   font-size: 30px;
// `;

// const CardTitle = styled.h1`
//   font-size: 1.65rem;
//   font-weight: 800;
//   text-align: center;
//   margin: 0 0 8px;
//   background: linear-gradient(135deg, #0ea5e9, #2563eb, #4f46e5);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
//   background-size: 200% auto;
//   animation: ${shimmer} 4s linear infinite;
//   font-family: 'Sora', sans-serif;
// `;

// const CardSubtitle = styled.p`
//   text-align: center;
//   color: #64748b;
//   margin: 0 0 32px;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   line-height: 1.6;
// `;

// const FormGroup = styled.div`
//   position: relative;
//   margin-bottom: 22px;
// `;

// const FloatingInput = styled.input`
//   width: 100%;
//   padding: 16px 18px;
//   border: 2px solid #e2e8f0;
//   border-radius: 14px;
//   font-size: 14.5px;
//   background: #f8fafc;
//   color: #0f172a;
//   outline: none;
//   transition: all 0.25s ease;
//   box-sizing: border-box;
//   font-family: 'Sora', sans-serif;

//   &:focus {
//     border-color: #0ea5e9;
//     background: #fff;
//     box-shadow: 0 0 0 4px rgba(14, 165, 233, 0.12);
//   }

//   &::placeholder { color: transparent; }

//   &:not(:placeholder-shown) ~ label,
//   &:focus ~ label {
//     top: -10px;
//     left: 12px;
//     font-size: 11px;
//     color: #0ea5e9;
//     background: #fff;
//     padding: 0 6px;
//     font-weight: 600;
//   }
// `;

// const FloatingLabel = styled.label`
//   position: absolute;
//   left: 18px;
//   top: 16px;
//   font-size: 14px;
//   color: #94a3b8;
//   pointer-events: none;
//   transition: all 0.22s ease;
//   font-family: 'Sora', sans-serif;
// `;

// const SubmitBtn = styled(motion.button)`
//   width: 100%;
//   padding: 16px;
//   background: linear-gradient(135deg, #0ea5e9, #2563eb);
//   color: #fff;
//   border: none;
//   border-radius: 14px;
//   font-size: 15px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   box-shadow: 0 8px 24px rgba(14, 165, 233, 0.35);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;
//   transition: box-shadow 0.25s;

//   &:hover:not(:disabled) {
//     box-shadow: 0 12px 32px rgba(14, 165, 233, 0.45);
//   }

//   &:disabled { opacity: 0.65; cursor: not-allowed; }
// `;

// const Spinner = styled.div`
//   width: 16px;
//   height: 16px;
//   border: 2.5px solid rgba(255,255,255,0.4);
//   border-top-color: #fff;
//   border-radius: 50%;
//   animation: ${spin} 0.8s linear infinite;
// `;

// const ResendSection = styled.div`
//   margin-top: 20px;
//   text-align: center;
// `;

// const ResendBtn = styled.button`
//   padding: 11px 20px;
//   border-radius: 12px;
//   border: 2px solid ${({ $active }) => $active ? '#0ea5e9' : '#e2e8f0'};
//   background: ${({ $active }) => $active ? 'rgba(14,165,233,0.08)' : 'transparent'};
//   color: ${({ $active }) => $active ? '#0ea5e9' : '#94a3b8'};
//   font-size: 13.5px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: ${({ $active }) => $active ? 'pointer' : 'default'};
//   transition: all 0.25s;
//   width: 100%;

//   &:hover:not(:disabled) {
//     background: rgba(14,165,233,0.14);
//   }
// `;

// const CountdownRing = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 6px;
//   color: #64748b;
//   font-size: 12.5px;
//   font-family: 'JetBrains Mono', monospace;
//   margin-bottom: 10px;
//   animation: ${countdownPulse} 1s ease-in-out infinite;
// `;

// const MessageBox = styled(motion.div)`
//   margin-top: 16px;
//   padding: 13px 16px;
//   border-radius: 12px;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   text-align: center;
//   background: ${({ $type }) => $type === 'error' ? '#fee2e2' : $type === 'success' ? '#dcfce7' : '#eff6ff'};
//   color: ${({ $type }) => $type === 'error' ? '#dc2626' : $type === 'success' ? '#16a34a' : '#1d4ed8'};
//   border: 1px solid ${({ $type }) => $type === 'error' ? '#fecaca' : $type === 'success' ? '#bbf7d0' : '#bfdbfe'};
// `;

// const BackLink = styled.div`
//   text-align: center;
//   margin-top: 20px;

//   a {
//     font-size: 13.5px;
//     color: #64748b;
//     text-decoration: none;
//     font-family: 'Sora', sans-serif;
//     font-weight: 600;
//     transition: color 0.2s;

//     &:hover { color: #0ea5e9; }
//   }
// `;

// /* ══════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════ */
// const ForgotPasswordOTP = () => {
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState(null);
//   const [otpSent, setOtpSent] = useState(false);
//   const navigate = useNavigate();
//   const { timeLeft, reset } = useCountdown(60);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       setLoading(true);
//       setMessage(null);
//       await requestPasswordOtp(email);
//       reset();
//       setOtpSent(true);
//       setMessage({ text: "OTP sent! Check your email inbox.", type: "success" });
//       setTimeout(() => navigate("/reset-password", { state: { email } }), 1800);
//     } catch (err) {
//       setMessage({ text: err?.response?.data?.message || "Failed to send OTP. Try again.", type: "error" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResend = async () => {
//     if (timeLeft > 0 || loading) return;
//     try {
//       setLoading(true);
//       await requestPasswordOtp(email);
//       reset();
//       setMessage({ text: "OTP resent successfully!", type: "success" });
//     } catch (err) {
//       setMessage({ text: "Failed to resend OTP.", type: "error" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <PageWrap>
//       <GlassCard
//         initial={{ opacity: 0, y: 28, scale: 0.96 }}
//         animate={{ opacity: 1, y: 0, scale: 1 }}
//         transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//       >
//         <IconBox>🔑</IconBox>
//         <CardTitle>Forgot Password</CardTitle>
//         <CardSubtitle>
//           Enter your registered email and we'll send you a one-time password to reset your account.
//         </CardSubtitle>

//         <form onSubmit={handleSubmit}>
//           <FormGroup>
//             <FloatingInput
//               type="email"
//               id="forgot-email"
//               placeholder=" "
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               autoComplete="email"
//             />
//             <FloatingLabel htmlFor="forgot-email">Email Address</FloatingLabel>
//           </FormGroup>

//           <SubmitBtn
//             type="submit"
//             disabled={loading}
//             whileHover={{ scale: loading ? 1 : 1.02 }}
//             whileTap={{ scale: loading ? 1 : 0.97 }}
//           >
//             {loading ? <><Spinner /> Sending OTP…</> : "Send OTP"}
//           </SubmitBtn>
//         </form>

//         {otpSent && (
//           <ResendSection>
//             {timeLeft > 0 && (
//               <CountdownRing>
//                 ⏱ Resend available in {timeLeft}s
//               </CountdownRing>
//             )}
//             <ResendBtn
//               onClick={handleResend}
//               disabled={timeLeft > 0 || loading}
//               $active={timeLeft === 0 && !loading}
//             >
//               {timeLeft > 0 ? `Resend OTP (${timeLeft}s)` : "Resend OTP"}
//             </ResendBtn>
//           </ResendSection>
//         )}

//         {message && (
//           <MessageBox
//             $type={message.type}
//             initial={{ opacity: 0, y: -8 }}
//             animate={{ opacity: 1, y: 0 }}
//           >
//             {message.text}
//           </MessageBox>
//         )}

//         <BackLink>
//           <Link to="/login">← Back to Sign In</Link>
//         </BackLink>
//       </GlassCard>
//     </PageWrap>
//   );
// };

// export default ForgotPasswordOTP;


// src/pages/Auth/ForgotPasswordOTP.jsx
import React, { useState } from "react";
import { requestPasswordOtp } from "../../api/authApi";
import { useNavigate, Link } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { useCountdown } from "./useCountdown";
import { motion } from "framer-motion";

/* ══════════════════════════════════════════
   ANIMATIONS
══════════════════════════════════════════ */
const floatBg = keyframes`
  0%   { transform: translateY(0px) scale(1); }
  50%  { transform: translateY(-18px) scale(1.04); }
  100% { transform: translateY(0px) scale(1); }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
`;

const spin = keyframes`to { transform: rotate(360deg); }`;

const countdownPulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.7; transform: scale(0.96); }
`;

/* ══════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════ */

const PageWrap = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0ea5e9 0%, #2563eb 50%, #4f46e5 100%);
  padding: 24px 20px;
  position: fixed;
  inset:0;
  overflow: hidden;

  &::before, &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    opacity: 0.12;
    animation: ${floatBg} 9s ease-in-out infinite;
  }

  &::before {
    width: 460px; height: 460px;
    background: #bfdbfe;
    top: -120px; right: -80px;
  }

  &::after {
    width: 320px; height: 320px;
    background: #a5f3fc;
    bottom: -90px; left: -70px;
    animation-delay: -4.5s;
  }
`;

const GlassCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.97);
  backdrop-filter: blur(20px);
  border-radius: 28px;
  padding: 48px 44px;
  width: 100%;
  max-width: 420px;
  box-shadow:
    0 32px 64px rgba(0, 0, 0, 0.18),
    0 0 0 1px rgba(255, 255, 255, 0.4);
  position: relative;
  z-index: 1;

  @media (max-width: 480px) {
    padding: 36px 24px;
    border-radius: 22px;
  }
`;

const IconBox = styled.div`
  width: 68px;
  height: 68px;
  border-radius: 20px;
  background: linear-gradient(135deg, #0ea5e9, #2563eb);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  box-shadow: 0 12px 28px rgba(14, 165, 233, 0.4);
  font-size: 30px;
`;

const CardTitle = styled.h1`
  font-size: 1.65rem;
  font-weight: 800;
  text-align: center;
  margin: 0 0 8px;
  background: linear-gradient(135deg, #0ea5e9, #2563eb, #4f46e5);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% auto;
  animation: ${shimmer} 4s linear infinite;
  font-family: 'Sora', sans-serif;
`;

const CardSubtitle = styled.p`
  text-align: center;
  color: #64748b;
  margin: 0 0 32px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  line-height: 1.6;
`;

const FormGroup = styled.div`
  position: relative;
  margin-bottom: 22px;
`;

const FloatingInput = styled.input`
  width: 100%;
  padding: 16px 18px;
  border: 2px solid #e2e8f0;
  border-radius: 14px;
  font-size: 14.5px;
  background: #f8fafc;
  color: #0f172a;
  outline: none;
  transition: all 0.25s ease;
  box-sizing: border-box;
  font-family: 'Sora', sans-serif;

  &:focus {
    border-color: #0ea5e9;
    background: #fff;
    box-shadow: 0 0 0 4px rgba(14, 165, 233, 0.12);
  }

  &::placeholder { color: transparent; }

  &:not(:placeholder-shown) ~ label,
  &:focus ~ label {
    top: -10px;
    left: 12px;
    font-size: 11px;
    color: #0ea5e9;
    background: #fff;
    padding: 0 6px;
    font-weight: 600;
  }
`;

const FloatingLabel = styled.label`
  position: absolute;
  left: 18px;
  top: 16px;
  font-size: 14px;
  color: #94a3b8;
  pointer-events: none;
  transition: all 0.22s ease;
  font-family: 'Sora', sans-serif;
`;

const SubmitBtn = styled(motion.button)`
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #0ea5e9, #2563eb);
  color: #fff;
  border: none;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(14, 165, 233, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: box-shadow 0.25s;

  &:hover:not(:disabled) {
    box-shadow: 0 12px 32px rgba(14, 165, 233, 0.45);
  }

  &:disabled { opacity: 0.65; cursor: not-allowed; }
`;

const Spinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2.5px solid rgba(255,255,255,0.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

const ResendSection = styled.div`
  margin-top: 20px;
  text-align: center;
`;

const ResendBtn = styled.button`
  padding: 11px 20px;
  border-radius: 12px;
  border: 2px solid ${({ $active }) => $active ? '#0ea5e9' : '#e2e8f0'};
  background: ${({ $active }) => $active ? 'rgba(14,165,233,0.08)' : 'transparent'};
  color: ${({ $active }) => $active ? '#0ea5e9' : '#94a3b8'};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: ${({ $active }) => $active ? 'pointer' : 'default'};
  transition: all 0.25s;
  width: 100%;

  &:hover:not(:disabled) {
    background: rgba(14,165,233,0.14);
  }
`;

const CountdownRing = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #64748b;
  font-size: 12.5px;
  font-family: 'JetBrains Mono', monospace;
  margin-bottom: 10px;
  animation: ${countdownPulse} 1s ease-in-out infinite;
`;

const MessageBox = styled(motion.div)`
  margin-top: 16px;
  padding: 13px 16px;
  border-radius: 12px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  text-align: center;
  background: ${({ $type }) => $type === 'error' ? '#fee2e2' : $type === 'success' ? '#dcfce7' : '#eff6ff'};
  color: ${({ $type }) => $type === 'error' ? '#dc2626' : $type === 'success' ? '#16a34a' : '#1d4ed8'};
  border: 1px solid ${({ $type }) => $type === 'error' ? '#fecaca' : $type === 'success' ? '#bbf7d0' : '#bfdbfe'};
`;

const BackLink = styled.div`
  text-align: center;
  margin-top: 20px;

  a {
    font-size: 13.5px;
    color: #64748b;
    text-decoration: none;
    font-family: 'Sora', sans-serif;
    font-weight: 600;
    transition: color 0.2s;

    &:hover { color: #0ea5e9; }
  }
`;

/* ══════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════ */
const ForgotPasswordOTP = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const navigate = useNavigate();
  const { timeLeft, reset } = useCountdown(60);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setMessage(null);
      await requestPasswordOtp(email);
      reset();
      setOtpSent(true);
      setMessage({ text: "OTP sent! Check your email inbox.", type: "success" });
      setTimeout(() => navigate("/reset-password", { state: { email } }), 1800);
    } catch (err) {
      setMessage({ text: err?.response?.data?.message || "Failed to send OTP. Try again.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timeLeft > 0 || loading) return;
    try {
      setLoading(true);
      await requestPasswordOtp(email);
      reset();
      setMessage({ text: "OTP resent successfully!", type: "success" });
    } catch (err) {
      setMessage({ text: "Failed to resend OTP.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrap>
      <GlassCard
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <IconBox>🔑</IconBox>
        <CardTitle>Forgot Password</CardTitle>
        <CardSubtitle>
          Enter your registered email and we'll send you a one-time password to reset your account.
        </CardSubtitle>

        <form onSubmit={handleSubmit}>
          <FormGroup>
            <FloatingInput
              type="email"
              id="forgot-email"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <FloatingLabel htmlFor="forgot-email">Email Address</FloatingLabel>
          </FormGroup>

          <SubmitBtn
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.97 }}
          >
            {loading ? <><Spinner /> Sending OTP…</> : "Send OTP"}
          </SubmitBtn>
        </form>

        {otpSent && (
          <ResendSection>
            {timeLeft > 0 && (
              <CountdownRing>
                ⏱ Resend available in {timeLeft}s
              </CountdownRing>
            )}
            <ResendBtn
              onClick={handleResend}
              disabled={timeLeft > 0 || loading}
              $active={timeLeft === 0 && !loading}
            >
              {timeLeft > 0 ? `Resend OTP (${timeLeft}s)` : "Resend OTP"}
            </ResendBtn>
          </ResendSection>
        )}

        {message && (
          <MessageBox
            $type={message.type}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {message.text}
          </MessageBox>
        )}

        <BackLink>
          <Link to="/login">← Back to Sign In</Link>
        </BackLink>
      </GlassCard>
    </PageWrap>
  );
};

export default ForgotPasswordOTP;