// // src/pages/subjects/SubjectsPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import styled, { keyframes } from "styled-components";
// import { AuthContext } from "../pages/Auth/AuthContext.jsx";
// import api from "../api/api.js";
// import {
//   FaPlus,
//   FaEdit,
//   FaTrash,
//   FaBook,
//   FaSearch,
//   FaTimes,
// } from "react-icons/fa";

// const fadeIn = keyframes`
//   from { opacity: 0; transform: translateY(20px); }
//   to { opacity: 1; transform: translateY(0); }
// `;

// const Page = styled.div`
//   min-height: 100vh;
//   padding: 2rem;
//   background: ${({ theme }) => theme.bg};
//   color: ${({ theme }) => theme.text};
//   animation: ${fadeIn} 0.5s ease-out;
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 2rem;
//   flex-wrap: wrap;
//   gap: 1rem;
// `;

// const Title = styled.h1`
//   font-size: 2.4rem;
//   font-weight: 800;
//   background: linear-gradient(90deg, #8b5cf6, #ec4899);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
// `;

// const SearchInput = styled.input`
//   padding: 0.9rem 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.input || theme.bg};
//   color: ${({ theme }) => theme.text};
//   font-size: 1rem;
//   width: 320px;
//   &:focus {
//     outline: none;
//     border-color: #8b5cf6;
//     box-shadow: 0 0 0 3px #8b5cf633;
//   }
// `;

// const AddBtn = styled.button`
//   background: linear-gradient(135deg, #8b5cf6, #ec4899);
//   color: white;
//   padding: 0.9rem 1.8rem;
//   border-radius: 12px;
//   border: none;
//   cursor: pointer;
//   font-weight: 600;
//   font-size: 1.1rem;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   box-shadow: 0 6px 20px rgba(139, 92, 246, 0.3);
//   transition: all 0.3s;
//   &:hover {
//     transform: translateY(-4px);
//     box-shadow: 0 12px 30px rgba(139, 92, 246, 0.4);
//   }
// `;

// const Grid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
//   gap: 1.8rem;
// `;

// const hexToRgba = (hex, alpha = 0.15) => {
//   if (!hex) return "rgba(139, 92, 246, 0.15)";
//   const clean = hex.replace("#", "");
//   const r = parseInt(clean.substring(0, 2), 16) || 139;
//   const g = parseInt(clean.substring(2, 4), 16) || 92;
//   const b = parseInt(clean.substring(4, 6), 16) || 246;
//   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
// };

// const SubjectCard = styled.div`
//   background: ${({ color }) => hexToRgba(color)};
//   border-radius: 18px;
//   padding: 1.8rem;
//   box-shadow: ${({ theme }) => theme.shadow};
//   border: 1px solid ${({ theme }) => theme.border};
//   transition: all 0.3s ease;
//   position: relative;
//   overflow: hidden;

//   &:hover {
//     transform: translateY(-10px);
//     box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
//   }

//   &::before {
//     content: "";
//     position: absolute;
//     top: 0;
//     left: 0;
//     width: 8px;
//     height: 100%;
//     background: ${({ color }) => color || "#8b5cf6"};
//   }
// `;

// const SubjectName = styled.h3`
//   font-size: 1.5rem;
//   font-weight: 700;
//   margin: 0 0 0.5rem;
//   color: ${({ theme }) => theme.text};
// `;

// const SubjectCode = styled.p`
//   font-family: 'Courier New', monospace;
//   background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#e2e8f0"};
//   padding: 0.5rem 1rem;
//   border-radius: 12px;
//   display: inline-block;
//   font-weight: bold;
//   font-size: 1rem;
//   color: #8b5cf6;
//   margin: 0.5rem 0;
// `;

// const Description = styled.p`
//   color: ${({ theme }) => theme.muted};
//   font-size: 0.98rem;
//   line-height: 1.5;
//   margin-top: 1rem;
// `;

// const Actions = styled.div`
//   display: flex;
//   gap: 1rem;
//   margin-top: 1.5rem;
// `;

// const ActionBtn = styled.button`
//   padding: 0.7rem;
//   border-radius: 12px;
//   border: none;
//   cursor: pointer;
//   background: ${({ danger }) => (danger ? "#ef4444" : "#f59e0b")};
//   color: white;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   transition: all 0.2s;
//   &:hover {
//     transform: scale(1.1);
//   }
// `;

// // Modal Styles
// const ModalOverlay = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0, 0, 0, 0.75);
//   backdrop-filter: blur(10px);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   z-index: 1000;
// `;

// const Modal = styled.div`
//   background: ${({ theme }) => theme.card};
//   border-radius: 20px;
//   padding: 2.5rem;
//   width: 90%;
//   max-width: 550px;
//   max-height: 85vh;
//   overflow-y: auto;
//   box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3);
//   position: relative;
// `;

// const CloseBtn = styled.button`
//   position: absolute;
//   top: 1.2rem;
//   right: 1.2rem;
//   background: none;
//   border: none;
//   font-size: 1.8rem;
//   color: ${({ theme }) => theme.muted};
//   cursor: pointer;
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.input || theme.bg};
//   color: ${({ theme }) => theme.text};
//   margin-bottom: 1.2rem;
//   font-size: 1rem;
//   &:focus {
//     outline: none;
//     border-color: #8b5cf6;
//     box-shadow: 0 0 0 3px #8b5cf633;
//   }
// `;

// const Textarea = styled.textarea`
//   width: 100%;
//   padding: 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.input || theme.bg};
//   color: ${({ theme }) => theme.text};
//   min-height: 110px;
//   resize: vertical;
//   margin-bottom: 1.2rem;
//   font-size: 1rem;
//   &:focus {
//     outline: none;
//     border-color: #8b5cf6;
//     box-shadow: 0 0 0 3px #8b5cf633;
//   }
// `;

// const SubmitBtn = styled.button`
//   width: 100%;
//   padding: 1.1rem;
//   background: linear-gradient(135deg, #8b5cf6, #ec4899);
//   color: white;
//   border: none;
//   border-radius: 12px;
//   font-weight: 600;
//   font-size: 1.1rem;
//   cursor: pointer;
//   transition: all 0.3s;
//   &:hover {
//     transform: translateY(-3px);
//     box-shadow: 0 10px 25px rgba(139, 92, 246, 0.4);
//   }
//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//   }
// `;

// const Alert = styled.div`
//   padding: 1rem;
//   border-radius: 12px;
//   margin-bottom: 1.2rem;
//   text-align: center;
//   background: ${({ success }) => (success ? "#dcfce7" : "#fee2e2")};
//   color: ${({ success }) => (success ? "#166534" : "#b91c1c")};
//   border: 1px solid ${({ success }) => (success ? "#86efac" : "#fca5a5")};
//   font-weight: 500;
// `;

// const EmptyState = styled.div`
//   grid-column: 1 / -1;
//   text-align: center;
//   padding: 4rem 2rem;
//   color: ${({ theme }) => theme.muted};
//   font-size: 1.2rem;
// `;

// // Colors for subjects
// const subjectColors = [
//   "#8b5cf6", "#ec4899", "#3b82f6", "#10b981",
//   "#f59e0b", "#ef4444", "#6366f1", "#14b8a6"
// ];

// const getSubjectColor = (id) => {
//   if (!id) return subjectColors[0];
//   let hash = 0;
//   for (let i = 0; i < id.length; i++) {
//     hash = id.charCodeAt(i) + ((hash << 5) - hash);
//   }
//   return subjectColors[Math.abs(hash) % subjectColors.length];
// };

// export default function SubjectsPage() {
//   const { user, loading } = useContext(AuthContext);
//   const [subjects, setSubjects] = useState([]);
//   const [search, setSearch] = useState("");
//   const [modal, setModal] = useState(null); // 'create', 'create', 'edit'
//   const [selectedSubject, setSelectedSubject] = useState(null);
//   const [formData, setFormData] = useState({ name: "", code: "", description: "" });
//   const [busy, setBusy] = useState(false);
//   const [msg, setMsg] = useState({ text: "", success: false });

//   useEffect(() => {
//     if (user) fetchSubjects();
//   }, [user]);

//   const fetchSubjects = async () => {
//     try {
//       const res = await api.get("/api/subjects");
//       setSubjects(res.data || []);
//     } catch (err) {
//       console.error("Failed to load subjects", err);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     setMsg({ text: "", success: false });

//     try {
//       if (modal === "create") {
//         await api.post("/api/subjects", formData);
//         setMsg({ text: "Subject created successfully!", success: true });
//       } else if (modal === "edit") {
//         await api.put(`/api/subjects/${selectedSubject.id}`, formData);
//         setMsg({ text: "Subject updated!", success: true });
//       }

//       setTimeout(() => {
//         setModal(null);
//         setFormData({ name: "", code: "", description: "" });
//         fetchSubjects();
//       }, 1500);
//     } catch (err) {
//       setMsg({
//         text: err.response?.data?.message || "Operation failed",
//         success: false,
//       });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this subject permanently?")) return;
//     try {
//       await api.delete(`/api/subjects/${id}`);
//       fetchSubjects();
//     } catch (err) {
//       alert("Failed to delete subject");
//     }
//   };

//   const openEditModal = (subject) => {
//     setSelectedSubject(subject);
//     setFormData({
//       name: subject.name,
//       code: subject.code,
//       description: subject.description || "",
//     });
//     setModal("edit");
//   };

//   const filteredSubjects = subjects.filter(
//     (s) =>
//       s.name?.toLowerCase().includes(search.toLowerCase()) ||
//       s.code?.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading) return <Page><Alert>Loading...</Alert></Page>;
//   if (!user || user.role !== "admin")
//     return <Page><Alert>Access Denied</Alert></Page>;

//   return (
//     <Page>
//       <Header>
//         <div>
//           <Title>Subject Management</Title>
//           <p style={{ color: "var(--muted)", marginTop: "0.5rem" }}>
//             Manage all subjects in the school
//           </p>
//         </div>

//         <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
//           <SearchInput
//             type="text"
//             placeholder="Search subjects..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <AddBtn onClick={() => {
//             setModal("create");
//             setFormData({ name: "", code: "", description: "" });
//             setMsg({ text: "", success: false });
//           }}>
//             <FaPlus /> Add Subject
//           </AddBtn>
//         </div>
//       </Header>

//       {filteredSubjects.length === 0 ? (
//         <EmptyState>
//           <FaBook style={{ fontSize: "4rem", marginBottom: "1rem", opacity: 0.3 }} />
//           <h3>No subjects found</h3>
//           <p>Try adjusting your search or add a new subject</p>
//         </EmptyState>
//       ) : (
//         <Grid>
//           {filteredSubjects.map((subject) => (
//             <SubjectCard key={subject.id} color={getSubjectColor(subject.id)}>
//               <SubjectName>{subject.name}</SubjectName>
//               <SubjectCode>{subject.code}</SubjectCode>
//               <Description>
//                 {subject.description || "No description provided"}
//               </Description>

//               <Actions>
//                 <ActionBtn onClick={() => openEditModal(subject)}>
//                   <FaEdit />
//                 </ActionBtn>
//                 <ActionBtn danger onClick={() => handleDelete(subject.id)}>
//                   <FaTrash />
//                 </ActionBtn>
//               </Actions>
//             </SubjectCard>
//           ))}
//         </Grid>
//       )}

//       {/* Modal */}
//       {modal && (
//         <ModalOverlay onClick={() => !busy && setModal(null)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <CloseBtn onClick={() => !busy && setModal(null)}>
//               <FaTimes />
//             </CloseBtn>

//             <h2 style={{ fontSize: "1.9rem", marginBottom: "1.5rem" }}>
//               {modal === "create" ? "Create New Subject" : "Edit Subject"}
//             </h2>

//             {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}

//             <form onSubmit={handleSubmit}>
//               <Input
//                 placeholder="Subject Name (e.g. Mathematics)"
//                 value={formData.name}
//                 onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                 required
//               />
//               <Input
//                 placeholder="Subject Code (e.g. MATH)"
//                 value={formData.code}
//                 onChange={(e) => setFormData({ ...formData, code: e.target.value })}
//                 required
//               />
//               <Textarea
//                 placeholder="Description (optional)"
//                 value={formData.description}
//                 onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//               />

//               <SubmitBtn type="submit" disabled={busy}>
//                 {busy
//                   ? "Saving..."
//                   : modal === "create"
//                     ? "Create Subject"
//                     : "Update Subject"}
//               </SubmitBtn>
//             </form>
//           </Modal>
//         </ModalOverlay>
//       )}
//     </Page>
//   );
// }





// src/pages/subjects/SubjectsPage.jsx
import React, { useState, useEffect, useContext } from "react";
import styled, { keyframes, css } from "styled-components";
import { AuthContext } from "./Auth/AuthContext.jsx";
import { useToast } from "../components/Global/Toast.jsx";
import api from "../api/api.js";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaBook,
  FaSearch,
  FaTimes,
  FaGraduationCap,
  FaLayerGroup,
} from "react-icons/fa";

/* =============================================
   KEYFRAMES
============================================= */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0);    }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.92); }
  to   { opacity: 1; transform: scale(1);    }
`;

const shimmerSlide = keyframes`
  from { transform: translateX(-100%); }
  to   { transform: translateX(100%);  }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

/* =============================================
   LAYOUT
============================================= */

const Page = styled.div`
  min-height: 100vh;
  padding: 1.5rem 1rem;
  background: ${({ theme }) => theme.background || theme.bg};
  color: ${({ theme }) => theme.text};

  @media (min-width: 640px)  { padding: 2rem 1.5rem; }
  @media (min-width: 1024px) { padding: 2.5rem 2.5rem; }
`;

/* =============================================
   PAGE HEADER
============================================= */

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-bottom: 2rem;
  animation: ${fadeUp} 0.45s ease both;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
`;

const TitleBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const TitleIcon = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  color: white;
  flex-shrink: 0;
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.35);

  @media (max-width: 480px) {
    width: 44px;
    height: 44px;
    font-size: 1.1rem;
    border-radius: 12px;
  }
`;

const TitleText = styled.div``;

const Title = styled.h1`
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  font-weight: 800;
  background: linear-gradient(90deg, #6366f1, #a855f7, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
  margin: 0;
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 0.9rem;
  margin: 4px 0 0;
`;

/* =============================================
   CONTROLS ROW
============================================= */

const Controls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;

  @media (min-width: 480px) {
    flex-direction: row;
    align-items: center;
    width: auto;
  }
`;

const SearchWrap = styled.div`
  position: relative;
  flex: 1;

  @media (min-width: 480px) { min-width: 220px; max-width: 320px; }
`;

const SearchIcon = styled(FaSearch)`
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.muted};
  font-size: 0.85rem;
  pointer-events: none;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface || theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  font-size: 0.95rem;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder { color: ${({ theme }) => theme.muted}; }

  &:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.18);
  }
`;

const AddBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0.75rem 1.4rem;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: white;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 6px 18px rgba(99, 102, 241, 0.35);
  transition: transform 0.2s, box-shadow 0.2s;
  flex-shrink: 0;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 28px rgba(99, 102, 241, 0.45);
  }
  &:active { transform: translateY(-1px); }
`;

/* =============================================
   STATS BAR
============================================= */

const StatsBar = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.8rem;
  flex-wrap: wrap;
  animation: ${fadeUp} 0.45s 0.1s ease both;
`;

const StatPill = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0.5rem 1rem;
  border-radius: 100px;
  background: ${({ theme }) => theme.surface || theme.card || "rgba(99,102,241,0.08)"};
  border: 1px solid ${({ theme }) => theme.border};
  font-size: 0.85rem;
  font-weight: 600;
  color: ${({ theme }) => theme.muted};

  span {
    color: #6366f1;
    font-weight: 800;
    font-size: 1rem;
  }
`;

/* =============================================
   GRID
============================================= */

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  animation: ${fadeUp} 0.45s 0.15s ease both;

  @media (min-width: 540px)  { grid-template-columns: repeat(2, 1fr); }
  @media (min-width: 900px)  { grid-template-columns: repeat(3, 1fr); gap: 1.4rem; }
  @media (min-width: 1280px) { grid-template-columns: repeat(4, 1fr); }
`;

/* =============================================
   SUBJECT CARD
============================================= */

const hexToRgba = (hex, alpha = 0.12) => {
  if (!hex) return `rgba(99,102,241,${alpha})`;
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16) || 99;
  const g = parseInt(c.substring(2, 4), 16) || 102;
  const b = parseInt(c.substring(4, 6), 16) || 241;
  return `rgba(${r},${g},${b},${alpha})`;
};

const subjectColors = [
  "#6366f1", "#a855f7", "#ec4899", "#3b82f6",
  "#10b981", "#f59e0b", "#ef4444", "#14b8a6",
];

const getColor = (id) => {
  if (!id) return subjectColors[0];
  let h = 0;
  for (let i = 0; i < id.length; i++) h = id.charCodeAt(i) + ((h << 5) - h);
  return subjectColors[Math.abs(h) % subjectColors.length];
};

const Card = styled.div`
  position: relative;
  border-radius: 18px;
  padding: 1.4rem;
  background: ${({ theme }) => theme.card || theme.surface || "rgba(255,255,255,0.04)"};
  border: 1px solid ${({ theme }) => theme.border};
  overflow: hidden;
  transition: transform 0.25s, box-shadow 0.25s;
  cursor: default;

  /* Coloured top bar */
  &::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 4px;
    background: ${({ $color }) => $color || "#6366f1"};
  }

  /* Soft glow bg */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: ${({ $color }) => hexToRgba($color, 0.07)};
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.18);
  }

  @media (max-width: 480px) {
    border-radius: 14px;
    padding: 1.2rem;
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
`;

const SubjectIcon = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: ${({ $color }) => hexToRgba($color, 0.25)};
  border: 1.5px solid ${({ $color }) => hexToRgba($color, 0.5)};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ $color }) => $color};
  font-size: 1.05rem;
  flex-shrink: 0;
`;

const CodeBadge = styled.span`
  font-family: "Courier New", monospace;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 8px;
  background: ${({ $color }) => hexToRgba($color, 0.18)};
  color: ${({ $color }) => $color};
  border: 1px solid ${({ $color }) => hexToRgba($color, 0.4)};
  letter-spacing: 0.5px;
`;

const SubjectName = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  margin: 8px 0 6px;
  color: ${({ theme }) => theme.text};
  line-height: 1.25;

  @media (max-width: 480px) { font-size: 1rem; }
`;

const Description = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 0.85rem;
  line-height: 1.55;
  margin: 0 0 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const CardActions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: auto;
`;

const ActionBtn = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0.6rem;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 600;
  transition: transform 0.18s, opacity 0.18s;

  ${({ $variant }) => $variant === "edit" && css`
    background: rgba(99,102,241,0.12);
    color: #6366f1;
    border: 1px solid rgba(99,102,241,0.25);
    &:hover { background: rgba(99,102,241,0.22); transform: scale(1.04); }
  `}

  ${({ $variant }) => $variant === "delete" && css`
    background: rgba(239,68,68,0.1);
    color: #ef4444;
    border: 1px solid rgba(239,68,68,0.2);
    &:hover { background: rgba(239,68,68,0.2); transform: scale(1.04); }
  `}
`;

/* =============================================
   EMPTY STATE
============================================= */

const EmptyState = styled.div`
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  text-align: center;
  color: ${({ theme }) => theme.muted};
  gap: 12px;
`;

const EmptyIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 20px;
  background: rgba(99,102,241,0.08);
  border: 1.5px dashed rgba(99,102,241,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: rgba(99,102,241,0.5);
  margin-bottom: 8px;
`;

/* =============================================
   MODAL
============================================= */

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.65);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
  padding: 0;

  @media (min-width: 640px) {
    align-items: center;
    padding: 1rem;
  }
`;

const ModalBox = styled.div`
  background: ${({ theme }) => theme.card || theme.surface || "#1e1e2e"};
  border-radius: 24px 24px 0 0;
  padding: 2rem 1.5rem 2.5rem;
  width: 100%;
  max-height: 92vh;
  overflow-y: auto;
  animation: ${scaleIn} 0.28s ease;
  position: relative;

  @media (min-width: 640px) {
    border-radius: 24px;
    max-width: 520px;
    padding: 2.5rem;
  }
`;

/* Drag handle for mobile bottom sheet feel */
const DragHandle = styled.div`
  width: 40px;
  height: 4px;
  background: ${({ theme }) => theme.border};
  border-radius: 4px;
  margin: 0 auto 1.5rem;

  @media (min-width: 640px) { display: none; }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.8rem;
`;

const ModalTitle = styled.h2`
  font-size: 1.4rem;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  margin: 0;

  @media (max-width: 480px) { font-size: 1.2rem; }
`;

const CloseBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: none;
  cursor: pointer;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  transition: background 0.18s, color 0.18s;
  flex-shrink: 0;

  &:hover {
    background: rgba(239,68,68,0.1);
    color: #ef4444;
    border-color: rgba(239,68,68,0.3);
  }
`;

const FieldLabel = styled.label`
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 6px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.9rem 1rem;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface || theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  margin-bottom: 1.2rem;
  font-size: 0.95rem;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.18);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 0.9rem 1rem;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface || theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  min-height: 100px;
  resize: vertical;
  margin-bottom: 1.2rem;
  font-size: 0.95rem;
  box-sizing: border-box;
  font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.18);
  }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #6366f1, #a855f7);
  color: white;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(99,102,241,0.4);
  }
  &:disabled { opacity: 0.65; cursor: not-allowed; }

  /* shimmer on load */
  ${({ $busy }) => $busy && css`
    &::after {
      content: "";
      position: absolute;
      top: 0; left: 0;
      width: 60%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      animation: ${shimmerSlide} 1.1s linear infinite;
    }
  `}
`;

const BtnInner = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const SpinnerRing = styled.span`
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255,255,255,0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: ${spin} 0.75s linear infinite;
  display: inline-block;
`;

const AnimatedCard = styled(Card)`
  animation: ${fadeUp} 0.4s ease both;
  animation-delay: ${({ $delay }) => $delay}s;
`;
/* =============================================
   COMPONENT
============================================= */

export default function SubjectsPage() {
  const { user, loading } = useContext(AuthContext);
  const { addToast } = useToast();

  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);       // 'create' | 'edit'
  const [selectedSubject, setSelected] = useState(null);
  const [formData, setFormData] = useState({ name: "", code: "", description: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (user) fetchSubjects(); }, [user]);

  const fetchSubjects = async () => {
    try {
      const res = await api.get("/api/subjects");
      setSubjects(res.data || []);
    } catch {
      addToast("Failed to load subjects", "error");
    }
  };

  const openCreate = () => {
    setFormData({ name: "", code: "", description: "" });
    setSelected(null);
    setModal("create");
  };

  const openEdit = (subject) => {
    setSelected(subject);
    setFormData({ name: subject.name, code: subject.code, description: subject.description || "" });
    setModal("edit");
  };

  const closeModal = () => { if (!busy) setModal(null); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (modal === "create") {
        await api.post("/api/subjects", formData);
        addToast("Subject created successfully!", "success");
      } else {
        await api.put(`/api/subjects/${selectedSubject.id}`, formData);
        addToast("Subject updated!", "success");
      }
      closeModal();
      fetchSubjects();
    } catch (err) {
      const msg = err?.response?.data?.message || "Operation failed. Please try again.";
      addToast(msg, "error");
    } finally {
      setBusy(false);
    }
  };

  // const handleDelete = async (id, name) => {
  //   if (!window.confirm(`Delete "${name}" permanently? This cannot be undone.`)) return;
  //   try {
  //     await api.delete(`/api/subjects/${id}`);
  //     addToast("Subject deleted.", "success");
  //     fetchSubjects();
  //   } catch {
  //     addToast("Failed to delete subject.", "error");
  //   }
  // };

  // WITH this:
  const [pendingSubjectDelete, setPendingSubjectDelete] = useState(null);

  const handleDelete = async (id, name) => {
    if (pendingSubjectDelete !== id) {
      setPendingSubjectDelete(id);
      addToast(`Click delete again to confirm removal of "${name}"`, "warning");
      setTimeout(() => setPendingSubjectDelete(null), 4000);
      return;
    }
    try {
      await api.delete(`/api/subjects/${id}`);
      addToast("Subject deleted.", "success");
      setPendingSubjectDelete(null);
      fetchSubjects();
    } catch {
      addToast("Failed to delete subject.", "error");
    }
  };

  const filtered = subjects.filter(
    (s) =>
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.code?.toLowerCase().includes(search.toLowerCase())
  );

  /* ── guards ── */
  if (loading) return (
    <Page style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <SpinnerRing style={{ width: 32, height: 32, borderWidth: 3, borderTopColor: "#6366f1", borderColor: "rgba(99,102,241,0.2)" }} />
    </Page>
  );
  if (!user || user.role !== "admin") return (
    <Page style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: "3rem" }}>🔒</div>
      <p style={{ fontWeight: 700 }}>Access Denied</p>
    </Page>
  );

  return (
    <Page>

      {/* ── HEADER ── */}
      <Header>
        <TitleBlock>
          <TitleIcon><FaGraduationCap /></TitleIcon>
          <TitleText>
            <Title>Subjects</Title>
            <Subtitle>Manage all school subjects</Subtitle>
          </TitleText>
        </TitleBlock>

        <Controls>
          <SearchWrap>
            <SearchIcon />
            <SearchInput
              type="text"
              placeholder="Search subjects…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </SearchWrap>
          <AddBtn onClick={openCreate}>
            <FaPlus size={12} /> Add Subject
          </AddBtn>
        </Controls>
      </Header>

      {/* ── STATS BAR ── */}
      <StatsBar>
        <StatPill>
          <FaLayerGroup size={13} />
          <span>{subjects.length}</span> total
        </StatPill>
        {search && (
          <StatPill>
            <FaSearch size={11} />
            <span>{filtered.length}</span> results
          </StatPill>
        )}
      </StatsBar>

      {/* ── GRID ── */}
      {filtered.length === 0 ? (
        <Grid>
          <EmptyState>
            <EmptyIcon><FaBook /></EmptyIcon>
            <strong style={{ fontSize: "1.1rem" }}>
              {search ? "No matching subjects" : "No subjects yet"}
            </strong>
            {/* <p style={{ fontSize: "0.9rem", maxWidth: 280 }}>
              {search
                ? "Try a different search term"
                : "Click "Add Subject" to create your first subject"}
            </p> */}

            <p style={{ fontSize: "0.9rem", maxWidth: 280 }}>
              {search
                ? "Try a different search term"
                : "Click \"Add Subject\" to create your first subject"}
            </p>

          </EmptyState>
        </Grid>
      ) : (
        <Grid>
          {filtered.map((subject, i) => {
            const color = getColor(subject.id);
            return (
              // <Card
              //   key={subject.id}
              //   $color={color}
              //   style={{ animationDelay: `${i * 0.04}s`, animation: `${fadeUp} 0.4s ease both` }}
              // >
              <AnimatedCard
                key={subject.id}
                $color={color}
                $delay={i * 0.04}
              >
                <CardTop>
                  <SubjectIcon $color={color}><FaBook /></SubjectIcon>
                  <CodeBadge $color={color}>{subject.code}</CodeBadge>
                </CardTop>

                <SubjectName>{subject.name}</SubjectName>
                <Description>{subject.description || "No description provided."}</Description>

                <CardActions>
                  <ActionBtn $variant="edit" onClick={() => openEdit(subject)}>
                    <FaEdit size={12} /> Edit
                  </ActionBtn>
                  <ActionBtn $variant="delete" onClick={() => handleDelete(subject.id, subject.name)}>
                    <FaTrash size={12} /> Delete
                  </ActionBtn>
                </CardActions>
              </AnimatedCard>
            );
          })}
        </Grid>
      )}

      {/* ── MODAL ── */}
      {modal && (
        <Overlay onClick={closeModal}>
          <ModalBox onClick={(e) => e.stopPropagation()}>
            <DragHandle />

            <ModalHeader>
              <ModalTitle>
                {modal === "create" ? "➕ New Subject" : "✏️ Edit Subject"}
              </ModalTitle>
              <CloseBtn onClick={closeModal} disabled={busy}>
                <FaTimes />
              </CloseBtn>
            </ModalHeader>

            <form onSubmit={handleSubmit}>
              <FieldLabel>Subject Name *</FieldLabel>
              <Input
                placeholder="e.g. Mathematics"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />

              <FieldLabel>Subject Code *</FieldLabel>
              <Input
                placeholder="e.g. MATH101"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                required
              />

              <FieldLabel>Description</FieldLabel>
              <Textarea
                placeholder="Optional — a short description of this subject"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />

              <SubmitBtn type="submit" disabled={busy} $busy={busy}>
                <BtnInner>
                  {busy && <SpinnerRing />}
                  {busy ? "Saving…" : modal === "create" ? "Create Subject" : "Save Changes"}
                </BtnInner>
              </SubmitBtn>
            </form>
          </ModalBox>
        </Overlay>
      )}
    </Page>
  );
}