




// // src/pages/Auth/Register.jsx
// import React, { useState, useContext } from "react";
// import styled, { keyframes } from "styled-components";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { useTheme } from "styled-components";
// import { AuthContext } from "./AuthContext.jsx";
// import api from "../../api/api";
// import { useToast } from "../../components/Global/Toast.jsx";

// import schoolBadge from "../../assets/lincoln.webp";

// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";

// import { FaEye, FaEyeSlash } from "react-icons/fa";

// /* =========================
//    ANIMATION
// ========================= */

// const floatBg = keyframes`
//   0%   { transform: translateY(0px) rotate(0deg); }
//   50%  { transform: translateY(-25px) rotate(3deg); }
//   100% { transform: translateY(0px) rotate(0deg); }
// `;

// /* =========================
//    PAGE WRAPPER (UNCHANGED BACKGROUND)
// ========================= */

// const PageWrap = styled.div`
//   position: fixed;
//   inset: 0;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: ${({ theme }) => theme.background};
//   padding: 20px;
//   overflow-x: hidden;
//   overflow-y: auto;

//   &::before,
//   &::after {
//     content: '';
//     position: absolute;
//     border-radius: 50%;
//     opacity: 0.08;
//     animation: ${floatBg} 14s ease-in-out infinite;
//   }

//   &::before {
//     width: 520px;
//     height: 520px;
//     background: ${({ theme }) => theme.primary};
//     top: -180px;
//     right: -120px;
//   }

//   &::after {
//     width: 380px;
//     height: 380px;
//     background: ${({ theme }) => theme.primary2 || "#a855f7"};
//     bottom: -140px;
//     left: -100px;
//     animation-delay: -6s;
//   }

//   @media (max-width: 600px) {
//     padding: 12px;
//     align-items: flex-start;
//   }
// `;

// /* =========================
//    CARD
// ========================= */

// const GlassCard = styled(motion.div)`
//   width: 100%;
//   max-width: 520px;
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 24px;
//   padding: 36px;
//   box-shadow: ${({ theme }) => theme.shadowStrong};
//   z-index: 2;

//   @media (max-width: 600px) {
//     padding: 22px;
//   }
// `;

// /* =========================
//    HEADER
// ========================= */

// const Title = styled.h2`
//   text-align: center;
//   font-size: 26px;
//   font-weight: 800;
// `;

// const Subtitle = styled.p`
//   text-align: center;
//   font-size: 13px;
//   color: ${({ theme }) => theme.muted};
//   margin-bottom: 4px;
// `;

// const SchoolName = styled.h3`
//   text-align: center;
//   font-size: 14px;
//   color: ${({ theme }) => theme.primary};
//   margin-bottom: 18px;
// `;

// /* =========================
//    INPUTS
// ========================= */

// const FormGroup = styled.div`
//   position: relative;
//   margin-bottom: 16px;
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   outline: none;
// `;

// /* =========================
//    PASSWORD
// ========================= */

// const PasswordWrap = styled.div`
//   position: relative;
// `;

// const EyeBtn = styled.button`
//   position: absolute;
//   right: 12px;
//   top: 50%;
//   transform: translateY(-50%);
//   background: none;
//   border: none;
//   cursor: pointer;
//   color: ${({ theme }) => theme.muted};
// `;

// /* =========================
//    BUTTON
// ========================= */

// const Button = styled(motion.button)`
//   width: 100%;
//   padding: 14px;
//   border: none;
//   border-radius: 12px;
//   background: ${({ theme }) => theme.primary};
//   color: white;
//   font-weight: 600;
//   cursor: pointer;
// `;

// const SchoolBadge = styled.div`
//   width: 60px;
//   height: 60px;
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

// const Header = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 14px;
//   margin-bottom: 18px;
// `;
// /* =========================
//    COMPONENT
// ========================= */

// const Register = () => {
//   const { register } = useContext(AuthContext);
//   const { addToast } = useToast();
//   const theme = useTheme();

//   const [showPass, setShowPass] = useState(false);
//   const [phone, setPhone] = useState("");
//   const year = new Date().getFullYear();

//   const [form, setForm] = useState({
//     first_name: "",
//     last_name: "",
//     email: "",
//     password_hash: "",
//     role: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await register({
//         ...form,
//         phone,
//       });

//       addToast("Account created successfully", "success");
//     } catch (err) {
//       addToast("Registration failed", "error");
//     }
//   };

//   return (
//     <PageWrap>
//       <GlassCard initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1 }}>

//         {/* HEADER */}
//         {/* <Title>Create Account</Title>
//         <SchoolName>School Management Portal</SchoolName>
//         <Subtitle>Join our school management system</Subtitle> */}


//         <Header>
//           {/* SCHOOL BADGE (STATIC IMAGE OR URL) */}
//           <SchoolBadge>
//             <img
//               src={schoolBadge}  // put your image in public folder
//               alt="School Badge"
//             />
//           </SchoolBadge>

//           {/* TEXT */}
//           <div>
//             <Title style={{ textAlign: "left", margin: 0 }}>
//               Create Account
//             </Title>

//             <SchoolName style={{ textAlign: "left", margin: 0 }}>
//               School Management Portal
//             </SchoolName>
//           </div>
//         </Header>

//         <Subtitle>Join our school management system</Subtitle>

//         {/* FORM */}
//         <form onSubmit={handleSubmit}>

//           <FormGroup>
//             <Input
//               name="first_name"
//               placeholder="First Name"
//               onChange={handleChange}
//               required
//             />
//           </FormGroup>

//           <FormGroup>
//             <Input
//               name="last_name"
//               placeholder="Last Name"
//               onChange={handleChange}
//               required
//             />
//           </FormGroup>

//           {/* EMAIL (FIXED - ADDED BACK PROPERLY) */}
//           <FormGroup>
//             <Input
//               name="email"
//               type="email"
//               placeholder="Email Address"
//               onChange={handleChange}
//               required
//             />
//           </FormGroup>

//           {/* PHONE */}
//           <FormGroup>
//             <PhoneInput
//               country={"gh"}
//               value={phone}
//               onChange={(value) => setPhone(value)}
//               inputStyle={{
//                 width: "100%",
//                 height: "48px",
//                 borderRadius: "12px",
//               }}
//             />
//           </FormGroup>

//           {/* PASSWORD */}
//           <FormGroup>
//             <PasswordWrap>
//               <Input
//                 type={showPass ? "text" : "password"}
//                 name="password_hash"
//                 placeholder="Password"
//                 onChange={handleChange}
//                 required
//               />
//               <EyeBtn type="button" onClick={() => setShowPass(!showPass)}>
//                 {showPass ? <FaEyeSlash /> : <FaEye />}
//               </EyeBtn>
//             </PasswordWrap>
//           </FormGroup>

//           {/* ROLE */}
//           <FormGroup>
//             <select
//               name="role"
//               onChange={handleChange}
//               required
//               style={{
//                 width: "100%",
//                 padding: "14px",
//                 borderRadius: "12px",
//                 border: `1px solid ${theme.border}`,
//                 background: theme.backgroundAlt,
//                 color: theme.text,
//               }}
//             >
//               <option value="">Select Role</option>
//               <option value="parent">Parent</option>
//               <option value="teacher">Teacher</option>
//               <option value="admin">Admin</option>
//             </select>
//           </FormGroup>

//           <Button whileTap={{ scale: 0.97 }}>
//             Create Account
//           </Button>
//         </form>

//         <p style={{ textAlign: "center", marginTop: 15 }}>
//           Already have account? <Link to="/login">Login</Link>
//         </p>

//         <Footer>
//           © {year} KES Astute School Portal. All rights reserved.
//         </Footer>

//       </GlassCard>
//     </PageWrap>
//   );
// };
// const Footer = styled.div`
//   margin-top: 30px;
//   padding-top: 16px;
//   border-top: 1px solid ${({ theme }) => theme.border};
//   text-align: center;
//   font-size: 12px;
//   color: ${({ theme }) => theme.muted};
//   opacity: 0.9;
// `;

// export default Register;


// src/pages/Auth/Register.jsx
import React, { useState, useContext } from "react";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "styled-components";
import { AuthContext } from "./AuthContext.jsx";
import api from "../../api/api";
import { useToast } from "../../components/Global/Toast.jsx";

import schoolBadge from "../../assets/lincoln.webp";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import { FaEye, FaEyeSlash } from "react-icons/fa";

/* =========================
   ANIMATION
========================= */

const floatBg = keyframes`
  0%   { transform: translateY(0px) rotate(0deg); }
  50%  { transform: translateY(-25px) rotate(3deg); }
  100% { transform: translateY(0px) rotate(0deg); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

/* =========================
   PAGE WRAPPER
========================= */

const PageWrap = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.background};
  padding: 20px;
  overflow-x: hidden;
  overflow-y: auto;

  &::before,
  &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    opacity: 0.08;
    animation: ${floatBg} 14s ease-in-out infinite;
  }

  &::before {
    width: 520px;
    height: 520px;
    background: ${({ theme }) => theme.primary};
    top: -180px;
    right: -120px;
  }

  &::after {
    width: 380px;
    height: 380px;
    background: ${({ theme }) => theme.primary2 || "#a855f7"};
    bottom: -140px;
    left: -100px;
    animation-delay: -6s;
  }

  @media (max-width: 600px) {
    padding: 12px;
    align-items: flex-start;
  }
`;

/* =========================
   CARD
========================= */

const GlassCard = styled(motion.div)`
  width: 100%;
  max-width: 520px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 24px;
  padding: 36px;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  z-index: 2;

  @media (max-width: 600px) {
    padding: 22px;
  }
`;

/* =========================
   HEADER
========================= */

const Title = styled.h2`
  text-align: center;
  font-size: 26px;
  font-weight: 800;
`;

const Subtitle = styled.p`
  text-align: center;
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 4px;
`;

const SchoolName = styled.h3`
  text-align: center;
  font-size: 14px;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 18px;
`;

/* =========================
   INPUTS
========================= */

const FormGroup = styled.div`
  position: relative;
  margin-bottom: 16px;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  outline: none;
`;

/* =========================
   PASSWORD
========================= */

const PasswordWrap = styled.div`
  position: relative;
`;

const EyeBtn = styled.button`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.muted};
`;

/* =========================
   BUTTON
========================= */

const Button = styled(motion.button)`
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 12px;
  background: ${({ theme }) => theme.primary};
  color: white;
  font-weight: 600;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? 0.75 : 1)};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: opacity 0.2s;
`;

const Spinner = styled.span`
  width: 18px;
  height: 18px;
  border: 2.5px solid rgba(255, 255, 255, 0.35);
  border-top-color: white;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
  flex-shrink: 0;
`;

const SchoolBadge = styled.div`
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

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 18px;
`;

const Footer = styled.div`
  margin-top: 30px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
  text-align: center;
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
  opacity: 0.9;
`;

/* =========================
   COMPONENT
========================= */

const Register = () => {
  const { register } = useContext(AuthContext);
  const { addToast } = useToast();
  const theme = useTheme();

  const [showPass, setShowPass] = useState(false);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const year = new Date().getFullYear();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password_hash: "",
    role: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register({
        ...form,
        phone,
      });

      addToast("Account created successfully", "success");
    } catch (err) {
      const message =
        err?.response?.data?.message || "Registration failed";
      addToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrap>
      <GlassCard initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1 }}>

        <Header>
          <SchoolBadge>
            <img src={schoolBadge} alt="School Badge" />
          </SchoolBadge>

          <div>
            <Title style={{ textAlign: "left", margin: 0 }}>
              Create Account
            </Title>
            <SchoolName style={{ textAlign: "left", margin: 0 }}>
              School Management Portal
            </SchoolName>
          </div>
        </Header>

        <Subtitle>Join our school management system</Subtitle>

        <form onSubmit={handleSubmit}>

          <FormGroup>
            <Input
              name="first_name"
              placeholder="First Name"
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Input
              name="last_name"
              placeholder="Last Name"
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Input
              name="email"
              type="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <PhoneInput
              country={"gh"}
              value={phone}
              onChange={(value) => setPhone(value)}
              inputStyle={{
                width: "100%",
                height: "48px",
                borderRadius: "12px",
              }}
            />
          </FormGroup>

          <FormGroup>
            <PasswordWrap>
              <Input
                type={showPass ? "text" : "password"}
                name="password_hash"
                placeholder="Password"
                onChange={handleChange}
                required
              />
              <EyeBtn type="button" onClick={() => setShowPass(!showPass)}>
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </EyeBtn>
            </PasswordWrap>
          </FormGroup>

          <FormGroup>
            <select
              name="role"
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "12px",
                border: `1px solid ${theme.border}`,
                background: theme.backgroundAlt,
                color: theme.text,
              }}
            >
              <option value="">Select Role</option>
              <option value="parent">Parent</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </FormGroup>

          {/* ✅ FIXED: added type="submit" so the form actually submits */}
          <Button type="submit" whileTap={{ scale: 0.97 }} disabled={loading}>
            {loading && <Spinner />}
            {loading ? "Creating Account..." : "Create Account"}
          </Button>

        </form>

        <p style={{ textAlign: "center", marginTop: 15 }}>
          Already have account? <Link to="/login">Login</Link>
        </p>

        <Footer>
          © {year} KES Astute School Portal. All rights reserved.
        </Footer>

      </GlassCard>
    </PageWrap>
  );
};

export default Register;