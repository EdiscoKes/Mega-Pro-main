


// src/pages/Auth/Login.jsx
import React, { useState, useContext, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "styled-components";
import { AuthContext } from "./AuthContext.jsx";
import { useToast } from "../../components/Global/Toast.jsx";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import schoolBadge from "../../assets/lincoln.webp";

/* =========================
   BACKGROUND ANIMATION
========================= */

const floatBg = keyframes`
  0% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-30px) scale(1.05); }
  100% { transform: translateY(0px) scale(1); }
`;

/* =========================
   PAGE WRAP (MODERN BACKGROUND)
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
   HEADER
========================= */

const SchoolHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 24px;
`;

const SchoolLogo = styled.div`
   width: 60px;
  height: 60px;
  border-radius: 14px;
  overflow: hidden;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 2px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const SchoolName = styled.div`
  font-size: 1.2rem;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  line-height: 1.2;
`;

/* =========================
   TITLE
========================= */

const CardTitle = styled.h1`
  font-size: 1.7rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 6px;
`;

const CardSubtitle = styled.p`
  text-align: center;
  font-size: 14px;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 28px;
`;

/* =========================
   FORM FIX (FLOATING LABEL)
========================= */

const FormGroup = styled.div`
  position: relative;
  margin-bottom: 22px;
`;

// const FloatingInput = styled.input`
//   width: 100%;
//   padding: 18px 48px 18px 18px;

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
//     top: 6px;
//     font-size: 12px;
//     color: ${({ theme }) => theme.primary};
//     background: ${({ theme }) => theme.surface};
//     padding: 0 6px;
//   }
// `;
const FloatingInput = styled.input`
  width: 100%;
  padding: 22px 48px 10px 18px;   /* ← top padding larger, bottom smaller */

  border-radius: 14px;
  border: 2px solid ${({ theme }) => theme.border};

  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};

  font-size: 15px;
  outline: none;

  transition: all 0.25s;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.primary}25;
  }

  &:focus + label,
  &:not(:placeholder-shown) + label {
    top: 8px;                      /* ← floats to top area, not mid */
    transform: translateY(0);
    font-size: 11px;
    color: ${({ theme }) => theme.primary};
  }
`;

// const FloatingLabel = styled.label`
//   position: absolute;
//   left: 14px;
//   top: 16px;
//   font-size: 14px;
//   color: ${({ theme }) => theme.muted};
//   pointer-events: none;
//   transition: 0.2s ease;
// `;
const FloatingLabel = styled.label`
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);    /* ← centers it initially */
  font-size: 14px;
  color: ${({ theme }) => theme.muted};
  pointer-events: none;
  transition: top 0.2s ease, font-size 0.2s ease, color 0.2s ease, transform 0.2s ease;
  line-height: 1;
`;
/* =========================
   PASSWORD TOGGLE
========================= */

const EyeBtn = styled.button`
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.muted};

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

/* =========================
   BUTTON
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

  cursor: pointer;
  margin-top: 10px;
`;

/* =========================
   LINKS
========================= */

const LinksRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 22px;
  font-size: 14px;

  a {
    color: ${({ theme }) => theme.primary};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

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

  const year = new Date().getFullYear();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
    } catch (err) {
      addToast("Invalid credentials", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrap>
      <GlassCard
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
      >
        <FormGlow />

        {/* HEADER */}
        <SchoolHeader>
          <SchoolLogo><img
            src={schoolBadge}  // put your image in public folder
            alt="School Badge"
          /> </SchoolLogo>
          <SchoolName>
            School Portal
          </SchoolName>
        </SchoolHeader>

        <CardTitle>Welcome Back</CardTitle>
        <CardSubtitle>Sign in to continue</CardSubtitle>

        {/* FORM */}
        <form onSubmit={handleLogin}>

          <FormGroup>
            <FloatingInput
              type="email"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <FloatingLabel>Email Address</FloatingLabel>
          </FormGroup>

          <FormGroup>
            <FloatingInput
              type={showPassword ? "text" : "password"}
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            whileTap={{ scale: 0.97 }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </SubmitBtn>
        </form>

        <LinksRow>
          <Link to="/register">Create account</Link>
          <Link to="/forgot-password">Forgot password?</Link>

        </LinksRow>


        <Footer>
          © {year} KES Astute School Portal. All rights reserved.
        </Footer>
      </GlassCard>
    </PageWrap>
  );
};

const Footer = styled.div`
  margin-top: 28px;
  text-align: center;
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
`;

export default Login;