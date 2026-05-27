

// // import React, { useState, useContext, useEffect } from "react";

// // import styled from "styled-components";
// // import { Link, useNavigate } from "react-router-dom";
// // import { AuthContext,AuthProvider } from "./AuthContext.jsx";
// // import api from "../../api/api";
// // import { motion } from "framer-motion";

// // const Container = styled.div`
// //   min-height: 100vh;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
// //   padding: 20px;
// //   font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
// // `;

// // const Card = styled(motion.div)`
// //   background: rgba(255, 255, 255, 0.95);
// //   backdrop-filter: blur(12px);
// //   padding: 48px 40px;
// //   border-radius: 24px;
// //   width: 100%;
// //   max-width: 420px;
// //   box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
// //   border: 1px solid rgba(255, 255, 255, 0.3);
// // `;

// // const Title = styled.h1`
// //   font-size: 28px;
// //   font-weight: 700;
// //   text-align: center;
// //   margin: 0 0 8px;
// //   background: linear-gradient(90deg, #4f46e5, #7c3aed);
// //   -webkit-background-clip: text;
// //   -webkit-text-fill-color: transparent;
// // `;

// // const Subtitle = styled.p`
// //   text-align: center;
// //   color: #64748b;
// //   margin-bottom: 32px;
// //   font-size: 14px;
// // `;

// // const FormGroup = styled.div`
// //   position: relative;
// //   margin-bottom: 24px;
// // `;

// // const Input = styled.input`
// //   width: 100%;
// //   padding: 14px 48px 14px 16px; /* Extra right padding for eye icon */
// //   border: 2px solid #e2e8f0;
// //   border-radius: 12px;
// //   font-size: 16px;
// //   transition: all 0.3s ease;
// //   background: transparent;
// //   color: #1e293b;

// //   &:focus {
// //     outline: none;
// //     border-color: #4f46e5;
// //     box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
// //   }

// //   &::placeholder {
// //     color: transparent;
// //   }
// // `;

// // const Label = styled.label`
// //   position: absolute;
// //   left: 16px;
// //   top: 14px;
// //   font-size: 16px;
// //   color: #94a3b8;
// //   pointer-events: none;
// //   transition: all 0.2s ease;
// //   transform-origin: 0 50%;

// //   ${Input}:focus ~ &,
// //   ${Input}:not(:placeholder-shown) ~ & {
// //     top: -10px;
// //     left: 12px;
// //     font-size: 12px;
// //     color: #4f46e5;
// //     background: white;
// //     padding: 0 6px;
// //     font-weight: 500;
// //   }
// // `;

// // const SelectWrapper = styled.div`
// //   position: relative;

// //   select {
// //     appearance: none;
// //     width: 100%;
// //     padding: 14px 16px;
// //     border: 2px solid #e2e8f0;
// //     border-radius: 12px;
// //     font-size: 16px;
// //     background: transparent;
// //     color: #1e293b;
// //     cursor: pointer;

// //     &:focus {
// //       outline: none;
// //       border-color: #4f46e5;
// //       box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
// //     }
// //   }

// //   &::after {
// //     content: "Down Arrow";
// //     position: absolute;
// //     right: 16px;
// //     top: 50%;
// //     transform: translateY(-50%);
// //     pointer-events: none;
// //     color: #64748b;
// //     font-size: 12px;
// //   }
// // `;

// // // Eye Icon Button
// // const EyeButton = styled.button`
// //   position: absolute;
// //   right: 12px;
// //   top: 50%;
// //   transform: translateY(-50%);
// //   background: none;
// //   border: none;
// //   cursor: pointer;
// //   padding: 4px;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   color: #94a3b8;
// //   transition: color 0.2s ease;

// //   &:hover {
// //     color: #4f46e5;
// //   }

// //   &:focus {
// //     outline: 2px solid #4f46e5;
// //     outline-offset: 2px;
// //   }
// // `;

// // const SubmitButton = styled(motion.button)`
// //   width: 100%;
// //   padding: 14px;
// //   background: linear-gradient(90deg, #4f46e5, #7c3aed);
// //   color: white;
// //   border: none;
// //   border-radius: 12px;
// //   font-size: 16px;
// //   font-weight: 600;
// //   cursor: pointer;
// //   margin-top: 8px;
// //   transition: all 0.3s ease;

// //   &:disabled {
// //     opacity: 0.7;
// //     cursor: not-allowed;
// //   }
// // `;

// // const AuthLinks = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   margin-top: 20px;
// //   font-size: 14px;

// //   a {
// //     color: #4f46e5;
// //     text-decoration: none;
// //     font-weight: 500;
// //     transition: color 0.2s ease;

// //     &:hover {
// //       color: #7c3aed;
// //       text-decoration: underline;
// //     }
// //   }
// // `;

// // const ErrorMessage = styled(motion.p)`
// //   background: #fee2e2;
// //   color: #dc2626;
// //   padding: 12px;
// //   border-radius: 8px;
// //   font-size: 14px;
// //   text-align: center;
// //   margin-top: 16px;
// //   border: 1px solid #fecaca;
// // `;

// // // Eye Icon SVG Components
// // const EyeIcon = () => (
// //   <svg
// //     width="20"
// //     height="20"
// //     viewBox="0 0 24 24"
// //     fill="none"
// //     stroke="currentColor"
// //     strokeWidth="2"
// //     strokeLinecap="round"
// //     strokeLinejoin="round"
// //   >
// //     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
// //     <circle cx="12" cy="12" r="3"></circle>
// //   </svg>
// // );

// // const EyeOffIcon = () => (
// //   <svg
// //     width="20"
// //     height="20"
// //     viewBox="0 0 24 24"
// //     fill="none"
// //     stroke="currentColor"
// //     strokeWidth="2"
// //     strokeLinecap="round"
// //     strokeLinejoin="round"
// //   >
// //     <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
// //     <line x1="1" y1="1" x2="23" y2="23"></line>
// //   </svg>
// // );



// // const Login = () => {
// //   const [email, setEmail] = useState("");
// //   const [password_hash, setPassword] = useState("");
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const { login } = useContext(AuthContext);
// //   const navigate = useNavigate();

// //   // 🔒 Block back button on login page
// //   useEffect(() => {
// //     // Push a duplicate entry so there's always something to "go back" to
// //     window.history.pushState(null, "", "/login");

// //     const handlePopState = () => {
// //       // Every time back is pressed, push login again — trapping the user here
// //       window.history.pushState(null, "", "/login");
// //     };

// //     window.addEventListener("popstate", handlePopState);
// //     return () => window.removeEventListener("popstate", handlePopState);
// //   }, []);

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setError("");

// //     try {
// //       await login(email, password_hash);
// //     } catch (err) {
// //       setError(err.response?.data?.message || "Login failed");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };





// //  return (
// //     <Container>
// //       <Card
// //         initial={{ opacity: 0, y: 20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.5 }}
// //       >
// //         <Title>School Login</Title>
// //         <Subtitle>Welcome back! Please login to your account.</Subtitle>

// //         <form onSubmit={handleLogin}>
// //           {/* Email */}
// //           <FormGroup>
// //             <Input
// //               type="email"
// //               id="email"
// //               placeholder=" "
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //               required
// //             />
// //             <Label>Email Address</Label>
// //           </FormGroup>

// //           {/* Password */}
// //           <FormGroup>
// //             <Input
// //               type={showPassword ? "text" : "password"}
// //               placeholder=" "
// //               value={password_hash}
// //               onChange={(e) => setPassword(e.target.value)}
// //               required
// //             />
// //             <Label>Password</Label>
// //             <EyeButton
// //               type="button"
// //               onClick={() => setShowPassword(!showPassword)}
// //               aria-label={showPassword ? "Hide password" : "Show password"}
// //               title={showPassword ? "Hide password" : "Show password"}
// //             >
// //               {showPassword ? <EyeOffIcon /> : <EyeIcon />}
// //             </EyeButton>
// //           </FormGroup>



// //           <SubmitButton
// //             type="submit"
// //             disabled={loading}
// //             whileHover={{ scale: 1.02 }}
// //             whileTap={{ scale: 0.98 }}
// //           >
// //             {loading ? "Logging in..." : "Log In"}
// //           </SubmitButton>
// //         </form>

// //         <AuthLinks>
// //           <Link to="/register">Create a new account</Link>
// //           <Link to="/forgot-password">Forgot password?</Link>
// //         </AuthLinks>

// //         {error && (
// //           <ErrorMessage
// //             initial={{ opacity: 0, y: -10 }}
// //             animate={{ opacity: 1, y: 0 }}
// //           >
// //             {error}
// //           </ErrorMessage>
// //         )}
// //       </Card>
// //     </Container>
// //   );
// // };

// // export default Login;













// // //   return (
// // //     <Container>
// // //       <Card
// // //         initial={{ opacity: 0, y: 20 }}
// // //         animate={{ opacity: 1, y: 0 }}
// // //         transition={{ duration: 0.5 }}
// // //       >
// // //         <Title>School Login</Title>
// // //         <Subtitle>Welcome back! Please login to your account.</Subtitle>

// // //         <form onSubmit={handleLogin}>
// // //           <FormGroup>
// // //             <Input
// // //               type="email"
// // //               id="email"
// // //               placeholder=" "
// // //               value={email}
// // //               onChange={(e) => setEmail(e.target.value)}
// // //               required
// // //             />
// // //             <Label>Email Address</Label>
// // //           </FormGroup>

// // //           {/* Password Field with Eye Toggle */}
// // //           <FormGroup>
// // //             <Input
// // //               type={showPassword ? "text" : "password"}
// // //               placeholder=" "
// // //               value={password_hash}
// // //               onChange={(e) => setPassword(e.target.value)}
// // //               required
// // //             />
// // //             <Label>Password</Label>
// // //             <EyeButton
// // //               type="button"
// // //               onClick={() => setShowPassword(!showPassword)}
// // //               aria-label={showPassword ? "Hide password" : "Show password"}
// // //               title={showPassword ? "Hide password" : "Show password"}
// // //             >
// // //               {showPassword ? <EyeOffIcon /> : <EyeIcon />}
// // //             </EyeButton>
// // //           </FormGroup>

// // //           <FormGroup>
// // //             <SelectWrapper>
// // //               <select
// // //                 value={role}
// // //                 onChange={(e) => setRole(e.target.value)}
// // //                 required
// // //               >
// // //                 <option value="" disabled>
// // //                   Select your role
// // //                 </option>
// // //                 <option value="admin">Admin</option>
// // //                 <option value="teacher">Teacher</option>
// // //                 <option value="parent">Parent</option>
// // //               </select>
// // //               <Label
// // //                 style={{
// // //                   top: role ? "-10px" : "14px",
// // //                   left: role ? "12px" : "16px",
// // //                   fontSize: role ? "12px" : "16px",
// // //                   background: role ? "white" : "transparent",
// // //                   padding: role ? "0 6px" : "0",
// // //                   color: role ? "#4f46e5" : "#94a3b8",
// // //                   fontWeight: role ? "500" : "normal",
// // //                 }}
// // //               >

// // //               </Label>
// // //             </SelectWrapper>
// // //           </FormGroup>

// // //           <SubmitButton
// // //             type="submit" 
// // //             disabled={loading}
// // //             whileHover={{ scale: 1.02 }}
// // //             whileTap={{ scale: 0.98 }}
// // //           >
// // //             {loading ? "Logging in..." : "Log In"}
// // //           </SubmitButton>
// // //         </form>

// // //         <AuthLinks>
// // //           <Link to="/register">Create a new account</Link>
// // //           <Link to="/forgot-password">Forgot password?</Link>
// // //         </AuthLinks>

// // //         {error && (
// // //           <ErrorMessage
// // //             initial={{ opacity: 0, y: -10 }}
// // //             animate={{ opacity: 1, y: 0 }}
// // //           >
// // //             {error}
// // //           </ErrorMessage>
// // //         )}
// // //       </Card>
// // //     </Container>
// // //   );
// // // };

// // // export default Login;








// // src/pages/Auth/Login.jsx
// import React, { useState, useContext, useEffect } from "react";
// import styled, { keyframes } from "styled-components";
// import { Link, useNavigate } from "react-router-dom";
// import { AuthContext } from "./AuthContext.jsx";
// import { motion } from "framer-motion";

// /* ══════════════════════════════════════════
//    ANIMATIONS
// ══════════════════════════════════════════ */
// const floatBg = keyframes`
//   0%   { transform: translateY(0px) rotate(0deg); }
//   50%  { transform: translateY(-20px) rotate(3deg); }
//   100% { transform: translateY(0px) rotate(0deg); }
// `;

// const shimmer = keyframes`
//   0%   { background-position: -200% center; }
//   100% { background-position:  200% center; }
// `;

// /* ══════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════ */

// // const PageWrap = styled.div`
// //   min-height: 100vh;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #c84e92 100%);
// //   padding: 20px;
// //   position: relative;
// //   overflow: hidden;

// //   /* Decorative blobs */
// //   &::before, &::after {
// //     content: '';
// //     position: absolute;
// //     border-radius: 50%;
// //     opacity: 0.15;
// //     animation: ${floatBg} 8s ease-in-out infinite;
// //   }

// //   &::before {
// //     width: 400px; height: 400px;
// //     background: #fff;
// //     top: -100px; left: -100px;
// //   }

// //   &::after {
// //     width: 300px; height: 300px;
// //     background: #fff;
// //     bottom: -80px; right: -80px;
// //     animation-delay: -4s;
// //   }
// // `;
// const PageWrap = styled.div`
//   position: fixed;
//   inset: 0;

//   width: 100vw;
//   height: 100vh;

//   display: flex;
//   align-items: center;
//   justify-content: center;

//   background: linear-gradient(
//     135deg,
//     #667eea 0%,
//     #764ba2 50%,
//     #c84e92 100%
//   );

//   padding: 20px;
//   overflow: hidden;

//   z-index: 9999;

//   /* Decorative blobs */
//   &::before,
//   &::after {
//     content: "";
//     position: absolute;
//     border-radius: 50%;
//     opacity: 0.15;
//     animation: ${floatBg} 8s ease-in-out infinite;
//   }

//   &::before {
//     width: 400px;
//     height: 400px;
//     background: #fff;
//     top: -100px;
//     left: -100px;
//   }

//   &::after {
//     width: 300px;
//     height: 300px;
//     background: #fff;
//     bottom: -80px;
//     right: -80px;
//     animation-delay: -4s;
//   }
// `;

// const GlassCard = styled(motion.div)`
//   background: rgba(255, 255, 255, 0.96);
//   backdrop-filter: blur(20px);
//   -webkit-backdrop-filter: blur(20px);
//   border-radius: 28px;
//   padding: 48px 44px;
//   width: 100%;
//   max-width: 440px;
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

// const LogoMark = styled.div`
//   width: 64px;
//   height: 64px;
//   border-radius: 18px;
//   background: linear-gradient(135deg, #4f46e5, #7c3aed);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   margin: 0 auto 20px;
//   box-shadow: 0 12px 28px rgba(79, 70, 229, 0.4);
//   font-size: 28px;
// `;

// const CardTitle = styled.h1`
//   font-size: 1.75rem;
//   font-weight: 800;
//   text-align: center;
//   margin: 0 0 8px;
//   background: linear-gradient(135deg, #4f46e5, #7c3aed);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
//   background-size: 200% auto;
//   animation: ${shimmer} 4s linear infinite;
//   font-family: 'Sora', sans-serif;
// `;

// const CardSubtitle = styled.p`
//   text-align: center;
//   color: #64748b;
//   margin: 0 0 36px;
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
// `;

// const FormGroup = styled.div`
//   position: relative;
//   margin-bottom: 22px;
// `;

// const FloatingInput = styled.input`
//   width: 100%;
//   padding: 16px 48px 16px 18px;
//   border: 2px solid #e2e8f0;
//   border-radius: 14px;
//   font-size: 15px;
//   background: #f8fafc;
//   color: #0f172a;
//   outline: none;
//   transition: all 0.25s ease;
//   box-sizing: border-box;
//   font-family: 'Sora', sans-serif;

//   &:focus {
//     border-color: #4f46e5;
//     background: #fff;
//     box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
//   }

//   &::placeholder { color: transparent; }

//   &:not(:placeholder-shown) ~ label,
//   &:focus ~ label {
//     top: -10px;
//     left: 12px;
//     font-size: 11.5px;
//     color: #4f46e5;
//     background: #fff;
//     padding: 0 6px;
//     font-weight: 600;
//   }
// `;

// const FloatingLabel = styled.label`
//   position: absolute;
//   left: 18px;
//   top: 16px;
//   font-size: 14.5px;
//   color: #94a3b8;
//   pointer-events: none;
//   transition: all 0.22s ease;
//   background: transparent;
//   font-family: 'Sora', sans-serif;
// `;

// const EyeBtn = styled.button`
//   position: absolute;
//   right: 14px;
//   top: 50%;
//   transform: translateY(-50%);
//   background: none;
//   border: none;
//   cursor: pointer;
//   padding: 4px;
//   color: #94a3b8;
//   display: flex;
//   align-items: center;
//   transition: color 0.2s;

//   &:hover { color: #4f46e5; }
//   &:focus { outline: 2px solid #4f46e5; border-radius: 6px; }
// `;

// const SubmitBtn = styled(motion.button)`
//   width: 100%;
//   padding: 16px;
//   background: linear-gradient(135deg, #4f46e5, #7c3aed);
//   color: #fff;
//   border: none;
//   border-radius: 14px;
//   font-size: 15.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   margin-top: 8px;
//   box-shadow: 0 8px 24px rgba(79, 70, 229, 0.35);
//   transition: box-shadow 0.25s;

//   &:hover:not(:disabled) {
//     box-shadow: 0 12px 32px rgba(79, 70, 229, 0.45);
//   }

//   &:disabled { opacity: 0.65; cursor: not-allowed; }
// `;

// const LinksRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-top: 20px;
//   flex-wrap: wrap;
//   gap: 8px;

//   a {
//     font-size: 13.5px;
//     color: #4f46e5;
//     text-decoration: none;
//     font-weight: 600;
//     font-family: 'Sora', sans-serif;
//     transition: color 0.2s;

//     &:hover { color: #7c3aed; text-decoration: underline; }
//   }
// `;

// const ErrorBox = styled(motion.div)`
//   margin-top: 18px;
//   padding: 13px 16px;
//   border-radius: 12px;
//   background: #fee2e2;
//   color: #dc2626;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   border: 1px solid #fecaca;
//   text-align: center;
// `;

// const Divider = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   margin: 20px 0;

//   &::before, &::after {
//     content: '';
//     flex: 1;
//     height: 1px;
//     background: #e2e8f0;
//   }

//   span {
//     font-size: 12px;
//     color: #94a3b8;
//     font-family: 'JetBrains Mono', monospace;
//     white-space: nowrap;
//   }
// `;

// /* ══════════════════════════════════════════
//    ICONS
// ══════════════════════════════════════════ */
// const EyeIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
//     <circle cx="12" cy="12" r="3"/>
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
//     <line x1="1" y1="1" x2="23" y2="23"/>
//   </svg>
// );

// /* ══════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════ */
// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const { login } = useContext(AuthContext);

//   // Block back button on login page
//   useEffect(() => {
//     window.history.pushState(null, "", "/login");
//     const handlePopState = () => window.history.pushState(null, "", "/login");
//     window.addEventListener("popstate", handlePopState);
//     return () => window.removeEventListener("popstate", handlePopState);
//   }, []);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     try {
//       await login(email, password);
//     } catch (err) {
//       setError(err.response?.data?.message || "Invalid credentials. Please try again.");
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
//         <LogoMark>🎓</LogoMark>
//         <CardTitle>Welcome Back</CardTitle>
//         <CardSubtitle>Sign in to your school portal account</CardSubtitle>

//         <form onSubmit={handleLogin}>
//           <FormGroup>
//             <FloatingInput
//               type="email"
//               id="login-email"
//               placeholder=" "
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               autoComplete="email"
//             />
//             <FloatingLabel htmlFor="login-email">Email Address</FloatingLabel>
//           </FormGroup>

//           <FormGroup>
//             <FloatingInput
//               type={showPassword ? "text" : "password"}
//               id="login-password"
//               placeholder=" "
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               autoComplete="current-password"
//             />
//             <FloatingLabel htmlFor="login-password">Password</FloatingLabel>
//             <EyeBtn
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               aria-label={showPassword ? "Hide password" : "Show password"}
//             >
//               {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//             </EyeBtn>
//           </FormGroup>

//           <SubmitBtn
//             type="submit"
//             disabled={loading}
//             whileHover={{ scale: loading ? 1 : 1.02 }}
//             whileTap={{ scale: loading ? 1 : 0.97 }}
//           >
//             {loading ? "Signing in…" : "Sign In"}
//           </SubmitBtn>
//         </form>

//         <Divider><span>OR</span></Divider>

//         <LinksRow>
//           <Link to="/register">Create an account</Link>
//           <Link to="/forgot-password">Forgot password?</Link>
//         </LinksRow>

//         {error && (
//           <ErrorBox
//             initial={{ opacity: 0, y: -8 }}
//             animate={{ opacity: 1, y: 0 }}
//           >
//             {error}
//           </ErrorBox>
//         )}
//       </GlassCard>
//     </PageWrap>
//   );
// };

// export default Login;




// import React, { useState, useContext, useEffect } from "react";
// import styled, { keyframes } from "styled-components";
// import { Link } from "react-router-dom";
// import { AuthContext } from "./AuthContext.jsx";
// import { motion } from "framer-motion";

// /* ══════════════════════════════════════════
//    ANIMATIONS
// ══════════════════════════════════════════ */
// const floatBg = keyframes`
//   0%   { transform: translateY(0px) rotate(0deg); }
//   50%  { transform: translateY(-20px) rotate(3deg); }
//   100% { transform: translateY(0px) rotate(0deg); }
// `;

// const shimmer = keyframes`
//   0%   { background-position: -200% center; }
//   100% { background-position:  200% center; }
// `;

// /* ══════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════ */

// /**
//  * IMPORTANT FIX:
//  * Using position: fixed + inset: 0 guarantees the login page
//  * fills the entire viewport no matter what parent wrapper
//  * (Layout, Content, etc.) it accidentally gets rendered inside.
//  * This escapes any margin-left, padding, or width constraint
//  * from the Layout component.
//  */
// const PageWrap = styled.div`
//   position: fixed;
//   inset: 0;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #c84e92 100%);
//   padding: 20px;
//   overflow-y: auto;
//   z-index: 9999;

//   /* Decorative blobs */
//   &::before,
//   &::after {
//     content: '';
//     position: fixed;
//     border-radius: 50%;
//     opacity: 0.15;
//     animation: ${floatBg} 8s ease-in-out infinite;
//     pointer-events: none;
//   }

//   &::before {
//     width: 400px;
//     height: 400px;
//     background: #fff;
//     top: -100px;
//     left: -100px;
//   }

//   &::after {
//     width: 300px;
//     height: 300px;
//     background: #fff;
//     bottom: -80px;
//     right: -80px;
//     animation-delay: -4s;
//   }
// `;

// const GlassCard = styled(motion.div)`
//   background: rgba(255, 255, 255, 0.97);
//   backdrop-filter: blur(20px);
//   -webkit-backdrop-filter: blur(20px);
//   border-radius: 28px;
//   padding: 48px 44px;
//   width: 100%;
//   max-width: 440px;
//   box-shadow:
//     0 32px 64px rgba(0, 0, 0, 0.22),
//     0 0 0 1px rgba(255, 255, 255, 0.4);
//   position: relative;
//   z-index: 1;
//   margin: auto;

//   @media (max-width: 480px) {
//     padding: 36px 24px;
//     border-radius: 22px;
//   }
// `;

// const LogoMark = styled.div`
//   width: 68px;
//   height: 68px;
//   border-radius: 20px;
//   background: linear-gradient(135deg, #4f46e5, #7c3aed);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   margin: 0 auto 22px;
//   box-shadow: 0 12px 32px rgba(79, 70, 229, 0.4);
//   font-size: 30px;
// `;

// const CardTitle = styled.h1`
//   font-size: 1.8rem;
//   font-weight: 800;
//   text-align: center;
//   margin: 0 0 8px;
//   background: linear-gradient(135deg, #4f46e5, #7c3aed);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
//   background-size: 200% auto;
//   animation: ${shimmer} 4s linear infinite;
//   font-family: 'Sora', sans-serif;
// `;

// const CardSubtitle = styled.p`
//   text-align: center;
//   color: #64748b;
//   margin: 0 0 36px;
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
// `;

// const FormGroup = styled.div`
//   position: relative;
//   margin-bottom: 22px;
// `;

// const FloatingInput = styled.input`
//   width: 100%;
//   padding: 16px 48px 16px 18px;
//   border: 2px solid #e2e8f0;
//   border-radius: 14px;
//   font-size: 15px;
//   background: #f8fafc;
//   color: #0f172a;
//   outline: none;
//   transition: all 0.25s ease;
//   box-sizing: border-box;
//   font-family: 'Sora', sans-serif;

//   &:focus {
//     border-color: #4f46e5;
//     background: #fff;
//     box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
//   }

//   &::placeholder {
//     color: transparent;
//   }

//   &:not(:placeholder-shown) ~ label,
//   &:focus ~ label {
//     top: -10px;
//     left: 12px;
//     font-size: 11.5px;
//     color: #4f46e5;
//     background: #fff;
//     padding: 0 6px;
//     font-weight: 600;
//   }
// `;

// const FloatingLabel = styled.label`
//   position: absolute;
//   left: 18px;
//   top: 16px;
//   font-size: 14.5px;
//   color: #94a3b8;
//   pointer-events: none;
//   transition: all 0.22s ease;
//   background: transparent;
//   font-family: 'Sora', sans-serif;
// `;

// const EyeBtn = styled.button`
//   position: absolute;
//   right: 14px;
//   top: 50%;
//   transform: translateY(-50%);
//   background: none;
//   border: none;
//   cursor: pointer;
//   padding: 4px;
//   color: #94a3b8;
//   display: flex;
//   align-items: center;
//   transition: color 0.2s;

//   &:hover { color: #4f46e5; }
//   &:focus { outline: 2px solid #4f46e5; border-radius: 6px; }
// `;

// const SubmitBtn = styled(motion.button)`
//   width: 100%;
//   padding: 16px;
//   background: linear-gradient(135deg, #4f46e5, #7c3aed);
//   color: #fff;
//   border: none;
//   border-radius: 14px;
//   font-size: 15.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   margin-top: 8px;
//   box-shadow: 0 8px 24px rgba(79, 70, 229, 0.35);
//   transition: box-shadow 0.25s;

//   &:hover:not(:disabled) {
//     box-shadow: 0 12px 32px rgba(79, 70, 229, 0.45);
//   }

//   &:disabled {
//     opacity: 0.65;
//     cursor: not-allowed;
//   }
// `;

// const LinksRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-top: 20px;
//   flex-wrap: wrap;
//   gap: 8px;

//   a {
//     font-size: 13.5px;
//     color: #4f46e5;
//     text-decoration: none;
//     font-weight: 600;
//     font-family: 'Sora', sans-serif;
//     transition: color 0.2s;

//     &:hover {
//       color: #7c3aed;
//       text-decoration: underline;
//     }
//   }
// `;

// const ErrorBox = styled(motion.div)`
//   margin-top: 18px;
//   padding: 13px 16px;
//   border-radius: 12px;
//   background: #fee2e2;
//   color: #dc2626;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   border: 1px solid #fecaca;
//   text-align: center;
// `;

// const Divider = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   margin: 20px 0;

//   &::before,
//   &::after {
//     content: '';
//     flex: 1;
//     height: 1px;
//     background: #e2e8f0;
//   }

//   span {
//     font-size: 12px;
//     color: #94a3b8;
//     font-family: 'JetBrains Mono', monospace;
//     white-space: nowrap;
//   }
// `;

// /* ══════════════════════════════════════════
//    ICONS
// ══════════════════════════════════════════ */
// const EyeIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
//     <circle cx="12" cy="12" r="3"/>
//   </svg>
// );

// const EyeOffIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
//     <line x1="1" y1="1" x2="23" y2="23"/>
//   </svg>
// );

// /* ══════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════ */
// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const { login } = useContext(AuthContext);

//   // Block back button on login page
//   useEffect(() => {
//     window.history.pushState(null, "", "/login");
//     const handlePopState = () => window.history.pushState(null, "", "/login");
//     window.addEventListener("popstate", handlePopState);
//     return () => window.removeEventListener("popstate", handlePopState);
//   }, []);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     try {
//       await login(email, password);
//     } catch (err) {
//       setError(err.response?.data?.message || "Invalid credentials. Please try again.");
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
//         <LogoMark>🎓</LogoMark>
//         <CardTitle>Welcome Back</CardTitle>
//         <CardSubtitle>Sign in to your school portal account</CardSubtitle>

//         <form onSubmit={handleLogin}>
//           <FormGroup>
//             <FloatingInput
//               type="email"
//               id="login-email"
//               placeholder=" "
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               autoComplete="email"
//             />
//             <FloatingLabel htmlFor="login-email">Email Address</FloatingLabel>
//           </FormGroup>

//           <FormGroup>
//             <FloatingInput
//               type={showPassword ? "text" : "password"}
//               id="login-password"
//               placeholder=" "
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               autoComplete="current-password"
//             />
//             <FloatingLabel htmlFor="login-password">Password</FloatingLabel>
//             <EyeBtn
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               aria-label={showPassword ? "Hide password" : "Show password"}
//             >
//               {showPassword ? <EyeOffIcon /> : <EyeIcon />}
//             </EyeBtn>
//           </FormGroup>

//           <SubmitBtn
//             type="submit"
//             disabled={loading}
//             whileHover={{ scale: loading ? 1 : 1.02 }}
//             whileTap={{ scale: loading ? 1 : 0.97 }}
//           >
//             {loading ? "Signing in…" : "Sign In"}
//           </SubmitBtn>
//         </form>

//         <Divider><span>OR</span></Divider>

//         <LinksRow>
//           <Link to="/register">Create an account</Link>
//           <Link to="/forgot-password">Forgot password?</Link>
//         </LinksRow>

//         {error && (
//           <ErrorBox
//             initial={{ opacity: 0, y: -8 }}
//             animate={{ opacity: 1, y: 0 }}
//           >
//             ⚠️ {error}
//           </ErrorBox>
//         )}
//       </GlassCard>
//     </PageWrap>
//   );
// };

// export default Login;


// // src/pages/Auth/Login.jsx
// import React, { useState, useContext, useEffect } from "react";
// import styled from "styled-components";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { useTheme } from "styled-components";
// import { AuthContext } from "./AuthContext";
// import { useToast } from "../../components/Global/Toast";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// /* =========================================================
//    STYLED COMPONENTS
// ========================================================= */

// const PageWrap = styled.div`
//   position: fixed;
//   inset: 0;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: ${({ theme }) => theme.background};
//   padding: 20px;
//   overflow-y: auto;
// `;

// const GlassCard = styled(motion.div)`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 28px;
//   padding: 48px 44px;
//   width: 100%;
//   max-width: 440px;
//   box-shadow: ${({ theme }) => theme.shadowStrong};
//   position: relative;
//   z-index: 2;

//   @media (max-width: 480px) {
//     padding: 36px 24px;
//     border-radius: 22px;
//   }
// `;

// const SchoolHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 14px;
//   margin-bottom: 28px;
// `;

// const SchoolLogo = styled.div`
//   width: 72px;
//   height: 72px;
//   border-radius: 16px;
//   overflow: hidden;
//   border: 3px solid ${({ theme }) => theme.border};
//   background: white;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: contain;
//   }
// `;

// const SchoolName = styled.div`
//   font-size: 1.35rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   line-height: 1.2;
// `;

// const CardTitle = styled.h1`
//   font-size: 1.75rem;
//   font-weight: 800;
//   text-align: center;
//   margin: 0 0 8px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
// `;

// const CardSubtitle = styled.p`
//   text-align: center;
//   color: ${({ theme }) => theme.muted};
//   margin-bottom: 32px;
//   font-size: 14.5px;
// `;

// const FormGroup = styled.div`
//   position: relative;
//   margin-bottom: 22px;
// `;

// const FloatingInput = styled.input`
//   width: 100%;
//   padding: 16px 48px 16px 18px;
//   border: 2px solid ${({ theme }) => theme.border};
//   border-radius: 14px;
//   font-size: 15px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   outline: none;
//   transition: all 0.25s;
//   font-family: 'Sora', sans-serif;

//   &:focus {
//     border-color: ${({ theme }) => theme.primary};
//     box-shadow: 0 0 0 4px ${({ theme }) => theme.primary}20;
//   }
// `;

// const FloatingLabel = styled.label`
//   position: absolute;
//   left: 18px;
//   top: 16px;
//   font-size: 14.5px;
//   color: ${({ theme }) => theme.muted};
//   pointer-events: none;
//   transition: all 0.22s ease;
//   font-family: 'Sora', sans-serif;
// `;

// const EyeBtn = styled.button`
//   position: absolute;
//   right: 16px;
//   top: 50%;
//   transform: translateY(-50%);
//   background: none;
//   border: none;
//   cursor: pointer;
//   color: ${({ theme }) => theme.muted};
//   padding: 4px;

//   &:hover {
//     color: ${({ theme }) => theme.primary};
//   }
// `;

// const SubmitBtn = styled(motion.button)`
//   width: 100%;
//   padding: 16px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || '#7c3aed'});
//   color: white;
//   border: none;
//   border-radius: 14px;
//   font-size: 15.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   margin-top: 12px;
//   box-shadow: 0 8px 25px ${({ theme }) => theme.primary}40;

//   &:disabled {
//     opacity: 0.7;
//     cursor: not-allowed;
//   }
// `;

// const LinksRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   margin-top: 24px;
//   flex-wrap: wrap;
//   gap: 12px;

//   a {
//     color: ${({ theme }) => theme.primary};
//     font-weight: 600;
//     text-decoration: none;
//     font-size: 14px;

//     &:hover {
//       text-decoration: underline;
//     }
//   }
// `;

// const ErrorBox = styled.div`
//   margin-top: 18px;
//   padding: 14px;
//   border-radius: 12px;
//   background: #fee2e2;
//   color: #ef4444;
//   font-size: 14px;
//   text-align: center;
//   border: 1px solid #fecaca;
// `;

// /* =========================================================
//    MAIN COMPONENT
// ========================================================= */

// const Login = () => {
//   const { login } = useContext(AuthContext);
//   const theme = useTheme();
//   const { addToast } = useToast();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // Prevent back button navigation away from login
//   useEffect(() => {
//     window.history.pushState(null, "", "/login");
//     const handlePopState = () => window.history.pushState(null, "", "/login");
//     window.addEventListener("popstate", handlePopState);
//     return () => window.removeEventListener("popstate", handlePopState);
//   }, []);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       await login(email, password);
//     } catch (err) {
//       const msg = err.response?.data?.message || "Invalid credentials. Please try again.";
//       setError(msg);
//       addToast(msg, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <PageWrap>
//       <GlassCard
//         initial={{ opacity: 0, y: 30, scale: 0.95 }}
//         animate={{ opacity: 1, y: 0, scale: 1 }}
//         transition={{ duration: 0.5 }}
//       >
//         {/* School Logo + Name */}
//         <SchoolHeader>
//           {/* You can replace this with your actual logo */}
//           <SchoolLogo>
//             {/* Example: <img src={SchoolBadge} alt="School Logo" /> */}
//             🎓
//           </SchoolLogo>
//           <SchoolName>
//             Your School Name<br />
//             <small style={{ fontWeight: 500, opacity: 0.7 }}>School Portal</small>
//           </SchoolName>
//         </SchoolHeader>

//         <CardTitle>Welcome Back</CardTitle>
//         <CardSubtitle>Sign in to access your dashboard</CardSubtitle>

//         <form onSubmit={handleLogin}>
//           <FormGroup>
//             <FloatingInput
//               type="email"
//               placeholder=" "
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               autoComplete="email"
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
//               autoComplete="current-password"
//             />
//             <FloatingLabel>Password</FloatingLabel>

//             <EyeBtn type="button" onClick={() => setShowPassword(!showPassword)}>
//               {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
//             </EyeBtn>
//           </FormGroup>

//           <SubmitBtn
//             type="submit"
//             disabled={loading}
//             whileHover={{ scale: loading ? 1 : 1.02 }}
//             whileTap={{ scale: loading ? 1 : 0.97 }}
//           >
//             {loading ? "Signing in..." : "Sign In"}
//           </SubmitBtn>
//         </form>

//         <LinksRow>
//           <Link to="/register">Create new account</Link>
//           <Link to="/forgot-password">Forgot password?</Link>
//         </LinksRow>

//         {error && (
//           <ErrorBox>
//             {error}
//           </ErrorBox>
//         )}
//       </GlassCard>
//     </PageWrap>
//   );
// };

// export default Login;




// src/pages/Auth/Login.jsx
import React, { useState, useContext, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "styled-components";
import { AuthContext } from "./AuthContext";
import { useToast } from "../../components/Global/Toast";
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

const FloatingInput = styled.input`
  width: 100%;
  padding: 18px 48px 18px 18px;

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
    top: 6px;
    font-size: 12px;
    color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.surface};
    padding: 0 6px;
  }
`;

const FloatingLabel = styled.label`
  position: absolute;
  left: 14px;
  top: 16px;
  font-size: 14px;
  color: ${({ theme }) => theme.muted};
  pointer-events: none;
  transition: 0.2s ease;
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