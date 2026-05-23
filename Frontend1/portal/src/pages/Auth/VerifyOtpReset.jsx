// // import React, { useState } from "react";
// // import { useLocation, useNavigate } from "react-router-dom";
// // import { resetPasswordWithOtp } from "../../api/authApi";
// // import styled from "styled-components";



// // const Container = styled.div`
// //   height: 100vh;
// //   display: grid;
// //   place-items: center;
// //   background: #eef2f7;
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
// //     margin-bottom: 12px;
// //     border-radius: 10px;
// //     border: 1px solid #ddd;
// //   }

// //   button {
// //     width: 100%;
// //     padding: 12px;
// //     background: #2ecc71;
// //     border: none;
// //     color: white;
// //     border-radius: 10px;
// //     cursor: pointer;
// //   }

// //   small {
// //     display: block;
// //     margin-top: 10px;
// //     color: #2c3e50;
// //   }
// // `;
// // const VerifyOtpReset = () => {
// //   const { state } = useLocation();
// //   const email = state?.email;

// //   const navigate = useNavigate();

// //   const [otp, setOtp] = useState("");
// //   const [newPassword, setNewPassword] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");

// //   const handleReset = async (e) => {
// //     e.preventDefault();

// //     try {
// //       setLoading(true);

// //       await resetPasswordWithOtp({
// //         email,
// //         otp,
// //         newPassword,
// //       });

// //       setMessage("Password reset successful ✔");

// //       setTimeout(() => {
// //         navigate("/login");
// //       }, 1500);
// //     } catch (err) {
// //       setMessage(err.response?.data?.message || "Invalid OTP");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <Container>
// //       <Card>
// //         <h2>Verify OTP</h2>
// //         <p>Enter the code sent to your email</p>

// //         <form onSubmit={handleReset}>
// //           <input
// //             type="text"
// //             placeholder="6-digit OTP"
// //             value={otp}
// //             onChange={(e) => setOtp(e.target.value)}
// //           />

// //           <input
// //             type="password"
// //             placeholder="New password"
// //             value={newPassword}
// //             onChange={(e) => setNewPassword(e.target.value)}
// //           />

// //           <button disabled={loading}>
// //             {loading ? "Resetting..." : "Reset Password"}
// //           </button>
// //         </form>

// //         {message && <small>{message}</small>}
// //       </Card>
// //     </Container>
// //   );
// // };

// // export default VerifyOtpReset;




// import React, { useState } from "react";
// import { sendOtp } from "../../api/authApi";
// import { useLocation, useNavigate } from "react-router-dom";
// import styled from "styled-components";


// const Container = styled.div`
//   height: 100vh;
//   display: grid;
//   place-items: center;
//   background: #f5f6fa;
// `;

// const Card = styled.div`
//   width: 100%;
//   max-width: 400px;
//   background: white;
//   padding: 2rem;
//   border-radius: 12px;
//   box-shadow: 0 10px 30px rgba(0,0,0,0.1);

//   h2 {
//     margin-bottom: 1rem;
//   }

//   input {
//     width: 100%;
//     padding: 12px;
//     margin-bottom: 10px;
//     border: 1px solid #ddd;
//     border-radius: 8px;
//   }

//   button {
//     width: 100%;
//     padding: 12px;
//     background: #3498db;
//     color: white;
//     border: none;
//     border-radius: 8px;
//     cursor: pointer;
//   }

//   .error {
//     color: red;
//     font-size: 14px;
//     margin-bottom: 10px;
//   }
// `;


// const VerifyOtpReset = () => {
//   const { state } = useLocation();
//   const email = state?.email;

//   const [otp, setOtp] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirm, setConfirm] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (password !== confirm) {
//       return setMessage("Passwords do not match");
//     }

//     try {
//       setLoading(true);

//       await sendOtp({
//         email,
//         otp,
//         newPassword: password,
//       });

//       navigate("/login");
//     } catch (err) {
//       setMessage(err?.response?.data?.message || "Invalid OTP");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container>
//       <Card>
//         <h2>Verify OTP</h2>

//         <form onSubmit={handleSubmit}>
//           <input
//             placeholder="Enter OTP"
//             onChange={(e) => setOtp(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="New password"
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Confirm password"
//             onChange={(e) => setConfirm(e.target.value)}
//           />

//           {message && <p>{message}</p>}

//           <button disabled={loading}>
//             {loading ? "Resetting..." : "Reset Password"}
//           </button>
//         </form>
//       </Card>
//     </Container>
//   );
// };

// export default VerifyOtpReset;




// src/pages/Auth/VerifyOtpReset.jsx
import React, { useState, useRef } from "react";
import { sendOtp } from "../../api/authApi";
import { useLocation, useNavigate, Link } from "react-router-dom";
import styled, { keyframes } from "styled-components";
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

/* ══════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════ */

const PageWrap = styled.div`
  
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #059669 0%, #0d9488 50%, #0ea5e9 100%);
  padding: 24px 20px;
  position: fixed;
  inset: 0;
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
    background: #a7f3d0;
    top: -120px; right: -80px;
  }

  &::after {
    width: 300px; height: 300px;
    background: #bae6fd;
    bottom: -80px; left: -60px;
    animation-delay: -4.5s;
  }
`;

const GlassCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.97);
  backdrop-filter: blur(20px);
  border-radius: 28px;
  padding: 48px 44px;
  width: 100%;
  max-width: 440px;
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
  background: linear-gradient(135deg, #059669, #0d9488);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  box-shadow: 0 12px 28px rgba(5, 150, 105, 0.38);
  font-size: 30px;
`;

const CardTitle = styled.h1`
  font-size: 1.65rem;
  font-weight: 800;
  text-align: center;
  margin: 0 0 8px;
  background: linear-gradient(135deg, #059669, #0d9488, #0ea5e9);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% auto;
  animation: ${shimmer} 4s linear infinite;
  font-family: 'Sora', sans-serif;
`;

const CardSubtitle = styled.p`
  text-align: center;
  color: #64748b;
  margin: 0 0 28px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  line-height: 1.6;
`;

const EmailChip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(5, 150, 105, 0.1);
  color: #059669;
  border: 1px solid rgba(5, 150, 105, 0.2);
  border-radius: 999px;
  padding: 5px 14px;
  font-size: 12.5px;
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
  margin: 0 auto 24px;
  display: block;
  text-align: center;
  width: fit-content;
`;

/* OTP Input Row */
const OtpRow = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 24px;

  @media (max-width: 360px) { gap: 7px; }
`;

const OtpBox = styled.input`
  width: 48px;
  height: 56px;
  border-radius: 14px;
  border: 2px solid ${({ $filled }) => $filled ? '#059669' : '#e2e8f0'};
  background: ${({ $filled }) => $filled ? 'rgba(5,150,105,0.06)' : '#f8fafc'};
  color: #0f172a;
  font-size: 1.3rem;
  font-weight: 700;
  text-align: center;
  outline: none;
  transition: all 0.2s;
  font-family: 'Sora', sans-serif;

  &:focus {
    border-color: #059669;
    box-shadow: 0 0 0 4px rgba(5, 150, 105, 0.12);
    background: #fff;
  }

  @media (max-width: 360px) { width: 40px; height: 48px; font-size: 1.1rem; }
`;

const FormGroup = styled.div`
  position: relative;
  margin-bottom: 20px;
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
    border-color: #059669;
    background: #fff;
    box-shadow: 0 0 0 4px rgba(5, 150, 105, 0.1);
  }

  &::placeholder { color: transparent; }

  &:not(:placeholder-shown) ~ label,
  &:focus ~ label {
    top: -10px;
    left: 12px;
    font-size: 11px;
    color: #059669;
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

const SectionLabel = styled.p`
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #64748b;
  margin: 0 0 10px;
  text-align: center;
`;

const StrengthBar = styled.div`
  height: 4px;
  border-radius: 4px;
  background: #e2e8f0;
  margin-top: 8px;
  overflow: hidden;

  div {
    height: 100%;
    border-radius: 4px;
    transition: width 0.4s, background 0.4s;
    width: ${({ $strength }) =>
    $strength === 0 ? '0%' :
      $strength === 1 ? '25%' :
        $strength === 2 ? '50%' :
          $strength === 3 ? '75%' : '100%'};
    background: ${({ $strength }) =>
    $strength <= 1 ? '#ef4444' :
      $strength === 2 ? '#f59e0b' :
        $strength === 3 ? '#10b981' : '#059669'};
  }
`;

const SubmitBtn = styled(motion.button)`
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #059669, #0d9488);
  color: #fff;
  border: none;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(5, 150, 105, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;

  &:hover:not(:disabled) {
    box-shadow: 0 12px 32px rgba(5, 150, 105, 0.45);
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

const MessageBox = styled(motion.div)`
  margin-top: 16px;
  padding: 13px 16px;
  border-radius: 12px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  text-align: center;
  background: ${({ $type }) => $type === 'error' ? '#fee2e2' : '#dcfce7'};
  color: ${({ $type }) => $type === 'error' ? '#dc2626' : '#16a34a'};
  border: 1px solid ${({ $type }) => $type === 'error' ? '#fecaca' : '#bbf7d0'};
`;

const BackLink = styled.div`
  text-align: center;
  margin-top: 18px;

  a {
    font-size: 13.5px;
    color: #64748b;
    text-decoration: none;
    font-family: 'Sora', sans-serif;
    font-weight: 600;
    transition: color 0.2s;

    &:hover { color: #059669; }
  }
`;

/* ══════════════════════════════════════════
   PASSWORD STRENGTH HELPER
══════════════════════════════════════════ */
const getStrength = (pw) => {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
};

/* ══════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════ */
const VerifyOtpReset = () => {
  const { state } = useLocation();
  const email = state?.email || "";
  const navigate = useNavigate();

  // OTP split into 6 boxes
  const [otpParts, setOtpParts] = useState(["", "", "", "", "", ""]);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const inputRefs = useRef([]);

  const handleOtpChange = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otpParts];
    next[idx] = val;
    setOtpParts(next);
    if (val && idx < 5) inputRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !otpParts[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const otp = otpParts.join("");
  const strength = getStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setMessage({ text: "Passwords do not match.", type: "error" });
      return;
    }
    if (otp.length < 6) {
      setMessage({ text: "Please enter the complete 6-digit OTP.", type: "error" });
      return;
    }
    try {
      setLoading(true);
      setMessage(null);
      await sendOtp({ email, otp, newPassword: password });
      setMessage({ text: "Password reset successful! Redirecting…", type: "success" });
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setMessage({ text: err?.response?.data?.message || "Invalid OTP or request expired.", type: "error" });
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
        <IconBox>🔐</IconBox>
        <CardTitle>Reset Password</CardTitle>
        <CardSubtitle>Enter the OTP sent to your email and choose a new password.</CardSubtitle>

        {email && <EmailChip>📧 {email}</EmailChip>}

        <form onSubmit={handleSubmit}>
          <SectionLabel>Enter 6-digit OTP</SectionLabel>
          <OtpRow>
            {otpParts.map((val, idx) => (
              <OtpBox
                key={idx}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={val}
                $filled={!!val}
                onChange={(e) => handleOtpChange(idx, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                ref={(el) => (inputRefs.current[idx] = el)}
              />
            ))}
          </OtpRow>

          <FormGroup>
            <FloatingInput
              type="password"
              id="new-password"
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6"
            />
            <FloatingLabel htmlFor="new-password">New Password</FloatingLabel>
            {password && (
              <StrengthBar $strength={strength}>
                <div />
              </StrengthBar>
            )}
          </FormGroup>

          <FormGroup>
            <FloatingInput
              type="password"
              id="confirm-password"
              placeholder=" "
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
            <FloatingLabel htmlFor="confirm-password">Confirm New Password</FloatingLabel>
          </FormGroup>

          <SubmitBtn
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.97 }}
          >
            {loading ? <><Spinner /> Resetting…</> : "Reset Password"}
          </SubmitBtn>
        </form>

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
          <Link to="/forgot-password">← Request a new OTP</Link>
        </BackLink>
      </GlassCard>
    </PageWrap>
  );
};

export default VerifyOtpReset;