// import React, { useState } from "react";
// import api from "../../api/api";
// import styled from "styled-components";
// import { useNavigate } from "react-router-dom";

// const Container = styled.div`
//   min-height: 100vh;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: ${({ theme }) => theme.body};
// `;

// const Form = styled.form`
//   background: ${({ theme }) => theme.cardBackground};
//   padding: 40px;
//   border-radius: 10px;
//   width: 100%;
//   max-width: 400px;
// `;

// const Register = () => {
//   const [form, setForm] = useState({
//     first_name: "",
//     last_name: "",
//     email: "",
//     password_hash: "",
//     role: "parent",
//     profile_picture_url: "",
//     phone: "",
//   });

//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await api.post("/register", form);
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       navigate(`/${res.data.user.role}/dashboard`);
//     } catch (err) {
//       setMessage(err.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <Container>
//       <Form onSubmit={handleSubmit}>
//         <h1>Register</h1>
//         <input placeholder="First Name" name="first_name" onChange={handleChange} required />
//         <input placeholder="Last Name" name="last_name" onChange={handleChange} required />
//         <input placeholder="Email" name="email" type="email" onChange={handleChange} required />
//         <input placeholder="Password" name="password_hash" type="password" onChange={handleChange} required />
//         <input placeholder="Phone" name="phone" onChange={handleChange} />
       
//         <button type="submit">Register</button>
//         {message && <p style={{ color: "red" }}>{message}</p>}
//       </Form>
//     </Container>
//   );
// };

// export default Register;



// import React, { useState } from "react";
// import styled from "styled-components";
// import { useNavigate, Link } from "react-router-dom";
// import api from "../../api/api";
// import { motion } from "framer-motion";

// // ====== Styled Components ======
// const Container = styled.div`
//   min-height: 100vh;
//   background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 20px;
// `;

// const FormCard = styled(motion.form)`
//   background: #ffffff;
//   padding: 45px 35px;
//   border-radius: 16px;
//   box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.1);
//   width: 100%;
//   max-width: 420px;
//   display: flex;
//   flex-direction: column;
//   gap: 18px;
//   text-align: center;

//   h1 {
//     font-size: 1.8rem;
//     color: #1e3a8a;
//     margin-bottom: 5px;
//   }

//   p.subtitle {
//     font-size: 0.95rem;
//     color: #6b7280;
//     margin-bottom: 15px;
//   }

//   input,
//   select {
//     width: 100%;
//     padding: 12px 14px;
//     border: 1px solid #d1d5db;
//     border-radius: 8px;
//     font-size: 0.95rem;
//     color: #111827;
//     transition: all 0.3s ease;
//     outline: none;

//     &:focus {
//       border-color: #2563eb;
//       box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
//     }
//   }

//   button {
//     background: #2563eb;
//     color: white;
//     border: none;
//     padding: 12px 0;
//     border-radius: 8px;
//     font-size: 1rem;
//     font-weight: 600;
//     cursor: pointer;
//     transition: background 0.3s ease;

//     &:hover {
//       background: #1d4ed8;
//     }
//   }

//   .footer-text {
//     margin-top: 10px;
//     font-size: 0.9rem;
//     color: #374151;

//     a {
//       color: #2563eb;
//       text-decoration: none;
//       font-weight: 500;

//       &:hover {
//         text-decoration: underline;
//       }
//     }
//   }
// `;

// // ====== Main Component ======
// const Register = () => {
//   const [form, setForm] = useState({
//     first_name: "",
//     last_name: "",
//     email: "",
//     password_hash: "",
//     role: "parent",
//     profile_picture_url: "",
//     phone: "",
//   });

//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await api.post("/register", form);
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       navigate(`/${res.data.user.role}/dashboard`);
//     } catch (err) {
//       setMessage(err.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <Container>
//       <FormCard
//         onSubmit={handleSubmit}
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <h1>Create Your Account</h1>
//         <p className="subtitle">Join the School Management Dashboard</p>

//         <input
//           placeholder="First Name"
//           name="first_name"
//           onChange={handleChange}
//           required
//         />
//         <input
//           placeholder="Last Name"
//           name="last_name"
//           onChange={handleChange}
//           required
//         />
//         <input
//           placeholder="Email"
//           name="email"
//           type="email"
//           onChange={handleChange}
//           required
//         />
//         <input
//           placeholder="Password"
//           name="password_hash"
//           type="password"
//           onChange={handleChange}
//           required
//         />
//         <input
//           placeholder="Phone"
//           name="phone"
//           onChange={handleChange}
//         />
//         <select name="role" onChange={handleChange}>
//           <option value="parent">Parent</option>
//           <option value="teacher">Teacher</option>
//           <option value="admin">Admin</option>
//         </select>

//         <button type="submit">Sign Up</button>

//         {message && (
//           <p style={{ color: "red", marginTop: "8px" }}>{message}</p>
//         )}

//         <div className="footer-text">
//           Already have an account?{" "}
//           <Link to="/login">Log In</Link>
//         </div>
//       </FormCard>
//     </Container>
//   );
// };

// export default Register;





import React, { useState } from "react";
import api from "../../api/api";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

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

// Main Component
const Register = () => {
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
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
    setMessage("");
    setLoading(true);

    try {
      let uploadedUrl = "";
      if (profilePic) {
        const formData = new FormData();
        formData.append("file", profilePic);
        const uploadRes = await api.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        uploadedUrl = uploadRes.data.url;
      }

      const res = await api.post("/register", {
        ...form,
        profile_picture_url: uploadedUrl || form.profile_picture_url,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMessage({ text: "Registration successful!", type: "success" });

      setTimeout(() => {
        navigate(`/${res.data.user.role}/dashboard`);
      }, 1500);
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Signup failed. Please try again.",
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
            <Label>Phone (optional)</Label>
          </FormGroup>

          {/* Fixed Role Selection with Floating Label */}
          {/* <FormGroup>
            <SelectWrapper>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select your role
                </option>
                <option value="parent">Parent</option>
                <option value="teacher">Teacher</option>
              </select>
              <Label
                style={{
                  top: form.role ? "-10px" : "14px",
                  left: form.role ? "12px" : "16px",
                  fontSize: form.role ? "12px" : "16px",
                  background: form.role
                    ? ({ theme }) => theme?.cardBackground || "#ffffff"
                    : "transparent",
                  padding: form.role ? "0 6px" : "0",
                  color: form.role ? "#4f46e5" : "#94a3b8",
                  fontWeight: form.role ? "500" : "normal",
                }}
              >
                Role
              </Label>
            </SelectWrapper>
          </FormGroup> */}

          <FileInputWrapper>
            <FileInput
              type="file"
              id="profile-pic"
              accept="image/*"
              onChange={handleFileChange}
            />
            <FileLabel htmlFor="profile-pic">
              <span>Camera</span>
              {preview ? "Change Photo" : "Upload Profile Picture (optional)"}
            </FileLabel>
          </FileInputWrapper>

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