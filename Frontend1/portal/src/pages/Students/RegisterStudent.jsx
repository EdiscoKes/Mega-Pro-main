// // // src/pages/students/RegisterStudent.jsx
// // import React, { useState, useContext } from "react";
// // import styled from "styled-components";
// // import { useNavigate } from "react-router-dom";
// // import api from "../../api/api";
// // import { AuthContext } from "../Auth/AuthContext";

// // export default function RegisterStudent() {
// //   const { user, loading } = useContext(AuthContext);
// //   const navigate = useNavigate();

// //   const [formData, setFormData] = useState({
// //     first_name: "",
// //     last_name: "",
// //     admission_no: "",
// //     dob: "",
// //     gender: "",
// //   });

// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");
// //   const [busy, setBusy] = useState(false);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //     setError("");
// //     setSuccess("");
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     const { first_name, last_name, admission_no, dob, gender } = formData;

// //     if (!first_name || !last_name || !admission_no || !dob || !gender) {
// //       setError("All fields are required");
// //       return;
// //     }

// //     try {
// //       setBusy(true);
// //       const res = await api.post("/api/students", formData);
// //       setSuccess(`Student ${res.data.student.first_name} created successfully!`);
// //       setFormData({ first_name: "", last_name: "", admission_no: "", dob: "", gender: "" });
// //       setTimeout(() => navigate("/admin/students"), 2000); // redirect after 2s
// //     } catch (err) {
// //       console.error(err);
// //       setError(err.response?.data?.message || "Failed to create student");
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   if (loading) return <Center>Verifying session...</Center>;
// //   if (!user || !["admin", "teacher"].includes(user.role))
// //     return <Center>Unauthorized Access</Center>;

// //   return (
// //     <Page>
// //       <FormContainer>
// //         <Title>Register New Student</Title>

// //         {error && <Alert type="error">{error}</Alert>}
// //         {success && <Alert type="success">{success}</Alert>}

// //         <Form onSubmit={handleSubmit}>
// //           <InputGroup>
// //             <Label>First Name</Label>
// //             <Input
// //               type="text"
// //               name="first_name"
// //               value={formData.first_name}
// //               onChange={handleChange}
// //               placeholder="Enter first name"
// //             />
// //           </InputGroup>

// //           <InputGroup>
// //             <Label>Last Name</Label>
// //             <Input
// //               type="text"
// //               name="last_name"
// //               value={formData.last_name}
// //               onChange={handleChange}
// //               placeholder="Enter last name"
// //             />
// //           </InputGroup>

// //           <InputGroup>
// //             <Label>Admission Number</Label>
// //             <Input
// //               type="text"
// //               name="admission_no"
// //               value={formData.admission_no}
// //               onChange={handleChange}
// //               placeholder="Enter admission number"
// //             />
// //           </InputGroup>

// //           <InputGroup>
// //             <Label>Date of Birth</Label>
// //             <Input
// //               type="date"
// //               name="dob"
// //               value={formData.dob}
// //               onChange={handleChange}
// //             />
// //           </InputGroup>

// //           <InputGroup>
// //             <Label>Gender</Label>
// //             <Select name="gender" value={formData.gender} onChange={handleChange}>
// //               <option value="">Select gender</option>
// //               <option value="Male">Male</option>
// //               <option value="Female">Female</option>
// //               <option value="Other">Other</option>
// //             </Select>
// //           </InputGroup>

// //           <Button type="submit" disabled={busy}>
// //             {busy ? "Creating..." : "Register Student"}
// //           </Button>
// //         </Form>
// //       </FormContainer>
// //     </Page>
// //   );
// // }

// // /* ================= STYLES ================= */
// // const Page = styled.div`
// //   min-height: 100vh;
// //   display: grid;
// //   place-items: center;
// //   padding: 2rem;
// // `;

// // const FormContainer = styled.div`
// //   background: ${({ theme }) => theme.card};
// //   padding: 2rem;
// //   border-radius: 16px;
// //   width: 100%;
// //   max-width: 500px;
// //   box-shadow: ${({ theme }) => theme.shadow};
// //   border: 1px solid ${({ theme }) => theme.border};
// // `;

// // const Title = styled.h1`
// //   text-align: center;
// //   margin-bottom: 1.5rem;
// //   font-size: 1.8rem;
// // `;

// // const Form = styled.form`
// //   display: flex;
// //   flex-direction: column;
// //   gap: 1rem;
// // `;

// // const InputGroup = styled.div`
// //   display: flex;
// //   flex-direction: column;
// // `;

// // const Label = styled.label`
// //   margin-bottom: 0.3rem;
// //   font-size: 0.9rem;
// //   color: ${({ theme }) => theme.muted};
// // `;

// // const Input = styled.input`
// //   padding: 0.8rem 1rem;
// //   border-radius: 10px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.bg};
// //   color: ${({ theme }) => theme.text};
// //   outline: none;
// //   font-size: 1rem;

// //   &:focus {
// //     border-color: ${({ theme }) => theme.accent};
// //   }
// // `;

// // const Select = styled.select`
// //   padding: 0.8rem 1rem;
// //   border-radius: 10px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.bg};
// //   color: ${({ theme }) => theme.text};
// //   outline: none;
// //   font-size: 1rem;

// //   &:focus {
// //     border-color: ${({ theme }) => theme.accent};
// //   }
// // `;

// // const Button = styled.button`
// //   padding: 0.9rem 1rem;
// //   margin-top: 1rem;
// //   border: none;
// //   border-radius: 10px;
// //   cursor: pointer;
// //   font-weight: 600;
// //   background: ${({ theme }) => theme.accent};
// //   color: white;
// //   font-size: 1rem;
// //   transition: all 0.2s;

// //   &:hover {
// //     opacity: 0.9;
// //     transform: translateY(-2px);
// //   }

// //   &:disabled {
// //     opacity: 0.6;
// //     cursor: not-allowed;
// //   }
// // `;

// // const Alert = styled.div`
// //   padding: 0.8rem 1rem;
// //   border-radius: 10px;
// //   font-weight: 500;
// //   font-size: 0.95rem;
// //   margin-bottom: 1rem;
// //   color: ${({ type }) => (type === "error" ? "#b91c1c" : "#166534")};
// //   background: ${({ type }) => (type === "error" ? "#fee2e2" : "#dcfce7")};
// // `;

// // const Center = styled.div`
// //   min-height: 70vh;
// //   display: grid;
// //   place-items: center;
// //   font-size: 1.2rem;
// //   color: ${({ theme }) => theme.muted};
// // `;



// // src/pages/students/RegisterStudent.jsx

// import React, { useState, useContext } from "react";
// import styled from "styled-components";
// import { useNavigate } from "react-router-dom";
// import api from "../../api/api";
// import { AuthContext } from "../Auth/AuthContext";

// export default function RegisterStudent() {
//   const { user, loading } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     first_name: "",
//     last_name: "",
//     admission_no: "",
//     dob: "",
//     gender: "",
//     allergies: "",
//     hobbies: "",
//     medical_notes: "",
//     special_needs: "",
//   });

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [busy, setBusy] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });

//     setError("");
//     setSuccess("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const {
//       first_name,
//       last_name,
//       admission_no,
//       dob,
//       gender,
//     } = formData;

//     if (
//       !first_name ||
//       !last_name ||
//       !admission_no ||
//       !dob ||
//       !gender
//     ) {
//       setError("Please fill all required fields");
//       return;
//     }

//     try {
//       setBusy(true);

//       const res = await api.post("/api/students", formData);

//       setSuccess(
//         `Student ${res.data.student.first_name} created successfully!`
//       );

//       setFormData({
//         first_name: "",
//         last_name: "",
//         admission_no: "",
//         dob: "",
//         gender: "",
//         allergies: "",
//         hobbies: "",
//         medical_notes: "",
//         special_needs: "",
//       });

//       setTimeout(() => {
//         navigate("/admin/students");
//       }, 2000);

//     } catch (err) {
//       console.error(err);

//       setError(
//         err.response?.data?.message ||
//         "Failed to create student"
//       );
//     } finally {
//       setBusy(false);
//     }
//   };

//   if (loading) {
//     return <Center>Verifying session...</Center>;
//   }

//   if (!user || !["admin", "teacher"].includes(user.role)) {
//     return <Center>Unauthorized Access</Center>;
//   }

//   return (
//     <Page>
//       <FormContainer>
//         <Title>Register New Student</Title>

//         {error && <Alert type="error">{error}</Alert>}
//         {success && <Alert type="success">{success}</Alert>}

//         <Form onSubmit={handleSubmit}>

//           {/* BASIC INFORMATION */}

//           <SectionTitle>Basic Information</SectionTitle>

//           <InputGroup>
//             <Label>First Name *</Label>
//             <Input
//               type="text"
//               name="first_name"
//               value={formData.first_name}
//               onChange={handleChange}
//               placeholder="Enter first name"
//             />
//           </InputGroup>

//           <InputGroup>
//             <Label>Last Name *</Label>
//             <Input
//               type="text"
//               name="last_name"
//               value={formData.last_name}
//               onChange={handleChange}
//               placeholder="Enter last name"
//             />
//           </InputGroup>

//           <InputGroup>
//             <Label>Admission Number *</Label>
//             <Input
//               type="text"
//               name="admission_no"
//               value={formData.admission_no}
//               onChange={handleChange}
//               placeholder="Enter admission number"
//             />
//           </InputGroup>

//           <InputGroup>
//             <Label>Date of Birth *</Label>
//             <Input
//               type="date"
//               name="dob"
//               value={formData.dob}
//               onChange={handleChange}
//             />
//           </InputGroup>

//           <InputGroup>
//             <Label>Gender *</Label>
//             <Select
//               name="gender"
//               value={formData.gender}
//               onChange={handleChange}
//             >
//               <option value="">Select gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//               <option value="Other">Other</option>
//             </Select>
//           </InputGroup>

//           {/* HEALTH & PERSONAL INFO */}

//           <SectionTitle>Health & Personal Information</SectionTitle>

//           <InputGroup>
//             <Label>Allergies</Label>
//             <Textarea
//               name="allergies"
//               value={formData.allergies}
//               onChange={handleChange}
//               placeholder="e.g Peanut allergy, Dust allergy..."
//             />
//           </InputGroup>

//           <InputGroup>
//             <Label>Hobbies</Label>
//             <Textarea
//               name="hobbies"
//               value={formData.hobbies}
//               onChange={handleChange}
//               placeholder="e.g Football, Drawing, Coding..."
//             />
//           </InputGroup>

//           <InputGroup>
//             <Label>Medical Notes</Label>
//             <Textarea
//               name="medical_notes"
//               value={formData.medical_notes}
//               onChange={handleChange}
//               placeholder="Any important medical information..."
//             />
//           </InputGroup>

//           <InputGroup>
//             <Label>Special Needs</Label>
//             <Textarea
//               name="special_needs"
//               value={formData.special_needs}
//               onChange={handleChange}
//               placeholder="Special support or accommodations..."
//             />
//           </InputGroup>

//           <Button type="submit" disabled={busy}>
//             {busy ? "Creating..." : "Register Student"}
//           </Button>

//         </Form>
//       </FormContainer>
//     </Page>
//   );
// }

// /* ================= STYLES ================= */

// const Page = styled.div`
//   min-height: 100vh;
//   display: grid;
//   place-items: center;
//   padding: 2rem;
// `;

// const FormContainer = styled.div`
//   background: ${({ theme }) => theme.card};
//   padding: 2rem;
//   border-radius: 18px;
//   width: 100%;
//   max-width: 650px;
//   box-shadow: ${({ theme }) => theme.shadow};
//   border: 1px solid ${({ theme }) => theme.border};
// `;

// const Title = styled.h1`
//   text-align: center;
//   margin-bottom: 2rem;
//   font-size: 2rem;
//   color: ${({ theme }) => theme.text};
// `;

// const SectionTitle = styled.h2`
//   margin-top: 1rem;
//   margin-bottom: 0.5rem;
//   font-size: 1.1rem;
//   color: ${({ theme }) => theme.accent};
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   padding-bottom: 0.5rem;
// `;

// const Form = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 1rem;
// `;

// const InputGroup = styled.div`
//   display: flex;
//   flex-direction: column;
// `;

// const Label = styled.label`
//   margin-bottom: 0.4rem;
//   font-size: 0.95rem;
//   font-weight: 500;
//   color: ${({ theme }) => theme.muted};
// `;

// const Input = styled.input`
//   padding: 0.9rem 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.bg};
//   color: ${({ theme }) => theme.text};
//   outline: none;
//   font-size: 1rem;
//   transition: 0.2s;

//   &:focus {
//     border-color: ${({ theme }) => theme.accent};
//     box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
//   }
// `;

// const Select = styled.select`
//   padding: 0.9rem 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.bg};
//   color: ${({ theme }) => theme.text};
//   outline: none;
//   font-size: 1rem;
//   transition: 0.2s;

//   &:focus {
//     border-color: ${({ theme }) => theme.accent};
//     box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
//   }
// `;

// const Textarea = styled.textarea`
//   min-height: 100px;
//   resize: vertical;
//   padding: 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.bg};
//   color: ${({ theme }) => theme.text};
//   outline: none;
//   font-size: 1rem;
//   font-family: inherit;
//   transition: 0.2s;

//   &:focus {
//     border-color: ${({ theme }) => theme.accent};
//     box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
//   }
// `;

// const Button = styled.button`
//   padding: 1rem;
//   margin-top: 1rem;
//   border: none;
//   border-radius: 12px;
//   cursor: pointer;
//   font-weight: 700;
//   background: ${({ theme }) => theme.accent};
//   color: white;
//   font-size: 1rem;
//   transition: all 0.2s ease;

//   &:hover {
//     opacity: 0.95;
//     transform: translateY(-2px);
//   }

//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//     transform: none;
//   }
// `;

// const Alert = styled.div`
//   padding: 0.9rem 1rem;
//   border-radius: 12px;
//   font-weight: 500;
//   font-size: 0.95rem;
//   margin-bottom: 1rem;

//   color: ${({ type }) =>
//     type === "error" ? "#b91c1c" : "#166534"};

//   background: ${({ type }) =>
//     type === "error" ? "#fee2e2" : "#dcfce7"};

//   border: 1px solid
//     ${({ type }) =>
//     type === "error" ? "#fecaca" : "#bbf7d0"};
// `;

// const Center = styled.div`
//   min-height: 70vh;
//   display: grid;
//   place-items: center;
//   font-size: 1.2rem;
//   color: ${({ theme }) => theme.muted};
// `;




// src/pages/students/RegisterStudent.jsx
import React, { useState, useContext } from "react";
import styled, { useTheme } from "styled-components";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";
import { useToast } from "../../components/Global/Toast";
import {
  FaUserGraduate, FaHeartbeat, FaArrowLeft,
  FaCheckCircle, FaIdCard, FaVenusMars,
  FaBirthdayCake, FaAllergies, FaGamepad,
  FaNotesMedical, FaHandHoldingHeart,
} from "react-icons/fa";

/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════════════ */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
  flex-wrap: wrap;
`;

const BackBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: ${({ theme }) => theme.shadowCard};

  &:hover { background: ${({ theme }) => theme.backgroundAlt}; transform: translateY(-1px); }
`;

const PageTitle = styled.div`
  flex: 1;

  h1 {
    margin: 0 0 4px;
    font-size: clamp(1.3rem, 4vw, 1.8rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 12px;
    transition: color 0.35s;
  }

  p {
    margin: 0;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }
`;

const FormCard = styled.div`
  max-width: 720px;
  margin: 0 auto;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 24px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
`;

const SectionBlock = styled.div`
  padding: 24px 28px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;

  &:last-child { border-bottom: none; }

  @media (max-width: 480px) { padding: 18px 16px; }
`;

const SectionLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;

  .icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: ${({ $color }) => $color || '#6366f1'}18;
    color: ${({ $color }) => $color || '#6366f1'};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  h2 {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }

  p {
    margin: 0;
    font-size: 11.5px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    transition: color 0.35s;
  }
`;

const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: ${({ $cols }) => $cols === 2 ? '1fr 1fr' : '1fr'};
  gap: 16px;

  @media (max-width: 560px) { grid-template-columns: 1fr; }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FieldLabel = styled.label`
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  gap: 5px;
  transition: color 0.35s;

  .req { color: #ef4444; }
`;

const inputBase = `
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s, color 0.35s, box-shadow 0.2s;
`;

const Input = styled.input`
  ${inputBase}
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.surface};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primary}22;
  }

  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const SelectInput = styled.select`
  ${inputBase}
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  cursor: pointer;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.surface};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primary}22;
  }

  option { background: ${({ theme }) => theme.surface}; }
`;

const Textarea = styled.textarea`
  ${inputBase}
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  min-height: 90px;
  resize: vertical;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.surface};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primary}22;
  }

  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const FooterBlock = styled.div`
  padding: 20px 28px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-top: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  transition: background 0.35s, border-color 0.35s;

  @media (max-width: 480px) {
    flex-direction: column;
    padding: 16px;
  }
`;

const ResetBtn = styled.button`
  padding: 13px 24px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent;
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;

  &:hover { background: ${({ theme }) => theme.surface}; transform: translateY(-1px); }

  @media (max-width: 480px) { width: 100%; }
`;

const SubmitBtn = styled.button`
  padding: 13px 32px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 9px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.15);
  transition: opacity 0.2s, transform 0.15s;

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  @media (max-width: 480px) { width: 100%; justify-content: center; }
`;

const Spinner = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2.5px solid currentColor;
  border-top-color: transparent;
  animation: spin 0.7s linear infinite;
  @keyframes spin { to { transform: rotate(360deg); } }
`;

const AccessDenied = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  font-size: 1.1rem;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.muted};
`;

/* ══════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════ */

const EMPTY_FORM = {
  first_name: "", last_name: "", admission_no: "",
  dob: "", gender: "", allergies: "",
  hobbies: "", medical_notes: "", special_needs: "",
};

export default function RegisterStudent() {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const { addToast } = useToast();
  const theme = useTheme();

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleReset = () => {
    setFormData(EMPTY_FORM);
    addToast("Form cleared", "info");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { first_name, last_name, admission_no, dob, gender } = formData;

    if (!first_name || !last_name || !admission_no || !dob || !gender) {
      addToast("Please fill in all required fields", "warning");
      return;
    }

    setBusy(true);
    try {
      const res = await api.post("/api/students", formData);
      addToast(`Student "${res.data.student.first_name} ${res.data.student.last_name}" registered successfully!`, "success");
      setFormData(EMPTY_FORM);
      setTimeout(() => navigate("/admin/students"), 1500);
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to register student", "error");
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <AccessDenied>Verifying session…</AccessDenied>;
  if (!user || !["admin", "teacher"].includes(user.role)) {
    return <AccessDenied>Unauthorized Access</AccessDenied>;
  }

  return (
    <Page>
      <TopBar>
        <BackBtn onClick={() => navigate("/admin/students")}>
          <FaArrowLeft size={12} /> Back
        </BackBtn>
        <PageTitle>
          <h1><FaUserGraduate size={22} color={theme.primary} /> Register Student</h1>
          <p>Fill in the student's details to create a new record</p>
        </PageTitle>
      </TopBar>

      <FormCard>
        <form onSubmit={handleSubmit}>

          {/* Basic Information */}
          <SectionBlock>
            <SectionLabel $color={theme.primary}>
              <div className="icon"><FaIdCard size={16} /></div>
              <div>
                <h2>Basic Information</h2>
                <p>Required fields are marked with *</p>
              </div>
            </SectionLabel>

            <FieldGrid $cols={2}>
              <FieldGroup>
                <FieldLabel><FaUserGraduate size={10} /> First Name <span className="req">*</span></FieldLabel>
                <Input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  placeholder="Enter first name"
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel><FaUserGraduate size={10} /> Last Name <span className="req">*</span></FieldLabel>
                <Input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  placeholder="Enter last name"
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel><FaIdCard size={10} /> Admission Number <span className="req">*</span></FieldLabel>
                <Input
                  type="text"
                  name="admission_no"
                  value={formData.admission_no}
                  onChange={handleChange}
                  placeholder="e.g. ADM-2024-001"
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel><FaBirthdayCake size={10} /> Date of Birth <span className="req">*</span></FieldLabel>
                <Input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel><FaVenusMars size={10} /> Gender <span className="req">*</span></FieldLabel>
                <SelectInput
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </SelectInput>
              </FieldGroup>
            </FieldGrid>
          </SectionBlock>

          {/* Health & Personal Info */}
          <SectionBlock>
            <SectionLabel $color="#10b981">
              <div className="icon"><FaHeartbeat size={16} /></div>
              <div>
                <h2>Health & Personal Information</h2>
                <p>All fields in this section are optional</p>
              </div>
            </SectionLabel>

            <FieldGrid $cols={2}>
              <FieldGroup>
                <FieldLabel><FaAllergies size={10} /> Allergies</FieldLabel>
                <Textarea
                  name="allergies"
                  value={formData.allergies}
                  onChange={handleChange}
                  placeholder="e.g. Peanut allergy, Dust allergy…"
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel><FaGamepad size={10} /> Hobbies</FieldLabel>
                <Textarea
                  name="hobbies"
                  value={formData.hobbies}
                  onChange={handleChange}
                  placeholder="e.g. Football, Drawing, Coding…"
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel><FaNotesMedical size={10} /> Medical Notes</FieldLabel>
                <Textarea
                  name="medical_notes"
                  value={formData.medical_notes}
                  onChange={handleChange}
                  placeholder="Any important medical information…"
                />
              </FieldGroup>

              <FieldGroup>
                <FieldLabel><FaHandHoldingHeart size={10} /> Special Needs</FieldLabel>
                <Textarea
                  name="special_needs"
                  value={formData.special_needs}
                  onChange={handleChange}
                  placeholder="Special support or accommodations…"
                />
              </FieldGroup>
            </FieldGrid>
          </SectionBlock>

          <FooterBlock>
            <ResetBtn type="button" onClick={handleReset}>Clear Form</ResetBtn>
            <SubmitBtn type="submit" disabled={busy}>
              {busy
                ? <><Spinner /> Registering…</>
                : <><FaCheckCircle size={14} /> Register Student</>
              }
            </SubmitBtn>
          </FooterBlock>

        </form>
      </FormCard>
    </Page>
  );
}