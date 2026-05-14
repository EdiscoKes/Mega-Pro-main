



// import React, { useState } from "react";
// import api from "../../api/api";
// import styled from "styled-components";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// // Styled Components
// const Container = styled.div`
//   min-height: 100vh;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//   padding: 20px;
//   font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
// `;

// const Card = styled(motion.div)`
//   background: ${({ theme }) => theme.cardBackground || "#ffffff"};
//   padding: 48px 40px;
//   border-radius: 24px;
//   width: 100%;
//   max-width: 440px;
//   box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
//   backdrop-filter: blur(10px);
//   border: 1px solid rgba(255, 255, 255, 0.2);
// `;

// const Title = styled.h1`
//   font-size: 28px;
//   font-weight: 700;
//   text-align: center;
//   margin: 0 0 8px;
//   background: linear-gradient(90deg, #4f46e5, #7c3aed);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
// `;

// const Subtitle = styled.p`
//   text-align: center;
//   color: #64748b;
//   margin-bottom: 32px;
//   font-size: 14px;
// `;

// const FormGroup = styled.div`
//   position: relative;
//   margin-bottom: 24px;
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 14px 16px;
//   border: 2px solid #e2e8f0;
//   border-radius: 12px;
//   font-size: 16px;
//   transition: all 0.3s ease;
//   background: transparent;
//   color: ${({ theme }) => theme.text || "#1e293b"};

//   &:focus {
//     outline: none;
//     border-color: #4f46e5;
//     box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
//   }

//   &::placeholder {
//     color: transparent;
//   }
// `;

// const Label = styled.label`
//   position: absolute;
//   left: 16px;
//   top: 14px;
//   font-size: 16px;
//   color: #94a3b8;
//   pointer-events: none;
//   transition: all 0.2s ease;
//   transform-origin: 0 50%;

//   ${Input}:focus ~ &,
//   ${Input}:not(:placeholder-shown) ~ & {
//     top: -10px;
//     left: 12px;
//     font-size: 12px;
//     color: #4f46e5;
//     background: ${({ theme }) => theme.cardBackground || "#ffffff"};
//     padding: 0 6px;
//     font-weight: 500;
//   }
// `;

// const Row = styled.div`
//   display: flex;
//   gap: 12px;

//   @media (max-width: 480px) {
//     flex-direction: column;
//   }
// `;

// const SelectWrapper = styled.div`
//   position: relative;

//   select {
//     appearance: none;
//     width: 100%;
//     padding: 14px 16px;
//     border: 2px solid #e2e8f0;
//     border-radius: 12px;
//     font-size: 16px;
//     background: transparent;
//     color: ${({ theme }) => theme.text || "#1e293b"};
//     cursor: pointer;

//     &:focus {
//       outline: none;
//       border-color: #4f46e5;
//       box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
//     }
//   }

//   &::after {
//     content: "Down Arrow";
//     position: absolute;
//     right: 16px;
//     top: 50%;
//     transform: translateY(-50%);
//     pointer-events: none;
//     color: #64748b;
//     font-size: 12px;
//   }
// `;

// const FileInputWrapper = styled.div`
//   position: relative;
//   margin-bottom: 24px;
// `;

// const FileInput = styled.input`
//   display: none;
// `;

// const FileLabel = styled.label`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 12px;
//   padding: 14px;
//   border: 2px dashed #cbd5e1;
//   border-radius: 12px;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   color: #64748b;
//   font-size: 14px;

//   &:hover {
//     border-color: #4f46e5;
//     color: #4f46e5;
//   }
// `;

// const AvatarPreview = styled.div`
//   width: 80px;
//   height: 80px;
//   border-radius: 50%;
//   overflow: hidden;
//   margin: 0 auto 16px;
//   border: 4px solid #e2e8f0;
//   background: #f1f5f9;

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//   }
// `;

// const SubmitButton = styled(motion.button)`
//   width: 100%;
//   padding: 14px;
//   background: linear-gradient(90deg, #4f46e5, #7c3aed);
//   color: white;
//   border: none;
//   border-radius: 12px;
//   font-size: 16px;
//   font-weight: 600;
//   cursor: pointer;
//   margin-top: 16px;
//   transition: all 0.3s ease;

//   &:disabled {
//     opacity: 0.7;
//     cursor: not-allowed;
//   }
// `;

// const Message = styled(motion.p)`
//   text-align: center;
//   margin-top: 16px;
//   padding: 12px;
//   border-radius: 8px;
//   font-size: 14px;
//   ${({ type }) =>
//     type === "error"
//       ? `background: #fee2e2; color: #dc2626; border: 1px solid #fecaca;`
//       : `background: #dcfce7; color: #16a34a; border: 1px solid #bbf7d0;`}
// `;

// // Main Component
// const Register = () => {
//   const [form, setForm] = useState({
//     first_name: "",
//     last_name: "",
//     email: "",
//     password_hash: "",
//     role: "",
//     profile_picture_url: "",
//     phone: "",
//   });
//   const [profilePic, setProfilePic] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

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
//     setMessage("");
//     setLoading(true);

//     try {
//       let uploadedUrl = "";
//       if (profilePic) {
//         const formData = new FormData();
//         formData.append("file", profilePic);
//         const uploadRes = await api.post("/upload", formData, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//         uploadedUrl = uploadRes.data.url;
//       }

//       const res = await api.post("/register", {
//         ...form,
//         profile_picture_url: uploadedUrl || form.profile_picture_url,
//       });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       setMessage({ text: "Registration successful!", type: "success" });

//       setTimeout(() => {
//         navigate(`/${res.data.user.role}/dashboard`);
//       }, 1500);
//     } catch (err) {
//       setMessage({
//         text: err.response?.data?.message || "Signup failed. Please try again.",
//         type: "error",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container>
//       <Card
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//       >
//         <Title>Create Account</Title>
//         <Subtitle>Join us as a parent or educator</Subtitle>

//         {preview && (
//           <AvatarPreview>
//             <img src={preview} alt="Profile preview" />
//           </AvatarPreview>
//         )}

//         <form onSubmit={handleSubmit}>
//           <Row>
//             <FormGroup>
//               <Input
//                 type="text"
//                 name="first_name"
//                 placeholder=" "
//                 onChange={handleChange}
//                 required
//               />
//               <Label>First Name</Label>
//             </FormGroup>

//             <FormGroup>
//               <Input
//                 type="text"
//                 name="last_name"
//                 placeholder=" "
//                 onChange={handleChange}
//                 required
//               />
//               <Label>Last Name</Label>
//             </FormGroup>
//           </Row>

//           <FormGroup>
//             <Input
//               type="email"
//               name="email"
//               placeholder=" "
//               onChange={handleChange}
//               required
//             />
//             <Label>Email Address</Label>
//           </FormGroup>

//           <FormGroup>
//             <Input
//               type="password"
//               name="password_hash"
//               placeholder=" "
//               onChange={handleChange}
//               required
//               minLength="6"
//             />
//             <Label>Password (min. 6 characters)</Label>
//           </FormGroup>

//           <FormGroup>
//             <Input
//               type="tel"
//               name="phone"
//               placeholder=" "
//               onChange={handleChange}
//             />
//             <Label>Phone (optional)</Label>
//           </FormGroup>

          

//           {/* <FileInputWrapper>
//             <FileInput
//               type="file"
//               id="profile-pic"
//               accept="image/*"
//               onChange={handleFileChange}
//             />
//             <FileLabel htmlFor="profile-pic">
//               <span>Camera</span>
//               {preview ? "Change Photo" : "Upload Profile Picture (optional)"}
//             </FileLabel>
//           </FileInputWrapper> */}

//           <SubmitButton
//             type="submit"
//             disabled={loading}
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//           >
//             {loading ? "Creating Account..." : "Register"}
//           </SubmitButton>
//         </form>

//         {message && (
//           <Message
//             type={message.type}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//           >
//             {message.text}
//           </Message>
//         )}
//       </Card>
//     </Container>
//   );
// };

// export default Register;






import React, { useState, useContext } from "react";
import api from "../../api/api";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AuthContext,AuthProvider } from "./AuthContext.jsx";

// ... (all your styled components remain unchanged)
// Styled Components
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
  background: ${({ theme }) => theme.cardBackground || "#ffffff"};
  padding: 48px 40px;
  border-radius: 24px;
  width: 100%;
  max-width: 440px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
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
  padding: 14px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: transparent;
  color: ${({ theme }) => theme.text || "#1e293b"};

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
    background: ${({ theme }) => theme.cardBackground || "#ffffff"};
    padding: 0 6px;
    font-weight: 500;
  }
`;

const Row = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: 480px) {
    flex-direction: column;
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
    color: ${({ theme }) => theme.text || "#1e293b"};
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

const FileInputWrapper = styled.div`
  position: relative;
  margin-bottom: 24px;
`;

const FileInput = styled.input`
  display: none;
`;

const FileLabel = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 14px;
  border: 2px dashed #cbd5e1;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #64748b;
  font-size: 14px;

  &:hover {
    border-color: #4f46e5;
    color: #4f46e5;
  }
`;

const AvatarPreview = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 16px;
  border: 4px solid #e2e8f0;
  background: #f1f5f9;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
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
  margin-top: 16px;
  transition: all 0.3s ease;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Message = styled(motion.p)`
  text-align: center;
  margin-top: 16px;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  ${({ type }) =>
    type === "error"
      ? `background: #fee2e2; color: #dc2626; border: 1px solid #fecaca;`
      : `background: #dcfce7; color: #16a34a; border: 1px solid #bbf7d0;`}
`;

const Register = () => {
  const { register } = useContext(AuthContext); // ✅ use context
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password_hash: "",
    role: "",
    profile_picture_url: "",
    phone: "",
  });

  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      let uploadedUrl = "";

      // ✅ Upload image if exists
      if (profilePic) {
        const formData = new FormData();
        formData.append("file", profilePic);

        const uploadRes = await api.post("/api/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        uploadedUrl = uploadRes.data.url;
      }

      // ✅ Use AuthContext register
      await register({
        ...form,
        profile_picture_url: uploadedUrl || form.profile_picture_url,
      });

      setMessage({ text: "Registration successful!", type: "success" });

      // navigation is already handled in AuthContext
    } catch (err) {
      setMessage({
        text:
          err?.response?.data?.message ||
          err ||
          "Signup failed. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Card
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Title>Create Account</Title>
        <Subtitle>Join us as a parent or educator</Subtitle>

        {preview && (
          <AvatarPreview>
            <img src={preview} alt="Profile preview" />
          </AvatarPreview>
        )}

        <form onSubmit={handleSubmit}>
          <Row>
            <FormGroup>
              <Input
                type="text"
                name="first_name"
                placeholder=" "
                onChange={handleChange}
                required
              />
              <Label>First Name</Label>
            </FormGroup>

            <FormGroup>
              <Input
                type="text"
                name="last_name"
                placeholder=" "
                onChange={handleChange}
                required
              />
              <Label>Last Name</Label>
            </FormGroup>
          </Row>

          <FormGroup>
            <Input
              type="email"
              name="email"
              placeholder=" "
              onChange={handleChange}
              required
            />
            <Label>Email Address</Label>
          </FormGroup>

          <FormGroup>
            <Input
              type="password"
              name="password_hash"
              placeholder=" "
              onChange={handleChange}
              required
              minLength="6"
            />
            <Label>Password (min. 6 characters)</Label>
          </FormGroup>

          <FormGroup>
            <Input
              type="tel"
              name="phone"
              placeholder=" "
              onChange={handleChange}
            />
            <Label>Phone </Label>
          </FormGroup>

          {/* Optional Role Selector (IMPORTANT if backend requires it) */}
          <FormGroup>
            <SelectWrapper>
              <select name="role" onChange={handleChange} required>
                <option value="">Select Role</option>
                <option value="parent">Parent</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
              </select>
            </SelectWrapper>
          </FormGroup>

          {/* File Upload (optional - enable if needed) */}
          {/* 
          <FileInputWrapper>
            <FileInput
              type="file"
              id="profile-pic"
              accept="image/*"
              onChange={handleFileChange}
            />
            <FileLabel htmlFor="profile-pic">
              {preview ? "Change Photo" : "Upload Profile Picture"}
            </FileLabel>
          </FileInputWrapper>
          */}

          <SubmitButton
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? "Creating Account..." : "Register"}
          </SubmitButton>
        </form>

        {message && (
          <Message
            type={message.type}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {message.text}
          </Message>
        )}
      </Card>
    </Container>
  );
};

export default Register;