


// // src/pages/Auth/Login.jsx
// import React, { useState, useContext, useEffect } from "react";
// import styled, { keyframes } from "styled-components";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { useTheme } from "styled-components";
// import { AuthContext } from "./AuthContext.jsx";
// import { useToast } from "../../components/Global/Toast.jsx";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// import schoolBadge from "../../assets/lincoln.webp";

// /* =========================
//    BACKGROUND ANIMATION
// ========================= */

// const floatBg = keyframes`
//   0% { transform: translateY(0px) scale(1); }
//   50% { transform: translateY(-30px) scale(1.05); }
//   100% { transform: translateY(0px) scale(1); }
// `;

// /* =========================
//    PAGE WRAP (MODERN BACKGROUND)
// ========================= */

// const PageWrap = styled.div`
//   position: fixed;
//   inset: 0;
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   background: linear-gradient(
//     135deg,
//     ${({ theme }) => theme.background},
//     ${({ theme }) => theme.backgroundAlt}
//   );

//   overflow: hidden;
//   padding: 20px;

//   &::before,
//   &::after {
//     content: "";
//     position: absolute;
//     border-radius: 50%;
//     opacity: 0.15;
//     filter: blur(45px);
//     animation: ${floatBg} 12s ease-in-out infinite;
//   }

//   &::before {
//     width: 420px;
//     height: 420px;
//     background: ${({ theme }) => theme.primary};
//     top: -120px;
//     left: -120px;
//   }

//   &::after {
//     width: 380px;
//     height: 380px;
//     background: ${({ theme }) => theme.primary2 || "#7c3aed"};
//     bottom: -120px;
//     right: -120px;
//     animation-delay: -4s;
//   }
// `;

// /* =========================
//    GLASS CARD
// ========================= */

// const GlassCard = styled(motion.div)`
//   width: 100%;
//   max-width: 460px;

//   background: rgba(255, 255, 255, 0.06);
//   backdrop-filter: blur(18px);
//   -webkit-backdrop-filter: blur(18px);

//   border: 1px solid rgba(255, 255, 255, 0.12);
//   border-radius: 28px;

//   padding: 48px 40px;

//   box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);

//   position: relative;
//   z-index: 2;

//   @media (max-width: 480px) {
//     padding: 30px 22px;
//   }
// `;

// const FormGlow = styled.div`
//   position: absolute;
//   inset: 0;
//   border-radius: 28px;
//   background: radial-gradient(
//     circle at top,
//     ${({ theme }) => theme.primary}20,
//     transparent 60%
//   );
//   z-index: -1;
// `;

// /* =========================
//    HEADER
// ========================= */

// const SchoolHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 14px;
//   margin-bottom: 24px;
// `;

// const SchoolLogo = styled.div`
//    width: 70px;
//   height: 70px;
//   border-radius: 14px;
//   overflow: hidden;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 2px solid ${({ theme }) => theme.border};
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//   }
// `;

// const SchoolName = styled.div`
//   font-size: 1.2rem;
//   font-weight: 800;
//   color: ${({ theme }) => theme.text};
//   line-height: 1.2;
// `;

// /* =========================
//    TITLE
// ========================= */

// const CardTitle = styled.h1`
//   font-size: 1.7rem;
//   font-weight: 800;
//   text-align: center;
//   margin-bottom: 6px;
// `;

// const CardSubtitle = styled.p`
//   text-align: center;
//   font-size: 14px;
//   color: ${({ theme }) => theme.muted};
//   margin-bottom: 28px;
// `;

// /* =========================
//    FORM FIX (FLOATING LABEL)
// ========================= */

// const FormGroup = styled.div`
//   position: relative;
//   margin-bottom: 22px;
// `;

// // const FloatingInput = styled.input`
// //   width: 100%;
// //   padding: 18px 48px 18px 18px;

// //   border-radius: 14px;
// //   border: 2px solid ${({ theme }) => theme.border};

// //   background: ${({ theme }) => theme.surface};
// //   color: ${({ theme }) => theme.text};

// //   font-size: 15px;
// //   outline: none;

// //   transition: all 0.25s;

// //   &:focus {
// //     border-color: ${({ theme }) => theme.primary};
// //     box-shadow: 0 0 0 4px ${({ theme }) => theme.primary}25;
// //   }

// //   &:focus + label,
// //   &:not(:placeholder-shown) + label {
// //     top: 6px;
// //     font-size: 12px;
// //     color: ${({ theme }) => theme.primary};
// //     background: ${({ theme }) => theme.surface};
// //     padding: 0 6px;
// //   }
// // `;
// const FloatingInput = styled.input`
//   width: 100%;
//   padding: 22px 48px 10px 18px;   /* ← top padding larger, bottom smaller */

//   border-radius: 14px;
//   border: 2px solid ${({ theme }) => theme.border};

//   background: ${({ theme }) => theme.surface};
//   color: ${({ theme }) => theme.text};

//   font-size: 15px;
//   outline: none;

//   transition: all 0.25s;

//   &:focus {
//     border-color: ${({ theme }) => theme.primary};
//     box-shadow: 0 0 0 4px ${({ theme }) => theme.primary}25;
//   }

//   &:focus + label,
//   &:not(:placeholder-shown) + label {
//     top: 8px;                      /* ← floats to top area, not mid */
//     transform: translateY(0);
//     font-size: 11px;
//     color: ${({ theme }) => theme.primary};
//   }
// `;

// // const FloatingLabel = styled.label`
// //   position: absolute;
// //   left: 14px;
// //   top: 16px;
// //   font-size: 14px;
// //   color: ${({ theme }) => theme.muted};
// //   pointer-events: none;
// //   transition: 0.2s ease;
// // `;
// const FloatingLabel = styled.label`
//   position: absolute;
//   left: 18px;
//   top: 50%;
//   transform: translateY(-50%);    /* ← centers it initially */
//   font-size: 14px;
//   color: ${({ theme }) => theme.muted};
//   pointer-events: none;
//   transition: top 0.2s ease, font-size 0.2s ease, color 0.2s ease, transform 0.2s ease;
//   line-height: 1;
// `;
// /* =========================
//    PASSWORD TOGGLE
// ========================= */

// const EyeBtn = styled.button`
//   position: absolute;
//   right: 14px;
//   top: 50%;
//   transform: translateY(-50%);
//   background: none;
//   border: none;
//   cursor: pointer;
//   color: ${({ theme }) => theme.muted};

//   &:hover {
//     color: ${({ theme }) => theme.primary};
//   }
// `;

// /* =========================
//    BUTTON
// ========================= */

// const SubmitBtn = styled(motion.button)`
//   width: 100%;
//   padding: 16px;

//   border: none;
//   border-radius: 14px;

//   background: linear-gradient(
//     135deg,
//     ${({ theme }) => theme.primary},
//     ${({ theme }) => theme.primary2 || "#7c3aed"}
//   );

//   color: white;
//   font-weight: 700;

//   cursor: pointer;
//   margin-top: 10px;
// `;

// /* =========================
//    LINKS
// ========================= */

// const LinksRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   margin-top: 22px;
//   font-size: 14px;

//   a {
//     color: ${({ theme }) => theme.primary};
//     text-decoration: none;

//     &:hover {
//       text-decoration: underline;
//     }
//   }
// `;

// /* =========================
//    COMPONENT
// ========================= */

// const Login = () => {
//   const { login } = useContext(AuthContext);
//   const { addToast } = useToast();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const year = new Date().getFullYear();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       await login(email, password);
//     } catch (err) {
//       addToast("Invalid credentials", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <PageWrap>
//       <GlassCard
//         initial={{ opacity: 0, y: 30, scale: 0.95 }}
//         animate={{ opacity: 1, y: 0, scale: 1 }}
//       >
//         <FormGlow />

//         {/* HEADER */}
//         <SchoolHeader>
//           <SchoolLogo><img
//             src={schoolBadge}  // put your image in public folder
//             alt="School Badge"
//           /> </SchoolLogo>
//           <SchoolName>
//             School Portal
//           </SchoolName>
//         </SchoolHeader>

//         <CardTitle>Welcome Back</CardTitle>
//         <CardSubtitle>Sign in to continue</CardSubtitle>

//         {/* FORM */}
//         <form onSubmit={handleLogin}>

//           <FormGroup>
//             <FloatingInput
//               type="email"
//               placeholder=" "
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <FloatingLabel>Email Address</FloatingLabel>
//           </FormGroup>

//           <FormGroup>
//             <FloatingInput
//               type={showPassword ? "text" : "password"}
//               placeholder=" "
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <FloatingLabel>Password</FloatingLabel>

//             <EyeBtn type="button" onClick={() => setShowPassword(!showPassword)}>
//               {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
//             </EyeBtn>
//           </FormGroup>

//           <SubmitBtn
//             type="submit"
//             disabled={loading}
//             whileTap={{ scale: 0.97 }}
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </SubmitBtn>
//         </form>

//         <LinksRow>
//           <Link to="/register">Create account</Link>
//           <Link to="/forgot-password">Forgot password?</Link>

//         </LinksRow>


//         <Footer>
//           © {year} KES Astute School Portal. All rights reserved.
//         </Footer>
//       </GlassCard>
//     </PageWrap>
//   );
// };

// const Footer = styled.div`
//   margin-top: 28px;
//   text-align: center;
//   font-size: 12px;
//   color: ${({ theme }) => theme.muted};
// `;

// export default Login;


// src/pages/Auth/Login.jsx
import React, { useState, useContext } from "react";
import styled, { keyframes, css } from "styled-components";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "./AuthContext.jsx";
import { useToast } from "../../components/Global/Toast.jsx";
import { FaEye, FaEyeSlash, FaWifi, FaUserSlash, FaLock, FaExclamationCircle } from "react-icons/fa";

import schoolBadge from "../../assets/lincoln.webp";

/* =========================
   BACKGROUND ANIMATION
========================= */

const floatBg = keyframes`
  0%   { transform: translateY(0px)   scale(1);    }
  50%  { transform: translateY(-30px) scale(1.05); }
  100% { transform: translateY(0px)   scale(1);    }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--primary-rgb), 0.4); }
  50%       { box-shadow: 0 0 0 8px rgba(var(--primary-rgb), 0);  }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0);   }
  20%       { transform: translateX(-6px); }
  40%       { transform: translateX(6px);  }
  60%       { transform: translateX(-4px); }
  80%       { transform: translateX(4px);  }
`;

/* =========================
   PAGE WRAP
========================= */

const PageWrap = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.background},
    ${({ theme }) => theme.backgroundAlt}
  );

  overflow: hidden;
  padding: 20px;

  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    opacity: 0.15;
    filter: blur(45px);
    animation: ${floatBg} 12s ease-in-out infinite;
  }

  &::before {
    width: 420px;
    height: 420px;
    background: ${({ theme }) => theme.primary};
    top: -120px;
    left: -120px;
  }

  &::after {
    width: 380px;
    height: 380px;
    background: ${({ theme }) => theme.primary2 || "#7c3aed"};
    bottom: -120px;
    right: -120px;
    animation-delay: -4s;
  }
`;

/* =========================
   GLASS CARD
========================= */

const GlassCard = styled(motion.div)`
  width: 100%;
  max-width: 460px;

  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);

  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 28px;

  padding: 48px 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);

  position: relative;
  z-index: 2;

  &.shake {
    animation: ${shake} 0.45s ease;
  }

  @media (max-width: 480px) {
    padding: 30px 22px;
  }
`;

const FormGlow = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 28px;
  background: radial-gradient(
    circle at top,
    ${({ theme }) => theme.primary}20,
    transparent 60%
  );
  z-index: -1;
`;

/* =========================
   SCHOOL LOGO — polished badge
========================= */

const SchoolHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 24px;
`;

const LogoBadge = styled.div`
  position: relative;
  width: 68px;
  height: 68px;
  flex-shrink: 0;

  /* Outer ring with gradient border */
  &::before {
    content: "";
    position: absolute;
    inset: -3px;
    border-radius: 18px;
    background: linear-gradient(
      145deg,
      ${({ theme }) => theme.primary},
      ${({ theme }) => theme.primary2 || "#7c3aed"}
    );
    z-index: 0;
  }

  /* Inner white/surface layer so the gradient only shows as a border */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 16px;
    background: ${({ theme }) => theme.backgroundAlt || "#1e1e2e"};
    z-index: 1;
  }
`;

const LogoImg = styled.img`
  position: absolute;
  inset: 4px;
  width: calc(100% - 8px);
  height: calc(100% - 8px);
  border-radius: 13px;
  object-fit: cover;
  z-index: 2;
`;

/* Fallback initials shown when img fails to load */
const LogoFallback = styled.div`
  position: absolute;
  inset: 4px;
  border-radius: 13px;
  background: linear-gradient(
    145deg,
    ${({ theme }) => theme.primary}33,
    ${({ theme }) => theme.primary2 || "#7c3aed"}33
  );
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 22px;
  color: ${({ theme }) => theme.primary};
  z-index: 2;
  letter-spacing: -1px;
`;

const SchoolInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const SchoolName = styled.div`
  font-size: 1.1rem;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  line-height: 1.2;
`;

const SchoolTagline = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.muted};
  margin-top: 2px;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

/* =========================
   TITLES
========================= */

const CardTitle = styled.h1`
  font-size: 1.7rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 6px;
  color: ${({ theme }) => theme.text};
`;

const CardSubtitle = styled.p`
  text-align: center;
  font-size: 14px;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 28px;
`;

/* =========================
   ERROR BANNER
========================= */

const errorVariants = {
  network: { bg: "#ff6b35", icon: FaWifi, label: "Network Error" },
  not_found: { bg: "#e53e3e", icon: FaUserSlash, label: "Account Not Found" },
  wrong_pass: { bg: "#d69e2e", icon: FaLock, label: "Wrong Password" },
  server: { bg: "#805ad5", icon: FaExclamationCircle, label: "Server Error" },
  generic: { bg: "#e53e3e", icon: FaExclamationCircle, label: "Login Failed" },

  inactive: { bg: "#e53e3e", icon: FaLock, label: "Disabled Account" },
  suspended: { bg: "#805ad5", icon: FaUserSlash, label: "Suspended Account" },
};

const ErrorBanner = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  margin-bottom: 18px;
  background: ${({ $color }) => $color}18;
  border: 1px solid ${({ $color }) => $color}55;
  color: ${({ $color }) => $color};
  font-size: 13.5px;
  line-height: 1.4;
`;

const ErrorIconWrap = styled.div`
  flex-shrink: 0;
  margin-top: 1px;
  font-size: 15px;
`;

const ErrorText = styled.div`
  flex: 1;
`;

const ErrorTitle = styled.div`
  font-weight: 700;
  margin-bottom: 2px;
`;

const ErrorMsg = styled.div`
  opacity: 0.85;
  font-size: 12.5px;
`;

/* =========================
   FORM FIELDS
========================= */

const FormGroup = styled.div`
  position: relative;
  margin-bottom: 22px;
`;

const FloatingInput = styled.input`
  width: 100%;
  padding: 22px 48px 10px 18px;
  border-radius: 14px;
  border: 2px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 15px;
  outline: none;
  transition: all 0.25s;
  box-sizing: border-box;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.primary}25;
  }

  &:focus + label,
  &:not(:placeholder-shown) + label {
    top: 8px;
    transform: translateY(0);
    font-size: 11px;
    color: ${({ theme }) => theme.primary};
  }
`;

const FloatingLabel = styled.label`
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  color: ${({ theme }) => theme.muted};
  pointer-events: none;
  transition: top 0.2s ease, font-size 0.2s ease, color 0.2s ease, transform 0.2s ease;
  line-height: 1;
`;

const EyeBtn = styled.button`
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;

  &:hover { color: ${({ theme }) => theme.primary}; }
`;

/* =========================
   SUBMIT BUTTON
========================= */

const SubmitBtn = styled(motion.button)`
  width: 100%;
  padding: 16px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.primary},
    ${({ theme }) => theme.primary2 || "#7c3aed"}
  );
  color: white;
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  margin-top: 10px;
  position: relative;
  overflow: hidden;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  /* shimmer sweep while loading */
  ${({ $loading }) => $loading && css`
    background-size: 200% auto;
    animation: ${shimmer} 1.4s linear infinite;
  `}
`;

const Spinner = styled(motion.span)`
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: #fff;
  border-radius: 50%;
  margin-right: 8px;
  vertical-align: middle;
`;

/* =========================
   LINKS & FOOTER
========================= */

const LinksRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 22px;
  font-size: 14px;

  a {
    color: ${({ theme }) => theme.primary};
    text-decoration: none;
    &:hover { text-decoration: underline; }
  }
`;

const Footer = styled.div`
  margin-top: 28px;
  text-align: center;
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
`;

/* =========================
   ERROR CLASSIFIER
========================= */

/**
 * Converts any thrown error into a structured { type, title, message } object.
 * Works with Axios, fetch-based, and Firebase errors.
 */
function classifyError(err) {
  // ── Network / no connection ──────────────────────────────────────────────
  if (
    !navigator.onLine ||
    err?.code === "ERR_NETWORK" ||
    err?.message?.toLowerCase().includes("network") ||
    err?.message?.toLowerCase().includes("failed to fetch") ||
    err?.message?.toLowerCase().includes("net::err")
  ) {
    return {
      type: "network",
      title: "No Internet Connection",
      message: "Please check your Wi-Fi or mobile data and try again.",
    };
  }

  const status = err?.response?.status;
  const serverMsg = (
    err?.response?.data?.message ||
    err?.response?.data?.error ||
    err?.message ||
    ""
  ).toLowerCase();

  // ── HTTP status codes ────────────────────────────────────────────────────
  if (status === 401) {
    // Some APIs distinguish wrong-password vs user-not-found in the body
    if (serverMsg.includes("user not found") || serverMsg.includes("no account") || serverMsg.includes("not registered")) {
      return {
        type: "not_found",
        title: "Account Not Found",
        message: "No account exists with this email address.",
      };
    }
    return {
      type: "wrong_pass",
      title: "Incorrect Password",
      message: "The password you entered is wrong. Please try again.",
    };
  }

  if (status === 404) {
    return {
      type: "not_found",
      title: "Account Not Found",
      message: "No account is registered with this email address.",
    };
  }

  if (status >= 500) {
    return {
      type: "server",
      title: "Server Error",
      message: "Something went wrong on our end. Please try again in a moment.",
    };
  }

  if (status === 429) {
    return {
      type: "server",
      title: "Too Many Attempts",
      message: "You've tried too many times. Please wait a few minutes.",
    };
  }

  // ── Firebase auth errors ─────────────────────────────────────────────────
  const firebaseCode = err?.code || "";
  if (firebaseCode === "auth/user-not-found") {
    return { type: "not_found", title: "Account Not Found", message: "No account is registered with this email." };
  }
  if (firebaseCode === "auth/wrong-password") {
    return { type: "wrong_pass", title: "Incorrect Password", message: "The password you entered is wrong." };
  }
  if (firebaseCode === "auth/network-request-failed") {
    return { type: "network", title: "No Internet Connection", message: "Check your connection and try again." };
  }
  if (firebaseCode === "auth/too-many-requests") {
    return { type: "server", title: "Too Many Attempts", message: "Account temporarily locked. Try again later." };
  }


  ////account status



  if (status === 403) {
    const msg = serverMsg;

    if (msg.includes("inactive")) {
      return {
        type: "not_found",
        title: "Account Disabled",
        message: "Your account has been deactivated. Contact admin.",
      };
    }

    if (msg.includes("suspended")) {
      return {
        type: "server",
        title: "Account Suspended",
        message: "Your account has been temporarily suspended.",
      };
    }

    return {
      type: "server",
      title: "Access Denied",
      message: "You are not allowed to log in.",
    };
  }


  if (status === 403) {
    const msg = serverMsg;

    if (msg.includes("inactive")) {
      return {
        type: "not_found",
        title: "Account Disabled",
        message: "Your account has been deactivated. Contact admin.",
      };
    }

    if (msg.includes("suspended")) {
      return {
        type: "server",
        title: "Account Suspended",
        message: "Your account has been temporarily suspended.",
      };
    }

    return {
      type: "server",
      title: "Access Denied",
      message: "You are not allowed to log in.",
    };
  }




  // ── Generic fallback ─────────────────────────────────────────────────────
  return {
    type: "generic",
    title: "Login Failed",
    message: serverMsg || "An unexpected error occurred. Please try again.",
  };
}

/* =========================
   COMPONENT
========================= */

const Login = () => {
  const { login } = useContext(AuthContext);
  const { addToast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);   // { type, title, message }
  const [shaking, setShaking] = useState(false);
  const [imgError, setImgError] = useState(false);

  const year = new Date().getFullYear();

  const triggerShake = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 500);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await login(email, password);
      // On success AuthContext will redirect; nothing to do here
    } catch (err) {
      const classified = classifyError(err);
      setError(classified);
      triggerShake();

      // Also fire a toast for quick visibility
      addToast(classified.title, "error");
    } finally {
      setLoading(false);
    }
  };

  const ErrorIcon = error ? errorVariants[error.type]?.icon : null;
  const errorColor = error ? errorVariants[error.type]?.bg : "#e53e3e";

  return (
    <PageWrap>
      <GlassCard
        className={shaking ? "shake" : ""}
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <FormGlow />

        {/* ── HEADER ── */}
        <SchoolHeader>
          <LogoBadge>
            {!imgError ? (
              <LogoImg
                src={schoolBadge}
                alt="School Badge"
                onError={() => setImgError(true)}
              />
            ) : (
              <LogoFallback>KES</LogoFallback>
            )}
          </LogoBadge>
          <SchoolInfo>
            <SchoolName>School Portal</SchoolName>
            <SchoolTagline>KES Astute</SchoolTagline>
          </SchoolInfo>
        </SchoolHeader>

        <CardTitle>Welcome Back</CardTitle>
        <CardSubtitle>Sign in to continue</CardSubtitle>

        {/* ── ERROR BANNER ── */}
        <AnimatePresence>
          {error && (
            <ErrorBanner
              $color={errorColor}
              key="error-banner"
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ErrorIconWrap>
                {ErrorIcon && <ErrorIcon />}
              </ErrorIconWrap>
              <ErrorText>
                <ErrorTitle>{error.title}</ErrorTitle>
                <ErrorMsg>{error.message}</ErrorMsg>
              </ErrorText>
            </ErrorBanner>
          )}
        </AnimatePresence>

        {/* ── FORM ── */}
        <form onSubmit={handleLogin}>
          <FormGroup>
            <FloatingInput
              type="email"
              placeholder=" "
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(null); }}
              required
            />
            <FloatingLabel>Email Address</FloatingLabel>
          </FormGroup>

          <FormGroup>
            <FloatingInput
              type={showPassword ? "text" : "password"}
              placeholder=" "
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(null); }}
              required
            />
            <FloatingLabel>Password</FloatingLabel>
            <EyeBtn type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </EyeBtn>
          </FormGroup>

          <SubmitBtn
            type="submit"
            disabled={loading}
            $loading={loading}
            whileTap={{ scale: loading ? 1 : 0.97 }}
          >
            {loading && (
              <Spinner
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              />
            )}
            {loading ? "Signing in…" : "Sign In"}
          </SubmitBtn>
        </form>

        <LinksRow>
          <Link to="/register">Create account</Link>
          <Link to="/forgot-password">Forgot password?</Link>
        </LinksRow>

        <Footer>© {year} KES Astute School Portal. All rights reserved.</Footer>
      </GlassCard>
    </PageWrap>
  );
};

export default Login;