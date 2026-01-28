

import React, { useState, useContext } from "react";

import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext,AuthProvider } from "./AuthContext.jsx";
import api from "../../api/api";
import { motion } from "framer-motion";

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const Card = styled(motion.div)`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  padding: 48px 40px;
  border-radius: 24px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.3);
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  text-align: center;
  margin: 0 0 8px;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #64748b;
  margin-bottom: 32px;
  font-size: 14px;
`;

const FormGroup = styled.div`
  position: relative;
  margin-bottom: 24px;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 48px 14px 16px; /* Extra right padding for eye icon */
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: transparent;
  color: #1e293b;

  &:focus {
    outline: none;
    border-color: #4f46e5;
    box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
  }

  &::placeholder {
    color: transparent;
  }
`;

const Label = styled.label`
  position: absolute;
  left: 16px;
  top: 14px;
  font-size: 16px;
  color: #94a3b8;
  pointer-events: none;
  transition: all 0.2s ease;
  transform-origin: 0 50%;

  ${Input}:focus ~ &,
  ${Input}:not(:placeholder-shown) ~ & {
    top: -10px;
    left: 12px;
    font-size: 12px;
    color: #4f46e5;
    background: white;
    padding: 0 6px;
    font-weight: 500;
  }
`;

const SelectWrapper = styled.div`
  position: relative;

  select {
    appearance: none;
    width: 100%;
    padding: 14px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 12px;
    font-size: 16px;
    background: transparent;
    color: #1e293b;
    cursor: pointer;

    &:focus {
      outline: none;
      border-color: #4f46e5;
      box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
    }
  }

  &::after {
    content: "Down Arrow";
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: #64748b;
    font-size: 12px;
  }
`;

// Eye Icon Button
const EyeButton = styled.button`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  transition: color 0.2s ease;

  &:hover {
    color: #4f46e5;
  }

  &:focus {
    outline: 2px solid #4f46e5;
    outline-offset: 2px;
  }
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  padding: 14px;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
  transition: all 0.3s ease;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const AuthLinks = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  font-size: 14px;

  a {
    color: #4f46e5;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s ease;

    &:hover {
      color: #7c3aed;
      text-decoration: underline;
    }
  }
`;

const ErrorMessage = styled(motion.p)`
  background: #fee2e2;
  color: #dc2626;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  text-align: center;
  margin-top: 16px;
  border: 1px solid #fecaca;
`;

// Eye Icon SVG Components
const EyeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const EyeOffIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
    <line x1="1" y1="1" x2="23" y2="23"></line>
  </svg>
);

// Main Component
const Login = () => {

const [email, setEmail] = useState("");
  const [password_hash, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();


 const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    // Just call the context login
    await login(email, password_hash);

  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  } finally {
    setLoading(false);
  }
};
 




//   const handleLogin = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   setError("");

//   try {
//     // Send credentials to backend; backend sets JWT cookie
//     const res = await api.post("/api/users/login", { email, password_hash });
//     const { user } = res.data;

//     // Save only user info in context
//     login(user); // update AuthContext
//     console.log("Logged in user:", user);

//     // Automatic redirection based on role
//     navigate(`/${user.role}/dashboard`, { replace: true });

//   } catch (err) {
//     setError(err.response?.data?.message || "Login failed. Please try again.");
//   } finally {
//     setLoading(false);
//   }
// };




// const handleLogin = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   setError("");

//   try {
//     const res = await api.post("/api/users/login", { email, password_hash });
//     const { token, user } = res.data;

//     // Save to AuthContext
//     login(token, user);
//     console.log("Logged in user:", token, user);

//     // Automatic redirection based on role
//     navigate(`/${user.role}/dashboard`, { replace: true });

//   } catch (err) {
//     setError(err.response?.data?.message || "Login failed. Please try again.");
//   } finally {
//     setLoading(false);
//   }
// };




 return (
    <Container>
      <Card
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Title>School Login</Title>
        <Subtitle>Welcome back! Please login to your account.</Subtitle>

        <form onSubmit={handleLogin}>
          {/* Email */}
          <FormGroup>
            <Input
              type="email"
              id="email"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Label>Email Address</Label>
          </FormGroup>

          {/* Password */}
          <FormGroup>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder=" "
              value={password_hash}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Label>Password</Label>
            <EyeButton
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </EyeButton>
          </FormGroup>

       

          <SubmitButton
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? "Logging in..." : "Log In"}
          </SubmitButton>
        </form>

        <AuthLinks>
          <Link to="/register">Create a new account</Link>
          <Link to="/forgot-password">Forgot password?</Link>
        </AuthLinks>

        {error && (
          <ErrorMessage
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </ErrorMessage>
        )}
      </Card>
    </Container>
  );
};

export default Login;













//   return (
//     <Container>
//       <Card
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//       >
//         <Title>School Login</Title>
//         <Subtitle>Welcome back! Please login to your account.</Subtitle>

//         <form onSubmit={handleLogin}>
//           <FormGroup>
//             <Input
//               type="email"
//               id="email"
//               placeholder=" "
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <Label>Email Address</Label>
//           </FormGroup>

//           {/* Password Field with Eye Toggle */}
//           <FormGroup>
//             <Input
//               type={showPassword ? "text" : "password"}
//               placeholder=" "
//               value={password_hash}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <Label>Password</Label>
//             <EyeButton
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               aria-label={showPassword ? "Hide password" : "Show password"}
//               title={showPassword ? "Hide password" : "Show password"}
//             >
//               {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//             </EyeButton>
//           </FormGroup>

//           <FormGroup>
//             <SelectWrapper>
//               <select
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//                 required
//               >
//                 <option value="" disabled>
//                   Select your role
//                 </option>
//                 <option value="admin">Admin</option>
//                 <option value="teacher">Teacher</option>
//                 <option value="parent">Parent</option>
//               </select>
//               <Label
//                 style={{
//                   top: role ? "-10px" : "14px",
//                   left: role ? "12px" : "16px",
//                   fontSize: role ? "12px" : "16px",
//                   background: role ? "white" : "transparent",
//                   padding: role ? "0 6px" : "0",
//                   color: role ? "#4f46e5" : "#94a3b8",
//                   fontWeight: role ? "500" : "normal",
//                 }}
//               >
               
//               </Label>
//             </SelectWrapper>
//           </FormGroup>

//           <SubmitButton
//             type="submit" 
//             disabled={loading}
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//           >
//             {loading ? "Logging in..." : "Log In"}
//           </SubmitButton>
//         </form>

//         <AuthLinks>
//           <Link to="/register">Create a new account</Link>
//           <Link to="/forgot-password">Forgot password?</Link>
//         </AuthLinks>

//         {error && (
//           <ErrorMessage
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//           >
//             {error}
//           </ErrorMessage>
//         )}
//       </Card>
//     </Container>
//   );
// };

// export default Login;







