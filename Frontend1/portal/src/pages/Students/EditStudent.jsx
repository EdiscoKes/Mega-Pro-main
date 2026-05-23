// // src/pages/students/EditStudent.jsx
// import React, { useContext, useEffect, useState } from "react";
// import styled, { ThemeProvider } from "styled-components";
// import api from "../../api/api";
// import { useNavigate, useParams } from "react-router-dom";
// import { AuthContext } from "../Auth/AuthContext";

// const lightTheme = { /* same as above */ bg:"#f5f7fb", card:"#fff", text:"#0f172a", accent:"#3b82f6", muted:"#64748b", shadow:"0 6px 18px rgba(15,23,42,0.06)"};
// const darkTheme = { /* same as above */ bg:"#0b1220", card:"#0f1724", text:"#e6eef8", accent:"#60a5fa", muted:"#94a3b8", shadow:"0 6px 18px rgba(2,6,23,0.6)"};

// export default function EditStudent(){
//   const { user, loading } = useContext(AuthContext);
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [form, setForm] = useState(null);
//   const [saving, setSaving] = useState(false);
//   const [theme] = useState("light");

//   useEffect(()=> {
//     const load = async()=> {
//       try {
//         const res = await api.get(`/api/students/${id}`);
//         setForm(res.data);
//       } catch(err) {
//         console.error(err);
//       }
//     };
//     load();
//   }, [id]);

//   if (loading) return <Center>Verifying session...</Center>;
//   if (!user || (user.role !== "admin" && user.role !== "teacher")) return <Center>Unauthorized</Center>;
//   if (!form) return <Center>Loading student...</Center>;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       setSaving(true);
//       await api.put(`/api/students/${id}`, {
//         first_name: form.first_name,
//         last_name: form.last_name,
//         dob: form.dob,
//         gender: form.gender
//       });
//       navigate("/admin/students");
//     } catch(err) {
//       console.error("Update failed:", err?.response?.data || err);
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <ThemeProvider theme={theme==="light"? lightTheme: darkTheme}>
//       <Page>
//         <Card>
//           <H1>Edit Student</H1>
//           <Form onSubmit={handleSubmit}>
//             <Row>
//               <Input value={form.first_name} onChange={e=>setForm({...form, first_name: e.target.value})} required />
//               <Input value={form.last_name} onChange={e=>setForm({...form, last_name: e.target.value})} required />
//             </Row>
//             <Row>
//               <Input value={form.admission_no} disabled />
//               <Input type="date" value={form.dob||""} onChange={e=>setForm({...form, dob: e.target.value})} />
//             </Row>
//             <Row>
//               <Select value={form.gender} onChange={e=>setForm({...form, gender: e.target.value})}>
//                 <option value="">Select gender</option>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//                 <option value="Other">Other</option>
//               </Select>
//             </Row>

//             <Submit disabled={saving}>{saving? "Saving...": "Save"}</Submit>
//           </Form>
//         </Card>
//       </Page>
//     </ThemeProvider>
//   );
// }

// /* Reuse styled from Add Student (copy for simplicity) */

// const Page = styled.div` min-height:100vh; padding:28px; background:${({theme})=>theme.bg}; `;
// const Card = styled.div` max-width:860px; margin:0 auto; background:${({theme})=>theme.card}; color:${({theme})=>theme.text}; padding:26px; border-radius:14px; box-shadow:${({theme})=>theme.shadow}; `;
// const H1 = styled.h2` margin:0 0 18px 0; `;
// const Form = styled.form` display:flex; flex-direction:column; gap:12px; `;
// const Row = styled.div` display:flex; gap:12px; `;
// const Input = styled.input` padding:12px 14px; flex:1; border-radius:10px; border:1px solid #e6eef8; background:transparent; color:${({theme})=>theme.text}; `;
// const Select = styled.select` padding:12px 14px; border-radius:10px; border:1px solid #e6eef8; background:transparent; color:${({theme})=>theme.text}; `;
// const Submit = styled.button` margin-top:6px; padding:12px 16px; border-radius:10px; border:none; cursor:pointer; background:${({theme})=>theme.accent}; color:#fff; font-weight:700; `;
// const Center = styled.div` min-height:60vh; display:grid; place-items:center; color:${({theme})=>theme.muted}; `;





// // src/pages/students/EditStudent.jsx
// import React, { useContext, useEffect, useState } from "react";
// import styled, { ThemeProvider } from "styled-components";
// import api from "../../api/api";
// import { useNavigate, useParams } from "react-router-dom";
// import { AuthContext } from "../Auth/AuthContext";

// const lightTheme = {
//   bg: "#f5f7fb",
//   card: "#fff",
//   text: "#0f172a",
//   accent: "#3b82f6",
//   muted: "#64748b",
//   shadow: "0 6px 18px rgba(15,23,42,0.06)",
// };

// const darkTheme = {
//   bg: "#0b1220",
//   card: "#0f1724",
//   text: "#e6eef8",
//   accent: "#60a5fa",
//   muted: "#94a3b8",
//   shadow: "0 6px 18px rgba(2,6,23,0.6)",
// };

// export default function EditStudent() {
//   const { user, loading } = useContext(AuthContext);
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [form, setForm] = useState(null);
//   const [saving, setSaving] = useState(false);
//   const [theme] = useState("light");

//   useEffect(() => {
//     const load = async () => {
//       try {
//         const res = await api.get(`/api/students/${id}`);
//         setForm(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     load();
//   }, [id]);

//   if (loading) return <Center>Verifying session...</Center>;
//   if (!user || (user.role !== "admin" && user.role !== "teacher"))
//     return <Center>Unauthorized</Center>;
//   if (!form) return <Center>Loading student...</Center>;

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSaving(true);

//       await api.put(`/api/students/${id}`, {
//         first_name: form.first_name,
//         last_name: form.last_name,
//         dob: form.dob,
//         gender: form.gender,

//         // NEW FIELDS
//         allergies: form.allergies,
//         hobbies: form.hobbies,
//         medical_notes: form.medical_notes,
//         special_needs: form.special_needs,
//       });

//       navigate("/admin/students");
//     } catch (err) {
//       console.error("Update failed:", err?.response?.data || err);
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
//       <Page>
//         <Card>
//           <H1>Edit Student</H1>

//           <Form onSubmit={handleSubmit}>
//             <Row>
//               <Input
//                 value={form.first_name || ""}
//                 onChange={(e) =>
//                   setForm({ ...form, first_name: e.target.value })
//                 }
//                 required
//               />

//               <Input
//                 value={form.last_name || ""}
//                 onChange={(e) =>
//                   setForm({ ...form, last_name: e.target.value })
//                 }
//                 required
//               />
//             </Row>

//             <Row>
//               <Input value={form.admission_no || ""} disabled />

//               <Input
//                 type="date"
//                 value={form.dob || ""}
//                 onChange={(e) =>
//                   setForm({ ...form, dob: e.target.value })
//                 }
//               />
//             </Row>

//             <Row>
//               <Select
//                 value={form.gender || ""}
//                 onChange={(e) =>
//                   setForm({ ...form, gender: e.target.value })
//                 }
//               >
//                 <option value="">Select gender</option>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//                 <option value="Other">Other</option>
//               </Select>
//             </Row>

//             {/* ================= HEALTH INFO ================= */}
//             <SectionTitle>Health & Personal Information</SectionTitle>

//             <Textarea
//               placeholder="Allergies"
//               value={form.allergies || ""}
//               onChange={(e) =>
//                 setForm({ ...form, allergies: e.target.value })
//               }
//             />

//             <Textarea
//               placeholder="Hobbies"
//               value={form.hobbies || ""}
//               onChange={(e) =>
//                 setForm({ ...form, hobbies: e.target.value })
//               }
//             />

//             <Textarea
//               placeholder="Medical Notes"
//               value={form.medical_notes || ""}
//               onChange={(e) =>
//                 setForm({ ...form, medical_notes: e.target.value })
//               }
//             />

//             <Textarea
//               placeholder="Special Needs"
//               value={form.special_needs || ""}
//               onChange={(e) =>
//                 setForm({ ...form, special_needs: e.target.value })
//               }
//             />

//             <Submit disabled={saving}>
//               {saving ? "Saving..." : "Save"}
//             </Submit>
//           </Form>
//         </Card>
//       </Page>
//     </ThemeProvider>
//   );
// }

// /* ================= STYLES ================= */

// const Page = styled.div`
//   min-height: 100vh;
//   padding: 28px;
//   background: ${({ theme }) => theme.bg};
// `;

// const Card = styled.div`
//   max-width: 860px;
//   margin: 0 auto;
//   background: ${({ theme }) => theme.card};
//   color: ${({ theme }) => theme.text};
//   padding: 26px;
//   border-radius: 14px;
//   box-shadow: ${({ theme }) => theme.shadow};
// `;

// const H1 = styled.h2`
//   margin: 0 0 18px 0;
// `;

// const SectionTitle = styled.h3`
//   margin-top: 18px;
//   margin-bottom: 8px;
//   color: ${({ theme }) => theme.muted};
//   font-size: 1rem;
// `;

// const Form = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 12px;
// `;

// const Row = styled.div`
//   display: flex;
//   gap: 12px;
// `;

// const Input = styled.input`
//   padding: 12px 14px;
//   flex: 1;
//   border-radius: 10px;
//   border: 1px solid #e6eef8;
//   background: transparent;
//   color: ${({ theme }) => theme.text};
// `;

// const Select = styled.select`
//   padding: 12px 14px;
//   border-radius: 10px;
//   border: 1px solid #e6eef8;
//   background: transparent;
//   color: ${({ theme }) => theme.text};
// `;

// const Textarea = styled.textarea`
//   width: 100%;
//   min-height: 80px;
//   padding: 12px 14px;
//   border-radius: 10px;
//   border: 1px solid #e6eef8;
//   background: transparent;
//   color: ${({ theme }) => theme.text};
//   resize: vertical;
// `;

// const Submit = styled.button`
//   margin-top: 6px;
//   padding: 12px 16px;
//   border-radius: 10px;
//   border: none;
//   cursor: pointer;
//   background: ${({ theme }) => theme.accent};
//   color: white;
//   font-weight: 700;
// `;

// const Center = styled.div`
//   min-height: 60vh;
//   display: grid;
//   place-items: center;
//   color: ${({ theme }) => theme.muted};
// `;




// src/pages/students/EditStudent.jsx
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import api from "../../api/api";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../Auth/AuthContext";
import { useToast } from "../../components/Global/Toast";
import { FaUserEdit, FaArrowLeft, FaSave } from "react-icons/fa";

export default function EditStudent() {
  const { user, loading } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get(`/api/students/${id}`)
      .then(res => setForm(res.data))
      .catch(() => addToast("Failed to load student data", "error"));
  }, [id]);

  if (loading) return <Center>Verifying session…</Center>;
  if (!user || (user.role !== "admin" && user.role !== "teacher"))
    return <Center>Unauthorized</Center>;
  if (!form) return <Center>Loading student…</Center>;

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put(`/api/students/${id}`, {
        first_name: form.first_name,
        last_name: form.last_name,
        dob: form.dob,
        gender: form.gender,
        allergies: form.allergies,
        hobbies: form.hobbies,
        medical_notes: form.medical_notes,
        special_needs: form.special_needs,
      });
      addToast("Student updated successfully!", "success");
      navigate("/admin/students");
    } catch (err) {
      const msg = err?.response?.data?.message || "Failed to update student";
      addToast(msg, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Page>
      <Wrapper>

        {/* Page Header */}
        <PageTop>
          <BackBtn onClick={() => navigate("/admin/students")}>
            <FaArrowLeft />
          </BackBtn>
          <TitleGroup>
            <PageIcon><FaUserEdit /></PageIcon>
            <div>
              <PageTitle>Edit Student</PageTitle>
              <PageSub>#{form.admission_no} — {form.first_name} {form.last_name}</PageSub>
            </div>
          </TitleGroup>
        </PageTop>

        <Card>
          <Form onSubmit={handleSubmit}>

            {/* Basic Info */}
            <SectionHeading>Basic Information</SectionHeading>
            <FieldGrid>
              <Field>
                <Label>First Name <Req>*</Req></Label>
                <Input value={form.first_name || ""} onChange={set("first_name")} required placeholder="First name" />
              </Field>
              <Field>
                <Label>Last Name <Req>*</Req></Label>
                <Input value={form.last_name || ""} onChange={set("last_name")} required placeholder="Last name" />
              </Field>
              <Field>
                <Label>Admission Number</Label>
                <Input value={form.admission_no || ""} disabled />
              </Field>
              <Field>
                <Label>Date of Birth</Label>
                <Input type="date" value={form.dob || ""} onChange={set("dob")} />
              </Field>
              <Field full>
                <Label>Gender</Label>
                <Select value={form.gender || ""} onChange={set("gender")}>
                  <option value="">Select gender…</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </Select>
              </Field>
            </FieldGrid>

            {/* Health & Personal */}
            <SectionHeading>Health &amp; Personal Information</SectionHeading>
            <FieldGrid>
              <Field full>
                <Label>Allergies</Label>
                <Textarea
                  placeholder="List any known allergies…"
                  value={form.allergies || ""}
                  onChange={set("allergies")}
                />
              </Field>
              <Field full>
                <Label>Hobbies</Label>
                <Textarea
                  placeholder="What does this student enjoy doing?"
                  value={form.hobbies || ""}
                  onChange={set("hobbies")}
                />
              </Field>
              <Field full>
                <Label>Medical Notes</Label>
                <Textarea
                  placeholder="Any relevant medical conditions or notes…"
                  value={form.medical_notes || ""}
                  onChange={set("medical_notes")}
                />
              </Field>
              <Field full>
                <Label>Special Needs</Label>
                <Textarea
                  placeholder="Any special accommodations or learning needs…"
                  value={form.special_needs || ""}
                  onChange={set("special_needs")}
                />
              </Field>
            </FieldGrid>

            <FooterRow>
              <CancelBtn type="button" onClick={() => navigate("/admin/students")}>Cancel</CancelBtn>
              <SaveBtn type="submit" disabled={saving}>
                {saving ? "Saving…" : <><FaSave /> Save Changes</>}
              </SaveBtn>
            </FooterRow>

          </Form>
        </Card>
      </Wrapper>
    </Page>
  );
}

/* ══════════════════════════════════════════
   STYLES
══════════════════════════════════════════ */

const Page = styled.div`
  min-height: 100vh;
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;

const Wrapper = styled.div`
  max-width: 860px;
  margin: 0 auto;
`;

const PageTop = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
`;

const BackBtn = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  display: grid;
  place-items: center;
  font-size: 14px;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s;

  &:hover { border-color: ${({ theme }) => theme.primary}; color: ${({ theme }) => theme.primary}; }
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const PageIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 18px;
  flex-shrink: 0;
`;

const PageTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.2rem, 4vw, 1.6rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
`;

const PageSub = styled.p`
  margin: 2px 0 0;
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;

  @media (max-width: 480px) { padding: 18px 16px; border-radius: 14px; }
`;

const Form = styled.form``;

const SectionHeading = styled.h3`
  margin: 0 0 16px;
  font-size: 11.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: ${({ theme }) => theme.muted};
  padding-bottom: 10px;
  border-bottom: 1px solid ${({ theme }) => theme.border};

  &:not(:first-child) { margin-top: 28px; }
`;

const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 8px;

  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  ${({ full }) => full && "grid-column: 1 / -1;"}
`;

const Label = styled.label`
  font-size: 12px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.muted};
`;

const Req = styled.span`color: #ef4444;`;

const inputBase = `
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid;
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  outline: none;
  width: 100%;
  box-sizing: border-box;
  transition: border-color 0.2s, background 0.35s;
`;

const Input = styled.input`
  ${inputBase}
  border-color: ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};

  &:focus { border-color: ${({ theme }) => theme.primary}; background: ${({ theme }) => theme.surface}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background: ${({ theme }) => theme.background};
  }
`;

const Select = styled.select`
  ${inputBase}
  border-color: ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  cursor: pointer;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
`;

const Textarea = styled.textarea`
  ${inputBase}
  border-color: ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  min-height: 90px;
  resize: vertical;
  line-height: 1.6;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }
`;

const FooterRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.border};

  @media (max-width: 480px) { flex-direction: column-reverse; }
`;

const CancelBtn = styled.button`
  padding: 12px 22px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent;
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: ${({ theme }) => theme.hoverBg}; }

  @media (max-width: 480px) { width: 100%; text-align: center; }
`;

const SaveBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0,0,0,0.15);
  transition: opacity 0.2s, transform 0.15s;

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  @media (max-width: 480px) { width: 100%; }
`;

const Center = styled.div`
  min-height: 60vh;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.muted};
`;