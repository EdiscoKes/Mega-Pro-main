



// // import React, { useState } from "react";
// // import api from "../../api/api";
// // import styled from "styled-components";
// // import { useNavigate } from "react-router-dom";
// // import { motion } from "framer-motion";

// // // Styled Components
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
// //   background: ${({ theme }) => theme.cardBackground || "#ffffff"};
// //   padding: 48px 40px;
// //   border-radius: 24px;
// //   width: 100%;
// //   max-width: 440px;
// //   box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
// //   backdrop-filter: blur(10px);
// //   border: 1px solid rgba(255, 255, 255, 0.2);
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
// //   padding: 14px 16px;
// //   border: 2px solid #e2e8f0;
// //   border-radius: 12px;
// //   font-size: 16px;
// //   transition: all 0.3s ease;
// //   background: transparent;
// //   color: ${({ theme }) => theme.text || "#1e293b"};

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
// //     background: ${({ theme }) => theme.cardBackground || "#ffffff"};
// //     padding: 0 6px;
// //     font-weight: 500;
// //   }
// // `;

// // const Row = styled.div`
// //   display: flex;
// //   gap: 12px;

// //   @media (max-width: 480px) {
// //     flex-direction: column;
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
// //     color: ${({ theme }) => theme.text || "#1e293b"};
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

// // const FileInputWrapper = styled.div`
// //   position: relative;
// //   margin-bottom: 24px;
// // `;

// // const FileInput = styled.input`
// //   display: none;
// // `;

// // const FileLabel = styled.label`
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   gap: 12px;
// //   padding: 14px;
// //   border: 2px dashed #cbd5e1;
// //   border-radius: 12px;
// //   cursor: pointer;
// //   transition: all 0.3s ease;
// //   color: #64748b;
// //   font-size: 14px;

// //   &:hover {
// //     border-color: #4f46e5;
// //     color: #4f46e5;
// //   }
// // `;

// // const AvatarPreview = styled.div`
// //   width: 80px;
// //   height: 80px;
// //   border-radius: 50%;
// //   overflow: hidden;
// //   margin: 0 auto 16px;
// //   border: 4px solid #e2e8f0;
// //   background: #f1f5f9;

// //   img {
// //     width: 100%;
// //     height: 100%;
// //     object-fit: cover;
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
// //   margin-top: 16px;
// //   transition: all 0.3s ease;

// //   &:disabled {
// //     opacity: 0.7;
// //     cursor: not-allowed;
// //   }
// // `;

// // const Message = styled(motion.p)`
// //   text-align: center;
// //   margin-top: 16px;
// //   padding: 12px;
// //   border-radius: 8px;
// //   font-size: 14px;
// //   ${({ type }) =>
// //     type === "error"
// //       ? `background: #fee2e2; color: #dc2626; border: 1px solid #fecaca;`
// //       : `background: #dcfce7; color: #16a34a; border: 1px solid #bbf7d0;`}
// // `;

// // // Main Component
// // const Register = () => {
// //   const [form, setForm] = useState({
// //     first_name: "",
// //     last_name: "",
// //     email: "",
// //     password_hash: "",
// //     role: "",
// //     profile_picture_url: "",
// //     phone: "",
// //   });
// //   const [profilePic, setProfilePic] = useState(null);
// //   const [preview, setPreview] = useState(null);
// //   const [message, setMessage] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const navigate = useNavigate();

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleFileChange = (e) => {
// //     const file = e.target.files[0];
// //     if (file) {
// //       setProfilePic(file);
// //       const reader = new FileReader();
// //       reader.onloadend = () => setPreview(reader.result);
// //       reader.readAsDataURL(file);
// //     }
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setMessage("");
// //     setLoading(true);

// //     try {
// //       let uploadedUrl = "";
// //       if (profilePic) {
// //         const formData = new FormData();
// //         formData.append("file", profilePic);
// //         const uploadRes = await api.post("/upload", formData, {
// //           headers: { "Content-Type": "multipart/form-data" },
// //         });
// //         uploadedUrl = uploadRes.data.url;
// //       }

// //       const res = await api.post("/register", {
// //         ...form,
// //         profile_picture_url: uploadedUrl || form.profile_picture_url,
// //       });

// //       localStorage.setItem("token", res.data.token);
// //       localStorage.setItem("user", JSON.stringify(res.data.user));
// //       setMessage({ text: "Registration successful!", type: "success" });

// //       setTimeout(() => {
// //         navigate(`/${res.data.user.role}/dashboard`);
// //       }, 1500);
// //     } catch (err) {
// //       setMessage({
// //         text: err.response?.data?.message || "Signup failed. Please try again.",
// //         type: "error",
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <Container>
// //       <Card
// //         initial={{ opacity: 0, y: 20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.5 }}
// //       >
// //         <Title>Create Account</Title>
// //         <Subtitle>Join us as a parent or educator</Subtitle>

// //         {preview && (
// //           <AvatarPreview>
// //             <img src={preview} alt="Profile preview" />
// //           </AvatarPreview>
// //         )}

// //         <form onSubmit={handleSubmit}>
// //           <Row>
// //             <FormGroup>
// //               <Input
// //                 type="text"
// //                 name="first_name"
// //                 placeholder=" "
// //                 onChange={handleChange}
// //                 required
// //               />
// //               <Label>First Name</Label>
// //             </FormGroup>

// //             <FormGroup>
// //               <Input
// //                 type="text"
// //                 name="last_name"
// //                 placeholder=" "
// //                 onChange={handleChange}
// //                 required
// //               />
// //               <Label>Last Name</Label>
// //             </FormGroup>
// //           </Row>

// //           <FormGroup>
// //             <Input
// //               type="email"
// //               name="email"
// //               placeholder=" "
// //               onChange={handleChange}
// //               required
// //             />
// //             <Label>Email Address</Label>
// //           </FormGroup>

// //           <FormGroup>
// //             <Input
// //               type="password"
// //               name="password_hash"
// //               placeholder=" "
// //               onChange={handleChange}
// //               required
// //               minLength="6"
// //             />
// //             <Label>Password (min. 6 characters)</Label>
// //           </FormGroup>

// //           <FormGroup>
// //             <Input
// //               type="tel"
// //               name="phone"
// //               placeholder=" "
// //               onChange={handleChange}
// //             />
// //             <Label>Phone (optional)</Label>
// //           </FormGroup>



// //           {/* <FileInputWrapper>
// //             <FileInput
// //               type="file"
// //               id="profile-pic"
// //               accept="image/*"
// //               onChange={handleFileChange}
// //             />
// //             <FileLabel htmlFor="profile-pic">
// //               <span>Camera</span>
// //               {preview ? "Change Photo" : "Upload Profile Picture (optional)"}
// //             </FileLabel>
// //           </FileInputWrapper> */}

// //           <SubmitButton
// //             type="submit"
// //             disabled={loading}
// //             whileHover={{ scale: 1.02 }}
// //             whileTap={{ scale: 0.98 }}
// //           >
// //             {loading ? "Creating Account..." : "Register"}
// //           </SubmitButton>
// //         </form>

// //         {message && (
// //           <Message
// //             type={message.type}
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //           >
// //             {message.text}
// //           </Message>
// //         )}
// //       </Card>
// //     </Container>
// //   );
// // };

// // export default Register;






// // import React, { useState, useContext } from "react";
// // import api from "../../api/api";
// // import styled from "styled-components";
// // import { useNavigate } from "react-router-dom";
// // import { motion } from "framer-motion";
// // import { AuthContext,AuthProvider } from "./AuthContext.jsx";

// // // ... (all your styled components remain unchanged)
// // // Styled Components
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
// //   background: ${({ theme }) => theme.cardBackground || "#ffffff"};
// //   padding: 48px 40px;
// //   border-radius: 24px;
// //   width: 100%;
// //   max-width: 440px;
// //   box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
// //   backdrop-filter: blur(10px);
// //   border: 1px solid rgba(255, 255, 255, 0.2);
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
// //   padding: 14px 16px;
// //   border: 2px solid #e2e8f0;
// //   border-radius: 12px;
// //   font-size: 16px;
// //   transition: all 0.3s ease;
// //   background: transparent;
// //   color: ${({ theme }) => theme.text || "#1e293b"};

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
// //     background: ${({ theme }) => theme.cardBackground || "#ffffff"};
// //     padding: 0 6px;
// //     font-weight: 500;
// //   }
// // `;

// // const Row = styled.div`
// //   display: flex;
// //   gap: 12px;

// //   @media (max-width: 480px) {
// //     flex-direction: column;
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
// //     color: ${({ theme }) => theme.text || "#1e293b"};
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

// // const FileInputWrapper = styled.div`
// //   position: relative;
// //   margin-bottom: 24px;
// // `;

// // const FileInput = styled.input`
// //   display: none;
// // `;

// // const FileLabel = styled.label`
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   gap: 12px;
// //   padding: 14px;
// //   border: 2px dashed #cbd5e1;
// //   border-radius: 12px;
// //   cursor: pointer;
// //   transition: all 0.3s ease;
// //   color: #64748b;
// //   font-size: 14px;

// //   &:hover {
// //     border-color: #4f46e5;
// //     color: #4f46e5;
// //   }
// // `;

// // const AvatarPreview = styled.div`
// //   width: 80px;
// //   height: 80px;
// //   border-radius: 50%;
// //   overflow: hidden;
// //   margin: 0 auto 16px;
// //   border: 4px solid #e2e8f0;
// //   background: #f1f5f9;

// //   img {
// //     width: 100%;
// //     height: 100%;
// //     object-fit: cover;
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
// //   margin-top: 16px;
// //   transition: all 0.3s ease;

// //   &:disabled {
// //     opacity: 0.7;
// //     cursor: not-allowed;
// //   }
// // `;

// // const Message = styled(motion.p)`
// //   text-align: center;
// //   margin-top: 16px;
// //   padding: 12px;
// //   border-radius: 8px;
// //   font-size: 14px;
// //   ${({ type }) =>
// //     type === "error"
// //       ? `background: #fee2e2; color: #dc2626; border: 1px solid #fecaca;`
// //       : `background: #dcfce7; color: #16a34a; border: 1px solid #bbf7d0;`}
// // `;

// // const Register = () => {
// //   const { register } = useContext(AuthContext); // ✅ use context
// //   const navigate = useNavigate();

// //   const [form, setForm] = useState({
// //     first_name: "",
// //     last_name: "",
// //     email: "",
// //     password_hash: "",
// //     role: "",
// //     profile_picture_url: "",
// //     phone: "",
// //   });

// //   const [profilePic, setProfilePic] = useState(null);
// //   const [preview, setPreview] = useState(null);
// //   const [message, setMessage] = useState(null);
// //   const [loading, setLoading] = useState(false);

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleFileChange = (e) => {
// //     const file = e.target.files[0];
// //     if (file) {
// //       setProfilePic(file);
// //       const reader = new FileReader();
// //       reader.onloadend = () => setPreview(reader.result);
// //       reader.readAsDataURL(file);
// //     }
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setMessage(null);
// //     setLoading(true);

// //     try {
// //       let uploadedUrl = "";

// //       // ✅ Upload image if exists
// //       if (profilePic) {
// //         const formData = new FormData();
// //         formData.append("file", profilePic);

// //         const uploadRes = await api.post("/api/upload", formData, {
// //           headers: { "Content-Type": "multipart/form-data" },
// //         });

// //         uploadedUrl = uploadRes.data.url;
// //       }

// //       // ✅ Use AuthContext register
// //       await register({
// //         ...form,
// //         profile_picture_url: uploadedUrl || form.profile_picture_url,
// //       });

// //       setMessage({ text: "Registration successful!", type: "success" });

// //       // navigation is already handled in AuthContext
// //     } catch (err) {
// //       setMessage({
// //         text:
// //           err?.response?.data?.message ||
// //           err ||
// //           "Signup failed. Please try again.",
// //         type: "error",
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <Container>
// //       <Card
// //         initial={{ opacity: 0, y: 20 }}
// //         animate={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.5 }}
// //       >
// //         <Title>Create Account</Title>
// //         <Subtitle>Join us as a parent or educator</Subtitle>

// //         {preview && (
// //           <AvatarPreview>
// //             <img src={preview} alt="Profile preview" />
// //           </AvatarPreview>
// //         )}

// //         <form onSubmit={handleSubmit}>
// //           <Row>
// //             <FormGroup>
// //               <Input
// //                 type="text"
// //                 name="first_name"
// //                 placeholder=" "
// //                 onChange={handleChange}
// //                 required
// //               />
// //               <Label>First Name</Label>
// //             </FormGroup>

// //             <FormGroup>
// //               <Input
// //                 type="text"
// //                 name="last_name"
// //                 placeholder=" "
// //                 onChange={handleChange}
// //                 required
// //               />
// //               <Label>Last Name</Label>
// //             </FormGroup>
// //           </Row>

// //           <FormGroup>
// //             <Input
// //               type="email"
// //               name="email"
// //               placeholder=" "
// //               onChange={handleChange}
// //               required
// //             />
// //             <Label>Email Address</Label>
// //           </FormGroup>

// //           <FormGroup>
// //             <Input
// //               type="password"
// //               name="password_hash"
// //               placeholder=" "
// //               onChange={handleChange}
// //               required
// //               minLength="6"
// //             />
// //             <Label>Password (min. 6 characters)</Label>
// //           </FormGroup>

// //           <FormGroup>
// //             <Input
// //               type="tel"
// //               name="phone"
// //               placeholder=" "
// //               onChange={handleChange}
// //             />
// //             <Label>Phone </Label>
// //           </FormGroup>

// //           {/* Optional Role Selector (IMPORTANT if backend requires it) */}
// //           <FormGroup>
// //             <SelectWrapper>
// //               <select name="role" onChange={handleChange} required>
// //                 <option value="">Select Role</option>
// //                 <option value="parent">Parent</option>
// //                 <option value="teacher">Teacher</option>
// //                 <option value="admin">Admin</option>
// //               </select>
// //             </SelectWrapper>
// //           </FormGroup>


// //           <SubmitButton
// //             type="submit"
// //             disabled={loading}
// //             whileHover={{ scale: 1.02 }}
// //             whileTap={{ scale: 0.98 }}
// //           >
// //             {loading ? "Creating Account..." : "Register"}
// //           </SubmitButton>
// //         </form>

// //         {message && (
// //           <Message
// //             type={message.type}
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //           >
// //             {message.text}
// //           </Message>
// //         )}
// //       </Card>
// //     </Container>
// //   );
// // };

// // export default Register;



// // src/pages/Auth/Register.jsx
// import React, { useState, useContext } from "react";
// import styled, { keyframes } from "styled-components";
// import { Link } from "react-router-dom";
// import { AuthContext } from "./AuthContext.jsx";
// import api from "../../api/api";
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

// const PageWrap = styled.div`
//    position: fixed;
//   inset: 0;

//   width: 100vw;
//   height: 100vh; 

//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 40%, #312e81 100%);
//   padding: 24px 20px;

//   overflow: hidden;

//   &::before, &::after {
//     content: '';
//     position: absolute;
//     border-radius: 50%;
//     opacity: 0.12;
//     animation: ${floatBg} 10s ease-in-out infinite;
//   }

//   &::before {
//     width: 500px; height: 500px;
//     background: #818cf8;
//     top: -150px; right: -100px;
//   }

//   &::after {
//     width: 350px; height: 350px;
//     background: #c084fc;
//     bottom: -100px; left: -80px;
//     animation-delay: -5s;
//   }
// `;

// const GlassCard = styled(motion.div)`
//   background: rgba(255, 255, 255, 0.97);
//   backdrop-filter: blur(20px);
//   border-radius: 28px;
//   padding: 44px 44px;
//   width: 100%;
//   max-width: 500px;
//   box-shadow:
//     0 32px 64px rgba(0, 0, 0, 0.25),
//     0 0 0 1px rgba(255, 255, 255, 0.3);
//   position: relative;
//   z-index: 1;

//   @media (max-width: 480px) {
//     padding: 32px 20px;
//     border-radius: 22px;
//   }
// `;

// const LogoMark = styled.div`
//   width: 60px;
//   height: 60px;
//   border-radius: 16px;
//   background: linear-gradient(135deg, #4f46e5, #7c3aed);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   margin: 0 auto 18px;
//   box-shadow: 0 10px 28px rgba(79, 70, 229, 0.38);
//   font-size: 26px;
// `;

// const CardTitle = styled.h1`
//   font-size: 1.65rem;
//   font-weight: 800;
//   text-align: center;
//   margin: 0 0 6px;
//   background: linear-gradient(135deg, #4f46e5, #7c3aed, #ec4899);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
//   background-size: 200% auto;
//   animation: ${shimmer} 4s linear infinite;
//   font-family: 'Sora', sans-serif;
// `;

// const CardSubtitle = styled.p`
//   text-align: center;
//   color: #64748b;
//   margin: 0 0 28px;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
// `;

// const AvatarPreview = styled(motion.div)`
//   width: 76px;
//   height: 76px;
//   border-radius: 50%;
//   overflow: hidden;
//   margin: 0 auto 18px;
//   border: 3px solid #e2e8f0;
//   background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 28px;
//   box-shadow: 0 4px 16px rgba(0,0,0,0.1);

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//   }
// `;

// const FileUploadArea = styled.label`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 10px;
//   padding: 13px;
//   border: 2px dashed #cbd5e1;
//   border-radius: 14px;
//   cursor: pointer;
//   transition: all 0.25s;
//   color: #64748b;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   margin-bottom: 20px;

//   &:hover {
//     border-color: #4f46e5;
//     color: #4f46e5;
//     background: rgba(79, 70, 229, 0.04);
//   }
// `;

// const HiddenFileInput = styled.input`
//   display: none;
// `;

// const Row = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 14px;

//   @media (max-width: 480px) { grid-template-columns: 1fr; }
// `;

// const FormGroup = styled.div`
//   position: relative;
//   margin-bottom: 20px;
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
//     border-color: #4f46e5;
//     background: #fff;
//     box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
//   }

//   &::placeholder { color: transparent; }

//   &:not(:placeholder-shown) ~ label,
//   &:focus ~ label {
//     top: -10px;
//     left: 12px;
//     font-size: 11px;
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
//   font-size: 14px;
//   color: #94a3b8;
//   pointer-events: none;
//   transition: all 0.22s ease;
//   font-family: 'Sora', sans-serif;
// `;

// const StyledSelect = styled.select`
//   width: 100%;
//   padding: 16px 18px;
//   border: 2px solid #e2e8f0;
//   border-radius: 14px;
//   font-size: 14.5px;
//   background: #f8fafc;
//   color: ${({ $hasValue }) => $hasValue ? '#0f172a' : '#94a3b8'};
//   outline: none;
//   cursor: pointer;
//   appearance: none;
//   box-sizing: border-box;
//   font-family: 'Sora', sans-serif;
//   transition: all 0.25s ease;

//   &:focus {
//     border-color: #4f46e5;
//     background: #fff;
//     box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
//   }
// `;

// const SelectWrap = styled.div`
//   position: relative;
//   margin-bottom: 20px;

//   &::after {
//     content: '';
//     position: absolute;
//     right: 16px;
//     top: 50%;
//     transform: translateY(-50%);
//     width: 0;
//     height: 0;
//     border-left: 5px solid transparent;
//     border-right: 5px solid transparent;
//     border-top: 6px solid #94a3b8;
//     pointer-events: none;
//   }
// `;

// const SubmitBtn = styled(motion.button)`
//   width: 100%;
//   padding: 16px;
//   background: linear-gradient(135deg, #4f46e5, #7c3aed);
//   color: #fff;
//   border: none;
//   border-radius: 14px;
//   font-size: 15px;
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

// const MessageBox = styled(motion.div)`
//   margin-top: 16px;
//   padding: 13px 16px;
//   border-radius: 12px;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   text-align: center;
//   background: ${({ $type }) => $type === 'error' ? '#fee2e2' : '#dcfce7'};
//   color: ${({ $type }) => $type === 'error' ? '#dc2626' : '#16a34a'};
//   border: 1px solid ${({ $type }) => $type === 'error' ? '#fecaca' : '#bbf7d0'};
// `;

// const SignInLink = styled.p`
//   text-align: center;
//   margin-top: 20px;
//   font-size: 13.5px;
//   color: #64748b;
//   font-family: 'Sora', sans-serif;

//   a {
//     color: #4f46e5;
//     font-weight: 600;
//     text-decoration: none;

//     &:hover { text-decoration: underline; }
//   }
// `;

// const SectionDivider = styled.div`
//   height: 1px;
//   background: #f1f5f9;
//   margin: 8px 0 20px;
// `;

// /* ══════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════ */
// const Register = () => {
//   const { register } = useContext(AuthContext);

//   const [form, setForm] = useState({
//     first_name: "", last_name: "", email: "",
//     password_hash: "", role: "", phone: "",
//     profile_picture_url: "",
//   });
//   const [profilePic, setProfilePic] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [message, setMessage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setProfilePic(file);
//       const reader = new FileReader();
//       reader.onloadend = () => setPreview(reader.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage(null);
//     setLoading(true);

//     try {
//       let uploadedUrl = "";
//       if (profilePic) {
//         const fd = new FormData();
//         fd.append("file", profilePic);
//         const uploadRes = await api.post("/api/upload", fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//         uploadedUrl = uploadRes.data.url;
//       }

//       await register({ ...form, profile_picture_url: uploadedUrl || form.profile_picture_url });
//       setMessage({ text: "Registration successful! Redirecting…", type: "success" });
//     } catch (err) {
//       setMessage({
//         text: err?.response?.data?.message || "Registration failed. Please try again.",
//         type: "error",
//       });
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
//         <CardTitle>Create Account</CardTitle>
//         <CardSubtitle>Join the school portal as a parent or educator</CardSubtitle>

//         {preview ? (
//           <AvatarPreview
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ type: "spring", stiffness: 200 }}
//           >
//             <img src={preview} alt="Profile preview" />
//           </AvatarPreview>
//         ) : (
//           <AvatarPreview>🧑‍🎓</AvatarPreview>
//         )}

//         <FileUploadArea htmlFor="profile-pic-upload">
//           📷 Upload profile photo (optional)
//           <HiddenFileInput
//             id="profile-pic-upload"
//             type="file"
//             accept="image/*"
//             onChange={handleFileChange}
//           />
//         </FileUploadArea>

//         <form onSubmit={handleSubmit}>
//           <Row>
//             <FormGroup>
//               <FloatingInput
//                 type="text"
//                 name="first_name"
//                 placeholder=" "
//                 value={form.first_name}
//                 onChange={handleChange}
//                 required
//               />
//               <FloatingLabel>First Name</FloatingLabel>
//             </FormGroup>

//             <FormGroup>
//               <FloatingInput
//                 type="text"
//                 name="last_name"
//                 placeholder=" "
//                 value={form.last_name}
//                 onChange={handleChange}
//                 required
//               />
//               <FloatingLabel>Last Name</FloatingLabel>
//             </FormGroup>
//           </Row>

//           <FormGroup>
//             <FloatingInput
//               type="email"
//               name="email"
//               placeholder=" "
//               value={form.email}
//               onChange={handleChange}
//               required
//               autoComplete="email"
//             />
//             <FloatingLabel>Email Address</FloatingLabel>
//           </FormGroup>

//           <FormGroup>
//             <FloatingInput
//               type="password"
//               name="password_hash"
//               placeholder=" "
//               value={form.password_hash}
//               onChange={handleChange}
//               required
//               minLength="6"
//             />
//             <FloatingLabel>Password (min. 6 characters)</FloatingLabel>
//           </FormGroup>

//           <FormGroup>
//             <FloatingInput
//               type="tel"
//               name="phone"
//               placeholder=" "
//               value={form.phone}
//               onChange={handleChange}
//             />
//             <FloatingLabel>Phone Number</FloatingLabel>
//           </FormGroup>

//           <SectionDivider />

//           <SelectWrap>
//             <StyledSelect
//               name="role"
//               value={form.role}
//               onChange={handleChange}
//               required
//               $hasValue={!!form.role}
//             >
//               <option value="">Select your role…</option>
//               <option value="parent">Parent / Guardian</option>
//               <option value="teacher">Teacher</option>
//               <option value="admin">Admin</option>
//             </StyledSelect>
//           </SelectWrap>

//           <SubmitBtn
//             type="submit"
//             disabled={loading}
//             whileHover={{ scale: loading ? 1 : 1.02 }}
//             whileTap={{ scale: loading ? 1 : 0.97 }}
//           >
//             {loading ? "Creating Account…" : "Create Account"}
//           </SubmitBtn>
//         </form>

//         <SignInLink>
//           Already have an account? <Link to="/login">Sign in</Link>
//         </SignInLink>

//         {message && (
//           <MessageBox
//             $type={message.type}
//             initial={{ opacity: 0, y: -8 }}
//             animate={{ opacity: 1, y: 0 }}
//           >
//             {message.text}
//           </MessageBox>
//         )}
//       </GlassCard>
//     </PageWrap>
//   );
// };

// export default Register;








// // src/pages/Auth/Register.jsx
// import React, { useState, useContext } from "react";
// // import styled from "styled-components";
// import styled, { keyframes } from "styled-components";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { useTheme } from "styled-components";
// import { AuthContext } from "./AuthContext";
// import api from "../../api/api";
// import { useToast } from "../../components/Global/Toast";
// import { FaUserGraduate, FaUpload, FaArrowLeft } from "react-icons/fa";

// /* =========================================================
//    ANIMATIONS
// ========================================================= */

// const floatBg = keyframes`
//   0%   { transform: translateY(0px) rotate(0deg); }
//   50%  { transform: translateY(-25px) rotate(3deg); }
//   100% { transform: translateY(0px) rotate(0deg); }
// `;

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
//   overflow: hidden;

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
//     background: ${({ theme }) => theme.primary2 || '#a855f7'};
//     bottom: -140px;
//     left: -100px;
//     animation-delay: -6s;
//   }
// `;

// const GlassCard = styled(motion.div)`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 28px;
//   padding: 48px 44px;
//   width: 100%;
//   max-width: 520px;
//   box-shadow: ${({ theme }) => theme.shadowStrong};
//   position: relative;
//   z-index: 2;

//   @media (max-width: 480px) {
//     padding: 32px 20px;
//     border-radius: 22px;
//   }
// `;

// const LogoMark = styled.div`
//   width: 68px;
//   height: 68px;
//   border-radius: 18px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || '#7c3aed'});
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   margin: 0 auto 20px;
//   color: white;
//   font-size: 28px;
//   box-shadow: 0 10px 30px ${({ theme }) => theme.primary}40;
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
//   font-size: 14px;
// `;

// const AvatarPreview = styled.div`
//   width: 88px;
//   height: 88px;
//   border-radius: 50%;
//   overflow: hidden;
//   margin: 0 auto 20px;
//   border: 4px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 32px;
//   box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//   }
// `;

// const FileUploadArea = styled.label`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 10px;
//   padding: 16px;
//   border: 2px dashed ${({ theme }) => theme.border};
//   border-radius: 16px;
//   cursor: pointer;
//   color: ${({ theme }) => theme.muted};
//   font-size: 14px;
//   transition: all 0.25s;
//   margin-bottom: 24px;

//   &:hover {
//     border-color: ${({ theme }) => theme.primary};
//     color: ${({ theme }) => theme.primary};
//     background: ${({ theme }) => theme.backgroundAlt};
//   }
// `;

// const Row = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 16px;

//   @media (max-width: 480px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const FormGroup = styled.div`
//   position: relative;
//   margin-bottom: 22px;
// `;

// const FloatingInput = styled.input`
//   width: 100%;
//   padding: 16px 18px;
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
//   font-size: 14px;
//   color: ${({ theme }) => theme.muted};
//   pointer-events: none;
//   transition: all 0.25s;
//   font-family: 'Sora', sans-serif;
// `;

// const PhoneInputGroup = styled.div`
//   display: flex;
//   gap: 12px;
//   margin-bottom: 22px;
// `;

// const CountryCodeSelect = styled.select`
//   width: 110px;
//   padding: 16px 12px;
//   border: 2px solid ${({ theme }) => theme.border};
//   border-radius: 14px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 15px;
//   outline: none;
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

// const MessageBox = styled.div`
//   margin-top: 16px;
//   padding: 14px;
//   border-radius: 12px;
//   text-align: center;
//   font-size: 14px;
//   background: ${({ $type, theme }) => $type === 'error' ? '#fee2e2' : theme.surfaceAlt || '#dcfce7'};
//   color: ${({ $type }) => $type === 'error' ? '#ef4444' : '#22c55e'};
//   border: 1px solid ${({ $type }) => $type === 'error' ? '#fecaca' : '#86efac'};
// `;

// const SignInLink = styled.p`
//   text-align: center;
//   margin-top: 24px;
//   color: ${({ theme }) => theme.muted};
//   font-size: 14px;

//   a {
//     color: ${({ theme }) => theme.primary};
//     font-weight: 600;
//     text-decoration: none;
//   }
// `;

// /* =========================================================
//    MAIN COMPONENT
// ========================================================= */

// const Register = () => {
//   const { register } = useContext(AuthContext);
//   const theme = useTheme();
//   const { addToast } = useToast();

//   const [form, setForm] = useState({
//     first_name: "",
//     last_name: "",
//     email: "",
//     password_hash: "",
//     role: "",
//     phone: "",
//     profile_picture_url: "",
//   });

//   const [countryCode, setCountryCode] = useState("+233"); // Default Ghana
//   const [profilePic, setProfilePic] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [message, setMessage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setProfilePic(file);
//       const reader = new FileReader();
//       reader.onloadend = () => setPreview(reader.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage(null);
//     setLoading(true);

//     try {
//       let uploadedUrl = "";
//       if (profilePic) {
//         const fd = new FormData();
//         fd.append("file", profilePic);
//         const uploadRes = await api.post("/api/upload", fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//         uploadedUrl = uploadRes.data.url;
//       }

//       const fullPhone = countryCode + form.phone.replace(/\s+/g, '');

//       await register({
//         ...form,
//         phone: fullPhone,
//         profile_picture_url: uploadedUrl,
//       });

//       setMessage({ text: "Account created successfully! Redirecting...", type: "success" });
//       setTimeout(() => window.location.href = "/login", 1800);
//     } catch (err) {
//       setMessage({
//         text: err?.response?.data?.message || "Registration failed. Please try again.",
//         type: "error",
//       });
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
//         <LogoMark>🎓</LogoMark>
//         <CardTitle>Create Account</CardTitle>
//         <CardSubtitle>Join our school management portal</CardSubtitle>

//         {preview ? (
//           <AvatarPreview>
//             <img src={preview} alt="Preview" />
//           </AvatarPreview>
//         ) : (
//           <AvatarPreview>👤</AvatarPreview>
//         )}

//         <FileUploadArea htmlFor="profile-upload">
//           <FaUpload /> Upload Profile Photo (Optional)
//           <input
//             id="profile-upload"
//             type="file"
//             accept="image/*"
//             onChange={handleFileChange}
//             hidden
//           />
//         </FileUploadArea>

//         <form onSubmit={handleSubmit}>
//           <Row>
//             <FormGroup>
//               <FloatingInput
//                 type="text"
//                 name="first_name"
//                 placeholder=" "
//                 value={form.first_name}
//                 onChange={handleChange}
//                 required
//               />
//               <FloatingLabel>First Name</FloatingLabel>
//             </FormGroup>

//             <FormGroup>
//               <FloatingInput
//                 type="text"
//                 name="last_name"
//                 placeholder=" "
//                 value={form.last_name}
//                 onChange={handleChange}
//                 required
//               />
//               <FloatingLabel>Last Name</FloatingLabel>
//             </FormGroup>
//           </Row>

//           <FormGroup>
//             <FloatingInput
//               type="email"
//               name="email"
//               placeholder=" "
//               value={form.email}
//               onChange={handleChange}
//               required
//             />
//             <FloatingLabel>Email Address</FloatingLabel>
//           </FormGroup>

//           <FormGroup>
//             <FloatingInput
//               type="password"
//               name="password_hash"
//               placeholder=" "
//               value={form.password_hash}
//               onChange={handleChange}
//               required
//               minLength={6}
//             />
//             <FloatingLabel>Password (min 6 characters)</FloatingLabel>
//           </FormGroup>

//           {/* Phone with Country Code */}
//           <PhoneInputGroup>
//             <CountryCodeSelect
//               value={countryCode}
//               onChange={(e) => setCountryCode(e.target.value)}
//             >
//               <option value="+233">+233 (Ghana)</option>
//               <option value="+234">+234 (Nigeria)</option>
//               <option value="+1">+1 (USA/Canada)</option>
//               <option value="+44">+44 (UK)</option>
//               <option value="+225">+225 (Ivory Coast)</option>
//               <option value="+229">+229 (Benin)</option>
//             </CountryCodeSelect>

//             <FormGroup style={{ flex: 1 }}>
//               <FloatingInput
//                 type="tel"
//                 name="phone"
//                 placeholder=" "
//                 value={form.phone}
//                 onChange={handleChange}
//                 style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
//               />
//               <FloatingLabel>Phone Number</FloatingLabel>
//             </FormGroup>
//           </PhoneInputGroup>

//           <FormGroup>
//             <select
//               name="role"
//               value={form.role}
//               onChange={handleChange}
//               required
//               style={{
//                 width: "100%",
//                 padding: "16px 18px",
//                 borderRadius: "14px",
//                 border: `2px solid ${theme.border}`,
//                 background: theme.backgroundAlt,
//                 color: form.role ? theme.text : theme.muted,
//               }}
//             >
//               <option value="">Select Role</option>
//               <option value="parent">Parent / Guardian</option>
//               <option value="teacher">Teacher</option>
//               <option value="admin">Administrator</option>
//             </select>
//           </FormGroup>

//           <SubmitBtn
//             type="submit"
//             disabled={loading}
//             whileHover={{ scale: loading ? 1 : 1.02 }}
//             whileTap={{ scale: loading ? 1 : 0.97 }}
//           >
//             {loading ? "Creating Account..." : "Create My Account"}
//           </SubmitBtn>
//         </form>

//         <SignInLink>
//           Already have an account? <Link to="/login">Sign in here</Link>
//         </SignInLink>

//         {message && (
//           <MessageBox $type={message.type}>
//             {message.text}
//           </MessageBox>
//         )}
//       </GlassCard>
//     </PageWrap>
//   );
// };

// export default Register;







// // src/pages/Auth/Register.jsx
// import React, { useState, useContext } from "react";
// import styled, { keyframes } from "styled-components";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { useTheme } from "styled-components";
// import { AuthContext } from "./AuthContext";
// import { useToast } from "../../components/Global/Toast";

// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";

// import { FaUpload, FaEye, FaEyeSlash } from "react-icons/fa";

// /* =========================
//    ANIMATION
// ========================= */

// const floatBg = keyframes`
//   0% { transform: translateY(0px); }
//   50% { transform: translateY(-20px); }
//   100% { transform: translateY(0px); }
// `;

// /* =========================
//    PAGE WRAPPER
// ========================= */

// const PageWrap = styled.div`
//   min-height: 100vh;
//   width: 100%;
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   padding: 20px;
//   background: ${({ theme }) => theme.background};

//   overflow-x: hidden;
//   position: relative;
// `;

// /* =========================
//    CARD
// ========================= */

// const GlassCard = styled(motion.div)`
//   width: 100%;
//   max-width: 520px;
//   background: ${({ theme }) => theme.surface};
//   border-radius: 22px;
//   padding: 32px;
//   box-shadow: ${({ theme }) => theme.shadowStrong};
// `;

// /* =========================
//    HEADER TEXT
// ========================= */

// const Title = styled.h2`
//   text-align: center;
//   margin-bottom: 4px;
// `;

// const Subtitle = styled.p`
//   text-align: center;
//   font-size: 13px;
//   color: ${({ theme }) => theme.muted};
//   margin-bottom: 20px;
// `;

// const SchoolName = styled.h3`
//   text-align: center;
//   font-size: 14px;
//   color: ${({ theme }) => theme.primary};
//   margin-bottom: 18px;
// `;

// /* =========================
//    AVATAR UPLOAD
// ========================= */

// const AvatarBox = styled.div`
//   width: 90px;
//   height: 90px;
//   border-radius: 50%;
//   margin: 0 auto 15px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 2px dashed ${({ theme }) => theme.border};
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   overflow: hidden;
//   cursor: pointer;

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//   }
// `;

// const UploadLabel = styled.label`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;
//   font-size: 13px;
//   margin-bottom: 18px;
//   cursor: pointer;
//   color: ${({ theme }) => theme.primary};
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
//    PASSWORD WRAPPER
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

// /* =========================
//    COMPONENT
// ========================= */

// const Register = () => {
//   const { register } = useContext(AuthContext);
//   const { addToast } = useToast();

//   const [showPass, setShowPass] = useState(false);
//   const [phone, setPhone] = useState("");
//   const [avatar, setAvatar] = useState(null);
//   const [preview, setPreview] = useState(null);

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

//   const handleAvatar = (e) => {
//     const file = e.target.files[0];
//     setAvatar(file);

//     if (file) {
//       const reader = new FileReader();
//       reader.onload = () => setPreview(reader.result);
//       reader.readAsDataURL(file);
//     }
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
//         <Title>Create Account</Title>
//         <SchoolName>School Management Portal</SchoolName>
//         <Subtitle>Join our school management system</Subtitle>

//         {/* AVATAR */}
//         <AvatarBox>
//           {preview ? <img src={preview} alt="avatar" /> : "👤"}
//         </AvatarBox>

//         <UploadLabel htmlFor="avatar">
//           <FaUpload /> Upload School Badge
//         </UploadLabel>

//         <input
//           id="avatar"
//           type="file"
//           hidden
//           onChange={handleAvatar}
//         />

//         {/* FORM */}
//         <form onSubmit={handleSubmit}>
//           <FormGroup>
//             <Input
//               name="first_name"
//               placeholder="First Name"
//               onChange={handleChange}
//             />
//           </FormGroup>

//           <FormGroup>
//             <Input
//               name="last_name"
//               placeholder="Last Name"
//               onChange={handleChange}
//             />
//           </FormGroup>

//           {/* PHONE INPUT */}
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
//               style={{
//                 width: "100%",
//                 padding: "14px",
//                 borderRadius: "12px",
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
//       </GlassCard>
//     </PageWrap>
//   );
// };

// export default Register;




// src/pages/Auth/Register.jsx
import React, { useState, useContext } from "react";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "styled-components";
import { AuthContext } from "./AuthContext";
import api from "../../api/api";
import { useToast } from "../../components/Global/Toast";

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

/* =========================
   PAGE WRAPPER (UNCHANGED BACKGROUND)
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
  cursor: pointer;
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
/* =========================
   COMPONENT
========================= */

const Register = () => {
  const { register } = useContext(AuthContext);
  const { addToast } = useToast();
  const theme = useTheme();

  const [showPass, setShowPass] = useState(false);
  const [phone, setPhone] = useState("");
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

    try {
      await register({
        ...form,
        phone,
      });

      addToast("Account created successfully", "success");
    } catch (err) {
      addToast("Registration failed", "error");
    }
  };

  return (
    <PageWrap>
      <GlassCard initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1 }}>

        {/* HEADER */}
        {/* <Title>Create Account</Title>
        <SchoolName>School Management Portal</SchoolName>
        <Subtitle>Join our school management system</Subtitle> */}


        <Header>
          {/* SCHOOL BADGE (STATIC IMAGE OR URL) */}
          <SchoolBadge>
            <img
              src={schoolBadge}  // put your image in public folder
              alt="School Badge"
            />
          </SchoolBadge>

          {/* TEXT */}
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

        {/* FORM */}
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

          {/* EMAIL (FIXED - ADDED BACK PROPERLY) */}
          <FormGroup>
            <Input
              name="email"
              type="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />
          </FormGroup>

          {/* PHONE */}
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

          {/* PASSWORD */}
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

          {/* ROLE */}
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

          <Button whileTap={{ scale: 0.97 }}>
            Create Account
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
const Footer = styled.div`
  margin-top: 30px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
  text-align: center;
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
  opacity: 0.9;
`;

export default Register;