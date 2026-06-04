


// // src/pages/classes/ClassesPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
// import styled, { keyframes } from "styled-components";
// import { AuthContext } from "../pages/Auth/AuthContext.jsx";
// import api from "../api/api.js";
// import { FaPlus, FaEdit, FaTrash, FaUserTie, FaTimes, FaUsers, FaBook } from "react-icons/fa";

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
//   font-size: 2.2rem;
//   font-weight: 800;
//   background: linear-gradient(90deg, ${({ theme }) => theme.accent}, #8b5cf6);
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
//   max-width: 300px;
//   &:focus {
//     outline: none;
//     border-color: ${({ theme }) => theme.accent};
//     box-shadow: 0 0 0 3px ${({ theme }) => theme.accent}33;
//   }
// `;

// const ButtonGroup = styled.div`
//   display: flex;
//   gap: 1rem;
// `;

// const AddBtn = styled.button`
//   background: ${({ theme }) => theme.accent};
//   color: white;
//   padding: 0.9rem 1.5rem;
//   border-radius: 12px;
//   border: none;
//   cursor: pointer;
//   font-weight: 600;
//   font-size: 1rem;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
//   transition: all 0.3s;

//   &:hover {
//     transform: translateY(-3px);
//     box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
//   }
// `;

// const Grid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
//   gap: 1.5rem;
// `;

// // const hexToRgba = (hex, alpha) => {
// //   const r = parseInt(hex.slice(1, 3), 16);
// //   const g = parseInt(hex.slice(3, 5), 16);
// //   const b = parseInt(hex.slice(5, 7), 16);
// //   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
// // };
// const colors = ["#3b82f6", "#10b981", "#8b5cf6", "#ec4899", "#f59e0b", "#ef4444", "#6366f1"];

// // SAFE VERSION of hexToRgba
// const hexToRgba = (hex, alpha) => {
//   if (!hex || typeof hex !== "string" || !hex.startsWith("#") || hex.length < 7) {
//     return `rgba(0,0,0,${alpha})`;
//   }

//   const r = parseInt(hex.slice(1, 3), 16);
//   const g = parseInt(hex.slice(3, 5), 16);
//   const b = parseInt(hex.slice(5, 7), 16);
//   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
// };

// const ClassCard = styled.div`
//   background: ${props => hexToRgba(props.color || "#3b82f6", 0.15)};
//   border-radius: 16px;
//   padding: 1.5rem;
//   box-shadow: ${({ theme }) => theme.shadow};
//   border: 1px solid ${({ theme }) => theme.border};
//   transition: all 0.3s;
//   position: relative;
//   overflow: hidden;
//   cursor: pointer;

//   &:hover {
//     transform: translateY(-8px);
//     box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
//   }

//   &::before {
//     content: "";
//     position: absolute;
//     top: 0;
//     left: 0;
//     width: 6px;
//     height: 100%;
//     background: ${props => props.color || "#3b82f6"};
//   }
// `;




// // const ClassCard = styled.div`
// //   background: ${props => hexToRgba(props.color, 0.15)};
// //   border-radius: 16px;
// //   padding: 1.5rem;
// //   box-shadow: ${({ theme }) => theme.shadow};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   transition: all 0.3s;
// //   position: relative;
// //   overflow: hidden;
// //   cursor: pointer;

// //   &:hover {
// //     transform: translateY(-8px);
// //     box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
// //   }

// //   &::before {
// //     content: "";
// //     position: absolute;
// //     top: 0;
// //     left: 0;
// //     width: 6px;
// //     height: 100%;
// //     background: ${props => props.color};
// //   }
// // `;

// const ClassName = styled.h3`
//   font-size: 1.4rem;
//   font-weight: 700;
//   margin: 0 0 0.5rem;
// `;

// const ClassCode = styled.p`
//   font-family: 'Courier New', monospace;
//   background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#e2e8f0"};
//   padding: 0.4rem 0.8rem;
//   border-radius: 8px;
//   display: inline-block;
//   font-weight: bold;
//   font-size: 0.9rem;
//   color: ${({ theme }) => theme.accent};
// `;

// const Info = styled.p`
//   margin: 0.5rem 0;
//   font-size: 0.95rem;
//   color: ${({ theme }) => theme.muted};
//   display: flex;
//   align-items: center;
//   gap: 0.5rem;
// `;

// const TeacherTag = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   background: ${({ theme }) => theme.accent}22;
//   color: ${({ theme }) => theme.accent};
//   padding: 0.4rem 0.8rem;
//   border-radius: 50px;
//   font-size: 0.85rem;
//   font-weight: 600;
//   margin-top: 0.8rem;
// `;

// const Actions = styled.div`
//   display: flex;
//   gap: 0.8rem;
//   margin-top: 1rem;
// `;

// const ActionBtn = styled.button.withConfig({
//   shouldForwardProp: (prop) => !["danger", "edit"].includes(prop)
// })`
//   padding: 0.6rem;
//   border-radius: 10px;
//   border: none;
//   cursor: pointer;
//   background: ${({ danger, edit }) =>
//     danger ? "#ef4444" : edit ? "#f59e0b" : "#10b981"};
//   color: white;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   transition: all 0.2s;

//   &:hover {
//     transform: scale(1.1);
//   }
// `;

// const ModalOverlay = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0, 0, 0, 0.7);
//   backdrop-filter: blur(8px);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   z-index: 1000;
//   animation: ${fadeIn} 0.3s ease-out;
// `;

// const Modal = styled.div`
//   background: ${({ theme }) => theme.card};
//   border-radius: 20px;
//   padding: 2rem;
//   width: 90%;
//   max-width: 800px;
//   box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
//   position: relative;
//   animation: ${fadeIn} 0.4s ease-out;
//   max-height: 80vh;
//   overflow-y: auto;
// `;

// const CloseBtn = styled.button`
//   position: absolute;
//   top: 1rem;
//   right: 1rem;
//   background: none;
//   border: none;
//   font-size: 1.5rem;
//   color: ${({ theme }) => theme.muted};
//   cursor: pointer;
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 0.9rem 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.input || theme.bg};
//   color: ${({ theme }) => theme.text};
//   margin-bottom: 1rem;
//   font-size: 1rem;

//   &:focus {
//     outline: none;
//     border-color: ${({ theme }) => theme.accent};
//     box-shadow: 0 0 0 3px ${({ theme }) => theme.accent}33;
//   }
// `;

// const Textarea = styled.textarea`
//   width: 100%;
//   padding: 0.9rem 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.input || theme.bg};
//   color: ${({ theme }) => theme.text};
//   min-height: 100px;
//   resize: vertical;
//   margin-bottom: 1rem;
//   font-size: 1rem;

//   &:focus {
//     outline: none;
//     border-color: ${({ theme }) => theme.accent};
//     box-shadow: 0 0 0 3px ${({ theme }) => theme.accent}33;
//   }
// `;

// const Select = styled.select`
//   width: 100%;
//   padding: 0.9rem 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.input || theme.bg};
//   color: ${({ theme }) => theme.text};
//   margin-bottom: 1rem;
//   font-size: 1rem;
// `;

// const SubmitBtn = styled.button`
//   width: 100%;
//   padding: 1rem;
//   background: ${({ theme }) => theme.accent};
//   color: white;
//   border: none;
//   border-radius: 12px;
//   font-weight: 600;
//   font-size: 1.1rem;
//   cursor: pointer;
//   transition: all 0.3s;

//   &:hover {
//     background: ${({ theme }) => theme.accent}dd;
//     transform: translateY(-2px);
//   }

//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//   }
// `;

// const Alert = styled.div`
//   padding: 1rem;
//   border-radius: 12px;
//   margin-bottom: 1rem;
//   font-weight: 500;
//   text-align: center;
//   background: ${props => props.success ? "#dcfce7" : "#fee2e2"};
//   color: ${props => props.success ? "#166534" : "#b91c1c"};
//   border: 1px solid ${props => props.success ? "#86efac" : "#fca5a5"};
// `;

// const SubjectGrid = styled(Grid)`
//   grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
// `;

// const SubjectCard = styled(ClassCard)`
//   cursor: default;
//   &:hover {
//     transform: none;
//     box-shadow: ${({ theme }) => theme.shadow};
//   }
// `;

// export default function ClassesPage() {
//   const { user, loading } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const [classes, setClasses] = useState([]);
//   const [teachers, setTeachers] = useState([]);
//   const [allSubjects, setAllSubjects] = useState([]);
//   const [studentCounts, setStudentCounts] = useState({});
//   const [busy, setBusy] = useState(false);
//   const [modal, setModal] = useState(null);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [formData, setFormData] = useState({
//     name: "", class_code: "", grade_level: "", description: ""
//   });
//   const [subjectFormData, setSubjectFormData] = useState({
//     name: "", code: "", description: ""
//   });
//   const [assignData, setAssignData] = useState({ class_id: "", teacher_id: "" });
//   const [msg, setMsg] = useState({ text: "", success: false });
//   const [selectedSubject, setSelectedSubject] = useState(null);
//   const [search, setSearch] = useState('');

//   const colors = ["#3b82f6", "#10b981", "#8b5cf6", "#ec4899", "#f59e0b", "#ef4444", "#6366f1"];

//   useEffect(() => {
//     if (user) {
//       fetchClasses();
//       if (user.role === "admin") fetchTeachers();
//       fetchSubjects();
//     }
//   }, [user]);

//   useEffect(() => {
//     if (classes.length) {
//       classes.forEach(cls => {
//         api.get(`/api/class-roster/${cls.id}`).then(res => {
//           setStudentCounts(prev => ({ ...prev, [cls.id]: res.data.length }));
//         }).catch(() => { });
//       });
//     }
//   }, [classes]);

//   const fetchClasses = async () => {
//     try {
//       const res = await api.get("/api/classes");
//       setClasses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // const fetchTeachers = async () => {
//   //   try {
//   //     const res = await api.get("/teachers");
//   //     const list = Array.isArray(res.data) ? res.data : Array.isArray(res.data.teachers) ? res.data.teachers : Array.isArray(res.data.data) ? res.data.data : [];
//   //     setTeachers(list);
//   //   } catch (error) {
//   //     console.error("Error fetching teachers", error);
//   //     setTeachers([]);
//   //   }
//   // };
//   const fetchTeachers = async () => {
//     try {
//       const res = await api.get("/api/classes/teachers"); // Use GET, not POST
//       const list = Array.isArray(res.data)
//         ? res.data
//         : Array.isArray(res.data.teachers)
//           ? res.data.teachers
//           : [];
//       setTeachers(list);
//     } catch (error) {
//       console.error("Error fetching teachers", error);
//       setTeachers([]);
//     }
//   };

//   const fetchSubjects = async () => {
//     try {
//       const res = await api.get("/api/subjects");
//       setAllSubjects(res.data);
//     } catch (err) {
//       console.error("Failed to load subjects", err);
//     }
//   };

//   const handleCreateClass = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     setMsg({ text: "", success: false });
//     try {
//       await api.post("/api/classes", formData);
//       setMsg({ text: "Class created successfully!", success: true });
//       setTimeout(() => {
//         setModal(null);
//         setFormData({ name: "", class_code: "", grade_level: "", description: "" });
//         fetchClasses();
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to create class", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleUpdateClass = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.put(`/api/classes/${selectedClass.id}`, formData);
//       setMsg({ text: "Class updated!", success: true });
//       setTimeout(() => {
//         setModal(null);
//         fetchClasses();
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Update failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleDeleteClass = async (id) => {
//     if (!window.confirm("Delete this class permanently?")) return;
//     try {
//       setBusy(true);
//       await api.delete(`/api/classes/${id}`);
//       fetchClasses();
//     } catch (err) {
//       alert("Failed to delete");
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleAssignTeacher = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/classes/assign-teacher", assignData);
//       setMsg({ text: "Teacher assigned successfully!", success: true });
//       setTimeout(() => {
//         setModal(null);
//         fetchClasses();
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Assignment failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleCreateSubject = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     setMsg({ text: "", success: false });
//     try {
//       await api.post("/api/subjects", subjectFormData);
//       setMsg({ text: "Subject created successfully!", success: true });
//       setTimeout(() => {
//         fetchSubjects();
//         setSubjectFormData({ name: "", code: "", description: "" });
//         setModal('manage_subjects');
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to create subject", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleUpdateSubject = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     setMsg({ text: "", success: false });
//     try {
//       await api.put(`/api/subjects/${selectedSubject.id}`, subjectFormData);
//       setMsg({ text: "Subject updated successfully!", success: true });
//       setTimeout(() => {
//         fetchSubjects();
//         setModal('manage_subjects');
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to update subject", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleDeleteSubject = async (id) => {
//     if (!window.confirm("Delete this subject permanently?")) return;
//     try {
//       await api.delete(`/api/subjects/${id}`);
//       fetchSubjects();
//     } catch (err) {
//       alert("Failed to delete subject");
//     }
//   };

//   const openClassDetail = (cls) => {
//     navigate(`/admin/classes/${cls.id}`);
//   };

//   if (loading) return <Page><Alert>Loading session...</Alert></Page>;
//   if (!user || !["admin", "teacher"].includes(user.role))
//     return <Page><Alert>Unauthorized Access</Alert></Page>;

//   const filteredClasses = classes.filter(cls =>
//     cls.name.toLowerCase().includes(search.toLowerCase()) ||
//     cls.class_code.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <Page>
//       <Header>
//         <Title>Class Management</Title>
//         <SearchInput placeholder="Search classes..." value={search} onChange={e => setSearch(e.target.value)} />
//         <ButtonGroup>
//           {user.role === "admin" && (
//             // <AddBtn onClick={() => setModal('manage_subjects')}>
//             //   <FaBook /> Manage Subjects
//             // </AddBtn>
//             <Link to="/admin/subjects" style={{ textDecoration: "none" }}>
//               <AddBtn>
//                 <FaBook /> Manage Subjects
//               </AddBtn>
//             </Link>

//           )}
//           {user.role === "admin" && (
//             <AddBtn onClick={() => {
//               setModal("create_class");
//               setFormData({ name: "", class_code: "", grade_level: "", description: "" });
//               setMsg({ text: "", success: false });
//             }}>
//               <FaPlus /> Add New Class
//             </AddBtn>
//           )}
//         </ButtonGroup>
//       </Header>

//       <Grid>
//         {filteredClasses.map((cls, index) => {
//           const assignedTeacher = teachers.find(t => t.id === cls.teacher_id);

//           return (
//             <ClassCard key={cls.id} color={colors[index % colors.length]} onClick={() => openClassDetail(cls)}>
//               <ClassName>{cls.name}</ClassName>
//               <ClassCode>{cls.class_code}</ClassCode>
//               <Info><strong>Grade:</strong> {cls.grade_level}</Info>
//               <Info><strong>Description:</strong> {cls.description || "No description"}</Info>
//               <Info><strong>Created by:</strong> {cls.created_by_first_name} {cls.created_by_last_name}</Info>
//               <Info><FaUsers /> {studentCounts[cls.id] || 0} Students</Info>
//               {assignedTeacher ? (
//                 <TeacherTag>
//                   <FaUserTie /> {assignedTeacher.first_name} {assignedTeacher.last_name}
//                 </TeacherTag>
//               ) : (
//                 <TeacherTag style={{ opacity: 0.6 }}>No teacher assigned</TeacherTag>
//               )}

//               {user.role === "admin" && (
//                 <Actions onClick={e => e.stopPropagation()}>
//                   <ActionBtn edit onClick={() => {
//                     setSelectedClass(cls);
//                     setFormData({
//                       name: cls.name,
//                       grade_level: cls.grade_level,
//                       description: cls.description || ""
//                     });
//                     setModal("edit_class");
//                   }}>
//                     <FaEdit />
//                   </ActionBtn>
//                   <ActionBtn onClick={() => {
//                     setSelectedClass(cls);
//                     setAssignData({ class_id: cls.id, teacher_id: cls.teacher_id || "" });
//                     setModal("assign_teacher");
//                   }}>
//                     <FaUserTie />
//                   </ActionBtn>
//                   <ActionBtn danger onClick={() => handleDeleteClass(cls.id)}>
//                     <FaTrash />
//                   </ActionBtn>
//                 </Actions>
//               )}
//             </ClassCard>
//           );
//         })}
//       </Grid>

//       {/* Modals */}
//       {modal && (
//         <ModalOverlay onClick={() => !busy && setModal(null)}>
//           <Modal onClick={(e) => e.stopPropagation()}>
//             <CloseBtn onClick={() => !busy && setModal(null)}><FaTimes /></CloseBtn>

//             {modal === "create_class" && (
//               <>
//                 <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Create New Class</h2>
//                 {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//                 <form onSubmit={handleCreateClass}>
//                   <Input name="name" placeholder="Class Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
//                   <Input name="class_code" placeholder="Unique Class Code (e.g. MATH101)" value={formData.class_code} onChange={(e) => setFormData({ ...formData, class_code: e.target.value })} required />
//                   <Input name="grade_level" placeholder="Grade Level (e.g. Grade 10)" value={formData.grade_level} onChange={(e) => setFormData({ ...formData, grade_level: e.target.value })} required />
//                   <Textarea name="description" placeholder="Description (optional)" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
//                   <SubmitBtn type="submit" disabled={busy}>
//                     {busy ? "Creating..." : "Create Class"}
//                   </SubmitBtn>
//                 </form>
//               </>
//             )}

//             {modal === "edit_class" && selectedClass && (
//               <>
//                 <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Edit Class</h2>
//                 {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//                 <form onSubmit={handleUpdateClass}>
//                   <Input name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
//                   <Input name="grade_level" value={formData.grade_level} onChange={(e) => setFormData({ ...formData, grade_level: e.target.value })} required />
//                   <Textarea name="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
//                   <SubmitBtn type="submit" disabled={busy}>
//                     {busy ? "Updating..." : "Update Class"}
//                   </SubmitBtn>
//                 </form>
//               </>
//             )}

//             {modal === "assign_teacher" && selectedClass && (
//               <>
//                 <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>
//                   Assign Teacher to <strong>{selectedClass.name}</strong>
//                 </h2>
//                 {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//                 <form onSubmit={handleAssignTeacher}>
//                   <Select
//                     value={assignData.teacher_id}
//                     onChange={(e) => setAssignData({ ...assignData, teacher_id: e.target.value })}
//                     required
//                   >
//                     <option value="">Select a Teacher</option>
//                     {teachers.map(t => (
//                       <option key={t.id} value={t.id}>
//                         {t.first_name} {t.last_name} ({t.email})
//                       </option>
//                     ))}
//                   </Select>
//                   <SubmitBtn type="submit" disabled={busy}>
//                     {busy ? "Assigning..." : "Assign Teacher"}
//                   </SubmitBtn>
//                 </form>
//               </>
//             )}

//             {modal === "manage_subjects" && (
//               <>
//                 <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Manage Subjects</h2>
//                 <AddBtn style={{ marginBottom: "1.5rem" }} onClick={() => {
//                   setModal("create_subject");
//                   setSubjectFormData({ name: "", code: "", description: "" });
//                   setMsg({ text: "", success: false });
//                 }}>
//                   <FaPlus /> Add New Subject
//                 </AddBtn>
//                 <SubjectGrid>
//                   {allSubjects.map(sub => (
//                     <SubjectCard key={sub.id}>
//                       <ClassName>{sub.name}</ClassName>
//                       <ClassCode>{sub.code}</ClassCode>
//                       <Info><strong>Description:</strong> {sub.description || "No description"}</Info>
//                       <Actions>
//                         <ActionBtn edit onClick={() => {
//                           setSelectedSubject(sub);
//                           setSubjectFormData({
//                             name: sub.name,
//                             code: sub.code,
//                             description: sub.description || ""
//                           });
//                           setModal("edit_subject");
//                         }}>
//                           <FaEdit />
//                         </ActionBtn>
//                         <ActionBtn danger onClick={() => handleDeleteSubject(sub.id)}>
//                           <FaTrash />
//                         </ActionBtn>
//                       </Actions>
//                     </SubjectCard>
//                   ))}
//                 </SubjectGrid>
//               </>
//             )}

//             {modal === "create_subject" && (
//               <>
//                 <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Create New Subject</h2>
//                 {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//                 <form onSubmit={handleCreateSubject}>
//                   <Input name="name" placeholder="Subject Name" value={subjectFormData.name} onChange={(e) => setSubjectFormData({ ...subjectFormData, name: e.target.value })} required />
//                   <Input name="code" placeholder="Unique Subject Code" value={subjectFormData.code} onChange={(e) => setSubjectFormData({ ...subjectFormData, code: e.target.value })} required />
//                   <Textarea name="description" placeholder="Description (optional)" value={subjectFormData.description} onChange={(e) => setSubjectFormData({ ...subjectFormData, description: e.target.value })} />
//                   <SubmitBtn type="submit" disabled={busy}>
//                     {busy ? "Creating..." : "Create Subject"}
//                   </SubmitBtn>
//                 </form>
//               </>
//             )}

//             {modal === "edit_subject" && selectedSubject && (
//               <>
//                 <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Edit Subject</h2>
//                 {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//                 <form onSubmit={handleUpdateSubject}>
//                   <Input name="name" value={subjectFormData.name} onChange={(e) => setSubjectFormData({ ...subjectFormData, name: e.target.value })} required />
//                   <Input name="code" value={subjectFormData.code} onChange={(e) => setSubjectFormData({ ...subjectFormData, code: e.target.value })} required />
//                   <Textarea name="description" value={subjectFormData.description} onChange={(e) => setSubjectFormData({ ...subjectFormData, description: e.target.value })} />
//                   <SubmitBtn type="submit" disabled={busy}>
//                     {busy ? "Updating..." : "Update Subject"}
//                   </SubmitBtn>
//                 </form>
//               </>
//             )}
//           </Modal>
//         </ModalOverlay>
//       )}
//     </Page>
//   );
// }






















































// src/pages/classes/ClassesPage.jsx
import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import styled, { keyframes, css } from "styled-components";
import { AuthContext } from "./Auth/AuthContext.jsx";
import { useToast } from "../components/Global/Toast.jsx";
import api from "../api/api.js";
import {
  FaPlus, FaEdit, FaTrash, FaUserTie, FaTimes,
  FaUsers, FaBook, FaSearch, FaChalkboardTeacher,
  FaLayerGroup, FaGraduationCap,
} from "react-icons/fa";

/* =============================================
   KEYFRAMES
============================================= */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0);    }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.93) translateY(12px); }
  to   { opacity: 1; transform: scale(1)    translateY(0);    }
`;

const spin = keyframes`to { transform: rotate(360deg); }`;

const shimmerSlide = keyframes`
  from { transform: translateX(-100%); }
  to   { transform: translateX(200%);  }
`;

/* =============================================
   HELPERS
============================================= */

const COLORS = [
  "#3b82f6", "#10b981", "#8b5cf6", "#ec4899",
  "#f59e0b", "#ef4444", "#6366f1", "#14b8a6",
];

const hexToRgba = (hex, a = 0.12) => {
  if (!hex || !hex.startsWith("#") || hex.length < 7)
    return `rgba(99,102,241,${a})`;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
};

const getColor = (idx) => COLORS[idx % COLORS.length];

/* =============================================
   PAGE SHELL
============================================= */

const Page = styled.div`
  min-height: 100vh;
  padding: 1.25rem 1rem;
  background: ${({ theme }) => theme.background || theme.bg};
  color: ${({ theme }) => theme.text};

  @media (min-width: 640px)  { padding: 2rem 1.5rem; }
  @media (min-width: 1024px) { padding: 2.5rem;      }
`;

/* =============================================
   HEADER
============================================= */

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.8rem;
  animation: ${fadeUp} 0.4s ease both;

  @media (min-width: 900px) {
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
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 8px 20px rgba(59,130,246,0.35);

  @media (max-width: 480px) {
    width: 44px; height: 44px;
    border-radius: 12px; font-size: 1.1rem;
  }
`;

const TitleText = styled.div``;

const Title = styled.h1`
  font-size: clamp(1.5rem, 3.5vw, 2.2rem);
  font-weight: 800;
  background: linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
  margin: 0;
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 0.88rem;
  margin: 4px 0 0;
`;

/* =============================================
   CONTROLS
============================================= */

const Controls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;

  @media (min-width: 540px) {
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    width: auto;
  }
`;

const SearchWrap = styled.div`
  position: relative;
  flex: 1;
  min-width: 200px;
  max-width: 300px;

  @media (max-width: 539px) { max-width: 100%; }
`;

const SIcon = styled(FaSearch)`
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.muted};
  font-size: 0.82rem;
  pointer-events: none;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.72rem 1rem 0.72rem 2.4rem;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface || theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  font-size: 0.92rem;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder { color: ${({ theme }) => theme.muted}; }
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.18);
  }
`;

const BtnRow = styled.div`
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;

  @media (max-width: 539px) { width: 100%; }
`;

const Btn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0.72rem 1.2rem;
  border-radius: 12px;
  border: none;
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
  flex-shrink: 0;

  ${({ $variant }) => $variant === "primary" && css`
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: #fff;
    box-shadow: 0 6px 16px rgba(59,130,246,0.35);
    &:hover { transform: translateY(-3px); box-shadow: 0 12px 26px rgba(59,130,246,0.45); }
  `}

  ${({ $variant }) => $variant === "secondary" && css`
    background: ${({ theme }) => theme.surface || "rgba(99,102,241,0.1)"};
    color: #8b5cf6;
    border: 1.5px solid rgba(139,92,246,0.3);
    &:hover { background: rgba(139,92,246,0.18); transform: translateY(-2px); }
  `}

  @media (max-width: 539px) { flex: 1; justify-content: center; }
`;

/* Link wrapped button */
const LinkBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0.72rem 1.2rem;
  border-radius: 12px;
  border: 1.5px solid rgba(139,92,246,0.3);
  background: rgba(139,92,246,0.08);
  color: #8b5cf6;
  font-weight: 700;
  font-size: 0.88rem;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.2s, transform 0.2s;
  flex-shrink: 0;

  &:hover { background: rgba(139,92,246,0.18); transform: translateY(-2px); }

  @media (max-width: 539px) { flex: 1; justify-content: center; }
`;

/* =============================================
   STATS BAR
============================================= */

const StatsBar = styled.div`
  display: flex;
  gap: 0.65rem;
  margin-bottom: 1.6rem;
  flex-wrap: wrap;
  animation: ${fadeUp} 0.4s 0.08s ease both;
`;

const StatPill = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0.45rem 0.9rem;
  border-radius: 100px;
  background: ${({ theme }) => theme.surface || "rgba(255,255,255,0.04)"};
  border: 1px solid ${({ theme }) => theme.border};
  font-size: 0.82rem;
  font-weight: 600;
  color: ${({ theme }) => theme.muted};

  span { color: #3b82f6; font-weight: 800; font-size: 0.95rem; }
`;

/* =============================================
   GRID
============================================= */

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  animation: ${fadeUp} 0.4s 0.14s ease both;

  @media (min-width: 540px)  { grid-template-columns: repeat(2, 1fr); }
  @media (min-width: 900px)  { grid-template-columns: repeat(3, 1fr); gap: 1.3rem; }
  @media (min-width: 1280px) { grid-template-columns: repeat(4, 1fr); }
`;

/* =============================================
   CLASS CARD
============================================= */

const Card = styled.div`
  

  position: relative;
  border-radius: 18px;
  padding: 1.3rem;
  background: ${({ theme }) =>
    theme.card || theme.surface || "rgba(255,255,255,0.04)"};

  animation: ${fadeUp} 0.38s ease both;
  animation-delay: ${({ $delay }) => $delay}s;

  border: 1px solid ${({ theme }) => theme.border};
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.25s, box-shadow 0.25s;

  /* top accent bar */
  &::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 4px;
    background: ${({ $color }) => $color};
  }

  /* soft glow */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: ${({ $color }) => hexToRgba($color, 0.06)};
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 38px rgba(0,0,0,0.18);
  }

  @media (max-width: 480px) { border-radius: 14px; padding: 1.1rem; }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
`;

const CardIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 11px;
  background: ${({ $color }) => hexToRgba($color, 0.22)};
  border: 1.5px solid ${({ $color }) => hexToRgba($color, 0.45)};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ $color }) => $color};
  font-size: 1rem;
  flex-shrink: 0;
`;

const CodeBadge = styled.span`
  font-family: "Courier New", monospace;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 7px;
  background: ${({ $color }) => hexToRgba($color, 0.18)};
  color: ${({ $color }) => $color};
  border: 1px solid ${({ $color }) => hexToRgba($color, 0.4)};
  letter-spacing: 0.5px;
`;

const CardName = styled.h3`
  font-size: 1.05rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin: 0 0 6px;
  line-height: 1.25;
`;

const CardMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
`;

const MetaChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.78rem;
  color: ${({ theme }) => theme.muted};
  background: ${({ theme }) => theme.surface || "rgba(255,255,255,0.04)"};
  border: 1px solid ${({ theme }) => theme.border};
  padding: 3px 9px;
  border-radius: 8px;
`;

const TeacherTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 100px;
  font-size: 0.78rem;
  font-weight: 600;
  background: ${({ $color }) => hexToRgba($color, 0.14)};
  color: ${({ $color }) => $color};
  border: 1px solid ${({ $color }) => hexToRgba($color, 0.35)};
  margin-bottom: 10px;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`;

const CardActions = styled.div`
  display: flex;
  gap: 7px;
  margin-top: 4px;
`;

const ActionBtn = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 0.52rem;
  border-radius: 9px;
  border: none;
  cursor: pointer;
  font-size: 0.78rem;
  font-weight: 600;
  transition: transform 0.18s, background 0.18s;

  ${({ $v }) => $v === "edit" && css`
    background: rgba(59,130,246,0.1);
    color: #3b82f6;
    border: 1px solid rgba(59,130,246,0.22);
    &:hover { background: rgba(59,130,246,0.2); transform: scale(1.04); }
  `}
  ${({ $v }) => $v === "assign" && css`
    background: rgba(16,185,129,0.1);
    color: #10b981;
    border: 1px solid rgba(16,185,129,0.22);
    &:hover { background: rgba(16,185,129,0.2); transform: scale(1.04); }
  `}
  ${({ $v }) => $v === "delete" && css`
    background: rgba(239,68,68,0.1);
    color: #ef4444;
    border: 1px solid rgba(239,68,68,0.22);
    &:hover { background: rgba(239,68,68,0.2); transform: scale(1.04); }
  `}
`;

/* =============================================
   EMPTY STATE
============================================= */

const EmptyState = styled.div`
  grid-column: 1/-1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4rem 1.5rem;
  text-align: center;
  color: ${({ theme }) => theme.muted};
  gap: 10px;
`;

const EmptyIcon = styled.div`
  width: 76px; height: 76px;
  border-radius: 20px;
  background: rgba(59,130,246,0.07);
  border: 1.5px dashed rgba(59,130,246,0.3);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.9rem; color: rgba(59,130,246,0.45);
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

  @media (min-width: 640px) {
    align-items: center;
    padding: 1rem;
  }
`;

const ModalBox = styled.div`
  background: ${({ theme }) => theme.card || theme.surface || "#1e1e2e"};
  border-radius: 24px 24px 0 0;
  padding: 1.5rem 1.25rem 2rem;
  width: 100%;
  max-height: 92vh;
  overflow-y: auto;
  animation: ${scaleIn} 0.28s ease;
  position: relative;

  @media (min-width: 640px) {
    border-radius: 22px;
    padding: 2.2rem 2rem;
    max-width: ${({ $wide }) => $wide ? "780px" : "500px"};
  }
`;

const DragHandle = styled.div`
  width: 40px; height: 4px;
  background: ${({ theme }) => theme.border};
  border-radius: 4px;
  margin: 0 auto 1.4rem;
  @media (min-width: 640px) { display: none; }
`;

const MHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.6rem;
  gap: 10px;
`;

const MTitle = styled.h2`
  font-size: clamp(1.1rem, 3vw, 1.45rem);
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  margin: 0;
`;

const CloseBtn = styled.button`
  width: 34px; height: 34px;
  border-radius: 9px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: none;
  cursor: pointer;
  color: ${({ theme }) => theme.muted};
  display: flex; align-items: center; justify-content: center;
  font-size: 0.95rem;
  transition: background 0.18s, color 0.18s;
  flex-shrink: 0;

  &:hover { background: rgba(239,68,68,0.1); color: #ef4444; border-color: rgba(239,68,68,0.3); }
`;

const FieldLabel = styled.label`
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 5px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface || theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  margin-bottom: 1.1rem;
  font-size: 0.93rem;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.18);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface || theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  min-height: 95px;
  resize: vertical;
  margin-bottom: 1.1rem;
  font-size: 0.93rem;
  font-family: inherit;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.18);
  }
`;

const SelectEl = styled.select`
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1.5px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface || theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  margin-bottom: 1.1rem;
  font-size: 0.93rem;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.18);
  }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 0.95rem;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  font-weight: 700;
  font-size: 0.97rem;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(59,130,246,0.4);
  }
  &:disabled { opacity: 0.6; cursor: not-allowed; }

  ${({ $busy }) => $busy && css`
    &::after {
      content: "";
      position: absolute;
      top: 0; left: 0;
      width: 60%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      animation: ${shimmerSlide} 1.1s linear infinite;
    }
  `}
`;

const BtnInner = styled.span`
  display: flex; align-items: center; justify-content: center; gap: 8px;
`;

const Ring = styled.span`
  width: 15px; height: 15px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: ${spin} 0.75s linear infinite;
  display: inline-block;
`;

/* Subject mini-grid inside manage modal */
const SubjectMiniGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.7rem;
  margin-top: 1rem;

  @media (min-width: 480px) { grid-template-columns: repeat(2, 1fr); }
`;

const SubjectRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0.85rem 1rem;
  border-radius: 13px;
  background: ${({ theme }) => theme.surface || "rgba(255,255,255,0.04)"};
  border: 1px solid ${({ theme }) => theme.border};
`;

const SubjectInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const SubjectName = styled.div`
  font-weight: 700;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const SubjectCode = styled.div`
  font-family: "Courier New", monospace;
  font-size: 0.72rem;
  color: #8b5cf6;
  font-weight: 700;
  margin-top: 2px;
`;

const SubjectBtns = styled.div`
  display: flex;
  gap: 5px;
  flex-shrink: 0;
`;

const IconBtn = styled.button`
  width: 30px; height: 30px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.75rem;
  transition: transform 0.15s, background 0.15s;

  ${({ $v }) => $v === "edit" && css`
    background: rgba(245,158,11,0.12); color: #f59e0b;
    &:hover { background: rgba(245,158,11,0.25); transform: scale(1.1); }
  `}
  ${({ $v }) => $v === "del" && css`
    background: rgba(239,68,68,0.1); color: #ef4444;
    &:hover { background: rgba(239,68,68,0.22); transform: scale(1.1); }
  `}
`;

/* =============================================
   LOADING / GUARD
============================================= */

const CentreWrap = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  background: ${({ theme }) => theme.background || theme.bg};
  color: ${({ theme }) => theme.text};
`;



/* =============================================
   COMPONENT
============================================= */

export default function ClassesPage() {
  const { user, loading } = useContext(AuthContext);
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [allSubjects, setAllSubjects] = useState([]);
  const [studentCounts, setCounts] = useState({});
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState(null);
  const [selectedClass, setSelClass] = useState(null);
  const [selectedSubject, setSelSub] = useState(null);
  const [search, setSearch] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);

  const [classForm, setClassForm] = useState({
    name: "", class_code: "", grade_level: "", description: "",
  });
  const [subForm, setSubForm] = useState({ name: "", code: "", description: "" });
  const [assignData, setAssignData] = useState({ class_id: "", teacher_id: "" });

  /* ── data fetching ── */
  useEffect(() => {
    if (user) {
      fetchClasses();
      if (user.role === "admin") fetchTeachers();
      fetchSubjects();
    }
  }, [user]);

  useEffect(() => {
    if (!classes.length) return;
    classes.forEach(cls => {
      api.get(`/api/class-roster/${cls.id}`)
        .then(res => setCounts(p => ({ ...p, [cls.id]: res.data.length })))
        .catch(() => { });
    });
  }, [classes]);

  const fetchClasses = async () => {
    try {
      const res = await api.get("/api/classes");
      setClasses(res.data || []);
    } catch {
      addToast("Failed to load classes.", "error");
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await api.get("/api/classes/teachers");
      const list = Array.isArray(res.data) ? res.data
        : Array.isArray(res.data?.teachers) ? res.data.teachers : [];
      setTeachers(list);
    } catch {
      addToast("Failed to load teachers.", "error");
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await api.get("/api/subjects");
      setAllSubjects(res.data || []);
    } catch {
      addToast("Failed to load subjects.", "error");
    }
  };

  /* ── modal helpers ── */
  const closeModal = () => { if (!busy) setModal(null); };

  const openCreate = () => {
    setClassForm({ name: "", class_code: "", grade_level: "", description: "" });
    setModal("create_class");
  };

  const openEdit = (cls) => {
    setSelClass(cls);
    setClassForm({ name: cls.name, class_code: cls.class_code, grade_level: cls.grade_level, description: cls.description || "" });
    setModal("edit_class");
  };

  const openAssign = (cls) => {
    setSelClass(cls);
    setAssignData({ class_id: cls.id, teacher_id: cls.teacher_id || "" });
    setModal("assign_teacher");
  };

  /* ── class CRUD ── */
  const handleCreateClass = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/api/classes", classForm);
      addToast("Class created successfully!", "success");
      closeModal();
      fetchClasses();
    } catch (err) {
      addToast(err?.response?.data?.message || "Failed to create class.", "error");
    } finally { setBusy(false); }
  };

  const handleUpdateClass = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.put(`/api/classes/${selectedClass.id}`, classForm);
      addToast("Class updated!", "success");
      closeModal();
      fetchClasses();
    } catch (err) {
      addToast(err?.response?.data?.message || "Update failed.", "error");
    } finally { setBusy(false); }
  };

  // const handleDeleteClass = async (id, name) => {
  //   if (!window.confirm(`Delete class "${name}" permanently?`)) return;
  //   try {
  //     await api.delete(`/api/classes/${id}`);
  //     addToast("Class deleted.", "success");
  //     fetchClasses();
  //   } catch {
  //     addToast("Failed to delete class.", "error");
  //   }
  // };

  const handleDeleteClass = async (id, name) => {
    // first click → ask for confirmation via toast
    if (pendingDelete !== id) {
      setPendingDelete(id);

      addToast(
        `Click delete again to confirm removal of "${name}"`,
        "warning"
      );

      // auto-reset after a few seconds
      setTimeout(() => setPendingDelete(null), 4000);

      return;
    }

    // second click → proceed with delete
    try {
      await api.delete(`/api/classes/${id}`);
      addToast("Class deleted.", "success");
      setPendingDelete(null);
      fetchClasses();
    } catch {
      addToast("Failed to delete class.", "error");
    }
  };

  const handleAssignTeacher = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/api/classes/assign-teacher", assignData);
      addToast("Teacher assigned successfully!", "success");
      closeModal();
      fetchClasses();
    } catch (err) {
      addToast(err?.response?.data?.message || "Assignment failed.", "error");
    } finally { setBusy(false); }
  };

  /* ── subject CRUD (inside manage modal) ── */
  const handleCreateSubject = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/api/subjects", subForm);
      addToast("Subject created!", "success");
      setSubForm({ name: "", code: "", description: "" });
      setModal("manage_subjects");
      fetchSubjects();
    } catch (err) {
      addToast(err?.response?.data?.message || "Failed to create subject.", "error");
    } finally { setBusy(false); }
  };

  const handleUpdateSubject = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.put(`/api/subjects/${selectedSubject.id}`, subForm);
      addToast("Subject updated!", "success");
      setModal("manage_subjects");
      fetchSubjects();
    } catch (err) {
      addToast(err?.response?.data?.message || "Failed to update subject.", "error");
    } finally { setBusy(false); }
  };

  const handleDeleteSubject = async (id, name) => {
    if (!window.confirm(`Delete subject "${name}"?`)) return;
    try {
      await api.delete(`/api/subjects/${id}`);
      addToast("Subject deleted.", "success");
      fetchSubjects();
    } catch {
      addToast("Failed to delete subject.", "error");
    }
  };

  /* ── guards ── */
  if (loading) return (
    <CentreWrap>
      <Ring style={{ width: 32, height: 32, borderWidth: 3, borderTopColor: "#3b82f6", borderColor: "rgba(59,130,246,0.2)" }} />
    </CentreWrap>
  );

  if (!user || !["admin", "teacher"].includes(user.role)) return (
    <CentreWrap>
      <div style={{ fontSize: "3rem" }}>🔒</div>
      <p style={{ fontWeight: 700 }}>Access Denied</p>
    </CentreWrap>
  );

  const filtered = classes.filter(
    cls =>
      cls.name?.toLowerCase().includes(search.toLowerCase()) ||
      cls.class_code?.toLowerCase().includes(search.toLowerCase())
  );

  /* ============================================
     RENDER
  ============================================ */
  return (
    <Page>

      {/* ── HEADER ── */}
      <Header>
        <TitleBlock>
          <TitleIcon><FaChalkboardTeacher /></TitleIcon>
          <TitleText>
            <Title>Classes</Title>
            <Subtitle>Manage all school classes</Subtitle>
          </TitleText>
        </TitleBlock>

        <Controls>
          <SearchWrap>
            <SIcon />
            <SearchInput
              placeholder="Search classes…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </SearchWrap>

          <BtnRow>
            {user.role === "admin" && (
              <LinkBtn to="/admin/subjects">
                <FaBook size={12} /> Subjects
              </LinkBtn>
            )}
            {user.role === "admin" && (
              <Btn $variant="primary" onClick={openCreate}>
                <FaPlus size={12} /> Add Class
              </Btn>
            )}
          </BtnRow>
        </Controls>
      </Header>

      {/* ── STATS ── */}
      <StatsBar>
        <StatPill><FaLayerGroup size={12} /><span>{classes.length}</span> total</StatPill>
        {search && (
          <StatPill><FaSearch size={11} /><span>{filtered.length}</span> results</StatPill>
        )}
      </StatsBar>

      {/* ── GRID ── */}
      {filtered.length === 0 ? (
        <Grid>
          <EmptyState>
            <EmptyIcon><FaChalkboardTeacher /></EmptyIcon>
            <strong style={{ fontSize: "1.05rem" }}>
              {search ? "No matching classes" : "No classes yet"}
            </strong>
            <p style={{ fontSize: "0.88rem", maxWidth: 260 }}>
              {search ? "Try a different search term" : "Click  \"Add Subject\" to get started"}
            </p>
          </EmptyState>
        </Grid>
      ) : (
        <Grid>
          {filtered.map((cls, i) => {
            const color = getColor(i);
            const teacher = teachers.find(t => t.id === cls.teacher_id);
            return (
              // <Card
              //   key={cls.id}
              //   $color={color}
              //   onClick={() => navigate(`/admin/classes/${cls.id}`)}
              //   style={{ animationDelay: `${i * 0.04}s`, animation: `${fadeUp} 0.38s ease both` }}
              // >
              <Card
                key={cls.id}
                $color={color}
                $delay={i * 0.04}
                onClick={() => navigate(`/admin/classes/${cls.id}`)}
              >
                <CardTop>
                  <CardIcon $color={color}><FaGraduationCap /></CardIcon>
                  <CodeBadge $color={color}>{cls.class_code}</CodeBadge>
                </CardTop>

                <CardName>{cls.name}</CardName>

                <CardMeta>
                  <MetaChip><FaLayerGroup size={10} /> {cls.grade_level}</MetaChip>
                  <MetaChip><FaUsers size={10} /> {studentCounts[cls.id] ?? 0}</MetaChip>
                </CardMeta>

                <TeacherTag $color={color}>
                  <FaUserTie size={11} />
                  {teacher
                    ? `${teacher.first_name} ${teacher.last_name}`
                    : "No teacher assigned"}
                </TeacherTag>

                {user.role === "admin" && (
                  <CardActions onClick={e => e.stopPropagation()}>
                    <ActionBtn $v="edit" onClick={() => openEdit(cls)}>
                      <FaEdit size={11} /> Edit
                    </ActionBtn>
                    <ActionBtn $v="assign" onClick={() => openAssign(cls)}>
                      <FaUserTie size={11} /> Assign
                    </ActionBtn>
                    <ActionBtn $v="delete" onClick={() => handleDeleteClass(cls.id, cls.name)}>
                      <FaTrash size={11} />
                    </ActionBtn>
                  </CardActions>
                )}
              </Card>
            );
          })}
        </Grid>
      )}

      {/* =============================================
          MODALS
      ============================================= */}
      {modal && (
        <Overlay onClick={closeModal}>
          <ModalBox
            $wide={modal === "manage_subjects"}
            onClick={e => e.stopPropagation()}
          >
            <DragHandle />
            <MHeader>
              <MTitle>
                {modal === "create_class" && "➕ New Class"}
                {modal === "edit_class" && "✏️ Edit Class"}
                {modal === "assign_teacher" && `👨‍🏫 Assign Teacher`}
                {modal === "manage_subjects" && "📚 Manage Subjects"}
                {modal === "create_subject" && "➕ New Subject"}
                {modal === "edit_subject" && "✏️ Edit Subject"}
              </MTitle>
              <CloseBtn onClick={closeModal} disabled={busy}><FaTimes /></CloseBtn>
            </MHeader>

            {/* ── CREATE CLASS ── */}
            {modal === "create_class" && (
              <form onSubmit={handleCreateClass}>
                <FieldLabel>Class Name *</FieldLabel>
                <Input placeholder="e.g. Form 3A" value={classForm.name}
                  onChange={e => setClassForm({ ...classForm, name: e.target.value })} required />
                <FieldLabel>Class Code *</FieldLabel>
                <Input placeholder="e.g. F3A-2025" value={classForm.class_code}
                  onChange={e => setClassForm({ ...classForm, class_code: e.target.value.toUpperCase() })} required />
                <FieldLabel>Grade Level *</FieldLabel>
                <Input placeholder="e.g. Grade 9" value={classForm.grade_level}
                  onChange={e => setClassForm({ ...classForm, grade_level: e.target.value })} required />
                <FieldLabel>Description</FieldLabel>
                <Textarea placeholder="Optional description" value={classForm.description}
                  onChange={e => setClassForm({ ...classForm, description: e.target.value })} />
                <SubmitBtn type="submit" disabled={busy} $busy={busy}>
                  <BtnInner>{busy && <Ring />}{busy ? "Creating…" : "Create Class"}</BtnInner>
                </SubmitBtn>
              </form>
            )}

            {/* ── EDIT CLASS ── */}
            {modal === "edit_class" && selectedClass && (
              <form onSubmit={handleUpdateClass}>
                <FieldLabel>Class Name *</FieldLabel>
                <Input value={classForm.name}
                  onChange={e => setClassForm({ ...classForm, name: e.target.value })} required />
                <FieldLabel>Grade Level *</FieldLabel>
                <Input value={classForm.grade_level}
                  onChange={e => setClassForm({ ...classForm, grade_level: e.target.value })} required />
                <FieldLabel>Description</FieldLabel>
                <Textarea value={classForm.description}
                  onChange={e => setClassForm({ ...classForm, description: e.target.value })} />
                <SubmitBtn type="submit" disabled={busy} $busy={busy}>
                  <BtnInner>{busy && <Ring />}{busy ? "Saving…" : "Save Changes"}</BtnInner>
                </SubmitBtn>
              </form>
            )}

            {/* ── ASSIGN TEACHER ── */}
            {modal === "assign_teacher" && selectedClass && (
              <form onSubmit={handleAssignTeacher}>
                <p style={{ marginBottom: "1rem", fontSize: "0.9rem", color: "var(--muted)" }}>
                  Assigning teacher to <strong>{selectedClass.name}</strong>
                </p>
                <FieldLabel>Select Teacher *</FieldLabel>
                <SelectEl value={assignData.teacher_id}
                  onChange={e => setAssignData({ ...assignData, teacher_id: e.target.value })} required>
                  <option value="">— Choose a teacher —</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.first_name} {t.last_name} ({t.email})
                    </option>
                  ))}
                </SelectEl>
                <SubmitBtn type="submit" disabled={busy} $busy={busy}>
                  <BtnInner>{busy && <Ring />}{busy ? "Assigning…" : "Assign Teacher"}</BtnInner>
                </SubmitBtn>
              </form>
            )}

            {/* ── MANAGE SUBJECTS ── */}
            {modal === "manage_subjects" && (
              <>
                <Btn $variant="primary" style={{ marginBottom: "1rem", width: "100%" }}
                  onClick={() => { setSubForm({ name: "", code: "", description: "" }); setModal("create_subject"); }}>
                  <FaPlus size={12} /> Add New Subject
                </Btn>
                <SubjectMiniGrid>
                  {allSubjects.map(sub => (
                    <SubjectRow key={sub.id}>
                      <SubjectInfo>
                        <SubjectName>{sub.name}</SubjectName>
                        <SubjectCode>{sub.code}</SubjectCode>
                      </SubjectInfo>
                      <SubjectBtns>
                        <IconBtn $v="edit" onClick={() => {
                          setSelSub(sub);
                          setSubForm({ name: sub.name, code: sub.code, description: sub.description || "" });
                          setModal("edit_subject");
                        }}><FaEdit /></IconBtn>
                        <IconBtn $v="del" onClick={() => handleDeleteSubject(sub.id, sub.name)}>
                          <FaTrash />
                        </IconBtn>
                      </SubjectBtns>
                    </SubjectRow>
                  ))}
                </SubjectMiniGrid>
                {allSubjects.length === 0 && (
                  <p style={{ textAlign: "center", opacity: 0.5, marginTop: "1.5rem", fontSize: "0.9rem" }}>
                    No subjects yet. Add one above.
                  </p>
                )}
              </>
            )}

            {/* ── CREATE SUBJECT ── */}
            {modal === "create_subject" && (
              <form onSubmit={handleCreateSubject}>
                <FieldLabel>Subject Name *</FieldLabel>
                <Input placeholder="e.g. Mathematics" value={subForm.name}
                  onChange={e => setSubForm({ ...subForm, name: e.target.value })} required />
                <FieldLabel>Subject Code *</FieldLabel>
                <Input placeholder="e.g. MATH101" value={subForm.code}
                  onChange={e => setSubForm({ ...subForm, code: e.target.value.toUpperCase() })} required />
                <FieldLabel>Description</FieldLabel>
                <Textarea placeholder="Optional" value={subForm.description}
                  onChange={e => setSubForm({ ...subForm, description: e.target.value })} />
                <SubmitBtn type="submit" disabled={busy} $busy={busy}>
                  <BtnInner>{busy && <Ring />}{busy ? "Creating…" : "Create Subject"}</BtnInner>
                </SubmitBtn>
              </form>
            )}

            {/* ── EDIT SUBJECT ── */}
            {modal === "edit_subject" && selectedSubject && (
              <form onSubmit={handleUpdateSubject}>
                <FieldLabel>Subject Name *</FieldLabel>
                <Input value={subForm.name}
                  onChange={e => setSubForm({ ...subForm, name: e.target.value })} required />
                <FieldLabel>Subject Code *</FieldLabel>
                <Input value={subForm.code}
                  onChange={e => setSubForm({ ...subForm, code: e.target.value.toUpperCase() })} required />
                <FieldLabel>Description</FieldLabel>
                <Textarea value={subForm.description}
                  onChange={e => setSubForm({ ...subForm, description: e.target.value })} />
                <SubmitBtn type="submit" disabled={busy} $busy={busy}>
                  <BtnInner>{busy && <Ring />}{busy ? "Saving…" : "Save Changes"}</BtnInner>
                </SubmitBtn>
              </form>
            )}

          </ModalBox>
        </Overlay>
      )}
    </Page>
  );
}

