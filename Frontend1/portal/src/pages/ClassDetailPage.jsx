





// // src/pages/classes/ClassDetailPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import styled, { keyframes } from "styled-components";
// import { AuthContext } from "./Auth/AuthContext";
// import api from "../api/api";
// import {
//   FaArrowLeft,
//   FaUsers,
//   FaBook,
//   FaUserTie,
//   FaTrash,
//   FaUserGraduate,
//   FaChalkboardTeacher,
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
//   background: linear-gradient(90deg, ${({ theme }) => theme.accent}, #8b5cf6);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
// `;

// const BackBtn = styled.button`
//   background: transparent;
//   border: none;
//   color: ${({ theme }) => theme.accent};
//   font-size: 1.2rem;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 0.6rem;
//   font-weight: 600;
// `;

// const TabContainer = styled.div`
//   display: flex;
//   gap: 1rem;
//   margin: 2rem 0 1.5rem;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   flex-wrap: wrap;
// `;

// const Tab = styled.button`
//   padding: 0.9rem 1.8rem;
//   border: none;
//   border-radius: 12px 12px 0 0;
//   background: ${({ active, theme }) => (active ? theme.accent : "transparent")};
//   color: ${({ active, theme }) => (active ? "white" : theme.text)};
//   font-weight: 600;
//   cursor: pointer;
//   transition: all 0.3s;
//   &:hover {
//     background: ${({ theme }) => theme.accent}cc;
//     color: white;
//   }
// `;

// const Section = styled.div`
//   margin-bottom: 3rem;
// `;

// const Info = styled.p`
//   margin: 0.7rem 0;
//   font-size: 1rem;
//   color: ${({ theme }) => theme.muted};
// `;

// const Alert = styled.div`
//   padding: 1rem;
//   border-radius: 12px;
//   margin: 1rem 0;
//   text-align: center;
//   background: ${({ success }) => (success ? "#dcfce7" : "#fee2e2")};
//   color: ${({ success }) => (success ? "#166534" : "#b91c1c")};
//   border: 1px solid ${({ success }) => (success ? "#86efac" : "#fca5a5")};
//   font-weight: 500;
// `;

// const SubjectGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
//   gap: 1.6rem;
//   margin-top: 1.5rem;
// `;

// const SubjectCard = styled.div`
//   background: ${({ theme }) => theme.card || "#ffffff"};
//   border-radius: 18px;
//   padding: 1.8rem;
//   box-shadow: ${({ theme }) => theme.shadow || "0 4px 15px rgba(0,0,0,0.1)"};
//   border: 1px solid ${({ theme }) => theme.border};
//   transition: all 0.3s ease;
//   &:hover {
//     transform: translateY(-8px);
//     box-shadow: 0 20px 40px rgba(0,0,0,0.12);
//   }
// `;

// const SubjectHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 1.2rem;
// `;

// const SubjectName = styled.h4`
//   font-size: 1.4rem;
//   font-weight: 700;
//   margin: 0;
// `;

// const SubjectCode = styled.span`
//   background: ${({ theme }) => theme.accent}22;
//   color: ${({ theme }) => theme.accent};
//   padding: 0.4rem 1rem;
//   border-radius: 30px;
//   font-size: 0.9rem;
//   font-weight: 600;
// `;

// const CurrentTeacher = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 1rem;
//   padding: 1rem;
//   background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#f8fafc"};
//   border-radius: 14px;
//   margin: 1rem 0;
//   font-weight: 500;
// `;

// const NoTeacher = styled.div`
//   color: ${({ theme }) => theme.muted};
//   font-style: italic;
//   padding: 1.2rem;
//   text-align: center;
//   background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#f1f5f9"};
//   border-radius: 14px;
//   margin: 1rem 0;
//   border: 2px dashed ${({ theme }) => theme.border};
// `;

// const TeacherSelect = styled.select`
//   width: 100%;
//   padding: 1rem;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.input || theme.bg};
//   color: ${({ theme }) => theme.text};
//   font-size: 1rem;
//   margin: 1rem 0;
//   cursor: pointer;
// `;

// const RemoveBtn = styled.button`
//   padding: 0.9rem 1.2rem;
//   background: #ef4444;
//   color: white;
//   border: none;
//   border-radius: 12px;
//   cursor: pointer;
//   font-weight: 600;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 0.5rem;
//   transition: all 0.2s;
//   &:hover { background: #dc2626; }
// `;

// const List = styled.ul`
//   list-style: none;
//   padding: 0;
//   display: flex;
//   flex-direction: column;
//   gap: 1rem;
// `;

// const ListItem = styled.li`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#f1f5f9"};
//   padding: 1rem;
//   border-radius: 12px;
//   box-shadow: ${({ theme }) => theme.shadow};
// `;

// const ItemName = styled.span`
//   font-weight: 600;
//   font-size: 1rem;
// `;

// const AssignForm = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 1rem;
//   margin-top: 1.5rem;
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

// export default function ClassDetailPage() {
//   const { user, loading: authLoading } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const [selectedClass, setSelectedClass] = useState(null);
//   const [teachers, setTeachers] = useState([]);
//   const [allStudents, setAllStudents] = useState([]);
//   const [allSubjects, setAllSubjects] = useState([]);
//   const [classStudents, setClassStudents] = useState([]);
//   const [classSubjects, setClassSubjects] = useState([]);
//   const [subjectTeachers, setSubjectTeachers] = useState([]);
//   const [tab, setTab] = useState("students");

//   const [assignStudentData, setAssignStudentData] = useState({ student_id: "" });
//   const [assignSubjectData, setAssignSubjectData] = useState({ subject_id: "" });
//   const [assignData, setAssignData] = useState({ teacher_id: "" });
//   const [msg, setMsg] = useState({ text: "", success: false });
//   const [busy, setBusy] = useState(false);

//   useEffect(() => {
//     if (user && id) {
//       fetchClass();
//       fetchStudents();
//       fetchSubjects();
//       if (user.role === "admin") fetchTeachers();
//       fetchClassStudents();
//       fetchClassSubjects();
//       fetchSubjectTeachers();
//     }
//   }, [user, id]);

//   const fetchClass = async () => {
//     try {
//       const res = await api.get(`/api/classes/${id}`);
//       setSelectedClass(res.data);
//       setAssignData({ teacher_id: res.data.teacher_id || "" });
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchTeachers = async () => {
//     try {
//       const res = await api.get("/api/classes/teachers");
//       const data = Array.isArray(res.data) ? res.data : res.data.teachers || [];
//       const unique = Array.from(new Map(data.map(t => [t.id, t])).values());
//       setTeachers(unique);
//     } catch (error) {
//       console.error(error);
//       setTeachers([]);
//     }
//   };

//   const fetchStudents = async () => {
//     try {
//       const res = await api.get("/api/students");
//       const students = res.data.students || res.data || [];
//       const unique = Array.from(new Map(students.map(s => [s.id, s])).values());
//       setAllStudents(unique);
//     } catch (err) {
//       console.error(err);
//       setAllStudents([]);
//     }
//   };

//   const fetchSubjects = async () => {
//     try {
//       const res = await api.get("/api/subjects");
//       const subjects = res.data || [];
//       const unique = Array.from(new Map(subjects.map(s => [s.id, s])).values());
//       setAllSubjects(unique);
//     } catch (err) {
//       console.error(err);
//       setAllSubjects([]);
//     }
//   };

//   const fetchClassStudents = async () => {
//     try {
//       const res = await api.get(`/api/class-roster/${id}`);
//       const roster = res.data || [];
//       const unique = Array.from(new Map(roster.map(s => [s.id, s])).values());
//       setClassStudents(unique);
//     } catch (err) {
//       console.error(err);
//       setClassStudents([]);
//     }
//   };

//   const fetchClassSubjects = async () => {
//     try {
//       const res = await api.get(`/api/subjects/class/${id}`);
//       const subjects = res.data || [];
//       const unique = Array.from(new Map(subjects.map(s => [s.id, s])).values());
//       setClassSubjects(unique);
//     } catch (err) {
//       console.error(err);
//       setClassSubjects([]);
//     }
//   };

//   const fetchSubjectTeachers = async () => {
//     try {
//       const res = await api.get(`/api/subjects/class-teachers/${id}`);
//       const assignments = res.data || [];
//       const unique = Array.from(new Map(assignments.map(a => [a.subject_id, a])).values());
//       setSubjectTeachers(unique);
//     } catch (err) {
//       console.error("Failed to load subject teachers", err);
//       setSubjectTeachers([]);
//     }
//   };


// const handleAssignSubjectTeacher = async (subjectId, teacherId) => {
//   setBusy(true);

//   try {
//     await api.post("/api/subjects/assign-teacher-subject", {
//       class_id: id,
//       subject_id: subjectId,
//       teacher_id: teacherId || null,
//     });

//     await fetchSubjectTeachers();
//     await fetchClassSubjects();

//     setMsg({
//       text: teacherId ? "Teacher assigned!" : "Teacher removed!",
//       success: true,
//     });

//     setTimeout(() => setMsg({ text: "", success: false }), 3000);

//   } catch (err) {
//     setMsg({
//       text: err.response?.data?.message || "Operation failed",
//       success: false,
//     });

//     setTimeout(() => setMsg({ text: "", success: false }), 3000);

//   } finally {
//     setBusy(false);
//   }
// };




//   const handleAssignTeacher = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/classes/assign-teacher", { class_id: id, teacher_id: assignData.teacher_id });
//       setMsg({ text: "Teacher assigned successfully!", success: true });
//       fetchClass();
//       setTimeout(() => setMsg({ text: "", success: false }), 3000);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Assignment failed", success: false });
//       setTimeout(() => setMsg({ text: "", success: false }), 3000);
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleAddStudent = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/class-roster/add", { class_id: id, student_id: assignStudentData.student_id });
//       setMsg({ text: "Student added successfully!", success: true });
//       fetchClassStudents();
//       setAssignStudentData({ student_id: "" });
//       setTimeout(() => setMsg({ text: "", success: false }), 3000);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to add student", success: false });
//       setTimeout(() => setMsg({ text: "", success: false }), 3000);
//     } finally {
//       setBusy(false);
//     }
//   };

//   // FIXED: Better error handling + consistent feedback
//   const handleRemoveStudent = async (studentId) => {
//     if (!window.confirm("Are you sure you want to remove this student from the class?")) return;

//     setBusy(true);
//     try {
//       await api.delete(`/api/class-roster/${id}/${studentId}`);
//       setMsg({ text: "Student removed successfully!", success: true });
//       fetchClassStudents(); // Refresh list
//       setTimeout(() => setMsg({ text: "", success: false }), 3000);
//     } catch (err) {
//       const errorMsg = err.response?.data?.message || "Failed to remove student";
//       setMsg({ text: errorMsg, success: false });
//       setTimeout(() => setMsg({ text: "", success: false }), 4000);
//       // Optional: refresh anyway if 404 (already removed)
//       if (err.response?.status === 404) {
//         fetchClassStudents();
//       }
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleAssignSubject = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/subjects/assign", { class_id: id, subject_id: assignSubjectData.subject_id });
//       setMsg({ text: "Subject assigned successfully!", success: true });
//       fetchClassSubjects();
//       setAssignSubjectData({ subject_id: "" });
//       setTimeout(() => setMsg({ text: "", success: false }), 3000);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to assign subject", success: false });
//       setTimeout(() => setMsg({ text: "", success: false }), 3000);
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleUnassignSubject = async (subjectId) => {
//     if (!window.confirm("Unassign this subject from the class?")) return;

//     setBusy(true);
//     try {
//       await api.post("/api/subjects/unassign", { class_id: id, subject_id: subjectId });
//       setMsg({ text: "Subject unassigned successfully!", success: true });
//       fetchClassSubjects();
//       fetchSubjectTeachers();
//       setTimeout(() => setMsg({ text: "", success: false }), 3000);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to unassign subject", success: false });
//       setTimeout(() => setMsg({ text: "", success: false }), 3000);
//     } finally {
//       setBusy(false);
//     }
//   };

//   if (authLoading || !selectedClass) return <Page><Alert>Loading...</Alert></Page>;
//   if (!user || !["admin", "teacher"].includes(user.role)) return <Page><Alert>Unauthorized</Alert></Page>;

//   const classTeacher = teachers.find(t => t.id === selectedClass.teacher_id);

//   return (
//     <Page>
//       <Header>
//         <BackBtn onClick={() => navigate("/admin/classes")}>
//           <FaArrowLeft /> Back to Classes
//         </BackBtn>
//         <Title>{selectedClass.name} Details</Title>
//       </Header>

//       <Section>
//         <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Class Information</h3>
//         <Info><strong>Code:</strong> {selectedClass.class_code}</Info>
//         <Info><strong>Grade:</strong> {selectedClass.grade_level}</Info>
//         <Info><strong>Description:</strong> {selectedClass.description || "—"}</Info>
//       </Section>

//       <Section>
//         <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Class Teacher (Homeroom)</h3>
//         {classTeacher ? (
//           <CurrentTeacher>
//             <FaUserTie />
//             <div>
//               <strong>{classTeacher.first_name} {classTeacher.last_name}</strong><br />
//               <small>{classTeacher.email}</small>
//             </div>
//           </CurrentTeacher>
//         ) : (
//           <NoTeacher>No class teacher assigned</NoTeacher>
//         )}

//         {user.role === "admin" && (
//           <AssignForm onSubmit={handleAssignTeacher}>
//             {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//             <Select value={assignData.teacher_id} onChange={e => setAssignData({ teacher_id: e.target.value })}>
//               <option value="">Select Teacher</option>
//               {teachers.map(t => (
//                 <option key={t.id} value={t.id}>
//                   {t.first_name} {t.last_name} ({t.email})
//                 </option>
//               ))}
//             </Select>
//             <SubmitBtn type="submit" disabled={busy}>
//               {busy ? "Assigning..." : "Assign Class Teacher"}
//             </SubmitBtn>
//           </AssignForm>
//         )}
//       </Section>

//       <TabContainer>
//         <Tab active={tab === "students"} onClick={() => setTab("students")}>
//           <FaUsers /> Students
//         </Tab>
//         <Tab active={tab === "subjects"} onClick={() => setTab("subjects")}>
//           <FaBook /> Subjects
//         </Tab>
//         <Tab active={tab === "subject-teachers"} onClick={() => setTab("subject-teachers")}>
//           <FaChalkboardTeacher /> Subject Teachers
//         </Tab>
//       </TabContainer>

//       {/* Students Tab */}
//       {tab === "students" && (
//         <>
//           <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Enrolled Students ({classStudents.length})</h3>
//           {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//           <List>
//             {classStudents.map(s => (
//               <ListItem key={s.id}>
//                 <ItemName><FaUserGraduate /> {s.first_name} {s.last_name} ({s.admission_no})</ItemName>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => handleRemoveStudent(s.id)} disabled={busy}>
//                     <FaTrash /> Remove
//                   </RemoveBtn>
//                 )}
//               </ListItem>
//             ))}
//             {classStudents.length === 0 && <Info>No students enrolled yet.</Info>}
//           </List>

//           {user.role === "admin" && (
//             <AssignForm onSubmit={handleAddStudent}>
//               <h4 style={{ margin: "1.5rem 0 0.5rem" }}>Add Student</h4>
//               <Select
//                 value={assignStudentData.student_id}
//                 onChange={e => setAssignStudentData({ student_id: e.target.value })}
//                 required
//               >
//                 <option value="">Select Student</option>
//                 {allStudents
//                   .filter(s => !classStudents.some(cs => cs.id === s.id))
//                   .map(s => (
//                     <option key={s.id} value={s.id}>
//                       {s.first_name} {s.last_name} ({s.admission_no})
//                     </option>
//                   ))}
//               </Select>
//               <SubmitBtn type="submit" disabled={busy}>
//                 {busy ? "Adding..." : "Add Student"}
//               </SubmitBtn>
//             </AssignForm>
//           )}
//         </>
//       )}

//       {/* Subjects Tab */}
//       {tab === "subjects" && (
//         <>
//           <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Assigned Subjects</h3>
//           {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//           <List>
//             {classSubjects.map(s => (
//               <ListItem key={s.id}>
//                 <ItemName><FaBook /> {s.name} ({s.code})</ItemName>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => handleUnassignSubject(s.id)} disabled={busy}>
//                     <FaTrash /> Unassign
//                   </RemoveBtn>
//                 )}
//               </ListItem>
//             ))}
//             {classSubjects.length === 0 && <Info>No subjects assigned yet.</Info>}
//           </List>

//           {user.role === "admin" && (
//             <AssignForm onSubmit={handleAssignSubject}>
//               <h4 style={{ margin: "1.5rem 0 0.5rem" }}>Assign Subject</h4>
//               <Select
//                 value={assignSubjectData.subject_id}
//                 onChange={e => setAssignSubjectData({ subject_id: e.target.value })}
//                 required
//               >
//                 <option value="">Select Subject</option>
//                 {allSubjects
//                   .filter(s => !classSubjects.some(cs => cs.id === s.id))
//                   .map(s => (
//                     <option key={s.id} value={s.id}>
//                       {s.name} ({s.code})
//                     </option>
//                   ))}
//               </Select>
//               <SubmitBtn type="submit" disabled={busy}>
//                 {busy ? "Assigning..." : "Assign Subject"}
//               </SubmitBtn>
//             </AssignForm>
//           )}
//         </>
//       )}

//       {/* Subject Teachers Tab */}
//       {tab === "subject-teachers" && (
//         <Section>
//           <h3 style={{ fontSize: "1.6rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.6rem" }}>
//             <FaChalkboardTeacher /> Subject Teachers
//           </h3>

//           {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}

//           {classSubjects.length === 0 ? (
//             <NoTeacher>No subjects assigned to this class yet.</NoTeacher>
//           ) : (
//             <SubjectGrid>
//               {classSubjects.map(subject => {
//                 const assignment = subjectTeachers.find(st => st.subject_id === subject.id);
//                 const teacher = assignment ? teachers.find(t => t.id === assignment.teacher_id) : null;

//                 return (
//                   <SubjectCard key={subject.id}>
//                     <SubjectHeader>
//                       <SubjectName>{subject.name}</SubjectName>
//                       <SubjectCode>{subject.code}</SubjectCode>
//                     </SubjectHeader>

//                     {teacher ? (
//                       <CurrentTeacher>
//                         <FaUserTie />
//                         <div>
//                           <strong>{teacher.first_name} {teacher.last_name}</strong><br />
//                           <small>{teacher.email}</small>
//                         </div>
//                         {user.role === "admin" && (
//                           <RemoveBtn onClick={() => handleAssignSubjectTeacher(subject.id, null)} disabled={busy}>
//                             <FaTrash />
//                           </RemoveBtn>
//                         )}
//                       </CurrentTeacher>
//                     ) : (
//                       <NoTeacher>No teacher assigned</NoTeacher>
//                     )}

//                     {user.role === "admin" && (
//                       <TeacherSelect
//                         value={teacher?.id || ""}
//                         onChange={e => handleAssignSubjectTeacher(subject.id, e.target.value || null)}
//                         disabled={busy}
//                       >
//                         <option value="">Choose Teacher</option>
//                         {teachers.map(t => (
//                           <option key={t.id} value={t.id}>
//                             {t.first_name} {t.last_name}
//                           </option>
//                         ))}
//                       </TeacherSelect>
//                     )}
//                   </SubjectCard>
//                 );
//               })}
//             </SubjectGrid>
//           )}
//         </Section>
//       )}
//     </Page>
//   );
// }


// // src/pages/Admin/ClassDetailPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import styled, { keyframes } from "styled-components";
// import { useTheme } from "styled-components";
// import { useToast } from "../components/Global/Toast";
// import { AuthContext } from "./Auth/AuthContext";
// import api from "../api/api";
// import {
//   FaArrowLeft,
//   FaUsers,
//   FaBook,
//   FaUserTie,
//   FaTrash,
//   FaUserGraduate,
//   FaChalkboardTeacher,
//   FaSpinner,
// } from "react-icons/fa";

// /* =========================================================
//    ANIMATIONS
// ========================================================= */

// const fadeIn = keyframes`
//   from { opacity: 0; transform: translateY(20px); }
//   to { opacity: 1; transform: translateY(0); }
// `;

// /* =========================================================
//    STYLED COMPONENTS
// ========================================================= */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 20px; }
//   @media (max-width: 480px) { padding: 16px; }
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 32px;
//   flex-wrap: wrap;
//   gap: 16px;
// `;

// const BackBtn = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   color: ${({ theme }) => theme.text};
//   padding: 12px 20px;
//   border-radius: 999px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;

//   &:hover {
//     background: ${({ theme }) => theme.hoverBg};
//   }
// `;

// const Title = styled.h1`
//   font-size: clamp(1.8rem, 5vw, 2.5rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   margin: 0;
// `;

// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 28px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   margin-bottom: 24px;
// `;

// const SectionTitle = styled.h3`
//   font-size: 1.45rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   margin-bottom: 20px;
//   color: ${({ theme }) => theme.text};
//   display: flex;
//   align-items: center;
//   gap: 10px;
// `;

// const Info = styled.p`
//   margin: 10px 0;
//   font-size: 1rem;
//   color: ${({ theme }) => theme.muted};
// `;

// const TabContainer = styled.div`
//   display: flex;
//   gap: 8px;
//   margin: 32px 0 24px;
//   flex-wrap: wrap;
// `;

// const Tab = styled.button`
//   padding: 14px 24px;
//   border: none;
//   border-radius: 12px;
//   background: ${({ active, theme }) => (active ? theme.primary : theme.backgroundAlt)};
//   color: ${({ active, theme }) => (active ? "white" : theme.text)};
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;
//   white-space: nowrap;

//   &:hover {
//     background: ${({ theme }) => theme.primary}cc;
//     color: white;
//   }
// `;

// const List = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 12px;
// `;

// const ListItem = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   background: ${({ theme }) => theme.backgroundAlt};
//   padding: 16px 20px;
//   border-radius: 14px;
//   border: 1px solid ${({ theme }) => theme.border};
// `;

// const SubjectGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
//   gap: 20px;
// `;

// const SubjectCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 24px;
//   transition: all 0.3s;

//   &:hover {
//     transform: translateY(-6px);
//     box-shadow: ${({ theme }) => theme.shadow};
//   }
// `;

// const RemoveBtn = styled.button`
//   padding: 8px 16px;
//   background: rgba(239, 68, 68, 0.1);
//   color: #ef4444;
//   border: none;
//   border-radius: 10px;
//   cursor: pointer;
//   font-weight: 600;
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   transition: all 0.2s;

//   &:hover {
//     background: rgba(239, 68, 68, 0.2);
//   }
// `;

// const SubmitBtn = styled.button`
//   width: 100%;
//   padding: 14px;
//   background: ${({ theme }) => theme.primary};
//   color: white;
//   border: none;
//   border-radius: 12px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;
//   margin-top: 8px;

//   &:hover:not(:disabled) {
//     transform: translateY(-2px);
//   }

//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//   }
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 60px 20px;
//   color: ${({ theme }) => theme.muted};
// `;

// const ConfirmDialog = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0, 0, 0, 0.6);
//   backdrop-filter: blur(6px);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   z-index: 2000;
//   padding: 16px;
// `;

// const ConfirmModal = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 28px;
//   max-width: 420px;
//   width: 100%;
// `;

// const ConfirmTitle = styled.h3`
//   margin: 0 0 12px 0;
//   font-family: 'Sora', sans-serif;
// `;

// const ConfirmText = styled.p`
//   margin: 0 0 24px 0;
//   color: ${({ theme }) => theme.muted};
// `;

// export default function ClassDetailPage() {
//   const { user, loading: authLoading } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const theme = useTheme();
//   const { addToast } = useToast();

//   const [selectedClass, setSelectedClass] = useState(null);
//   const [teachers, setTeachers] = useState([]);
//   const [allStudents, setAllStudents] = useState([]);
//   const [allSubjects, setAllSubjects] = useState([]);
//   const [classStudents, setClassStudents] = useState([]);
//   const [classSubjects, setClassSubjects] = useState([]);
//   const [subjectTeachers, setSubjectTeachers] = useState([]);
//   const [tab, setTab] = useState("students");

//   const [assignStudentData, setAssignStudentData] = useState({ student_id: "" });
//   const [assignSubjectData, setAssignSubjectData] = useState({ subject_id: "" });
//   const [assignData, setAssignData] = useState({ teacher_id: "" });
//   const [busy, setBusy] = useState(false);
//   const [confirmAction, setConfirmAction] = useState(null);

//   // Fetch Data
//   useEffect(() => {
//     if (user && id) {
//       fetchClass();
//       fetchStudents();
//       fetchSubjects();
//       if (user.role === "admin") fetchTeachers();
//       fetchClassStudents();
//       fetchClassSubjects();
//       fetchSubjectTeachers();
//     }
//   }, [user, id]);

//   const fetchClass = async () => {
//     try {
//       const res = await api.get(`/api/classes/${id}`);
//       setSelectedClass(res.data);
//       setAssignData({ teacher_id: res.data.teacher_id || "" });
//     } catch (err) {
//       addToast("Failed to load class details", "error");
//     }
//   };

//   const fetchTeachers = async () => {
//     try {
//       const res = await api.get("/api/classes/teachers");
//       const data = Array.isArray(res.data) ? res.data : res.data.teachers || [];
//       setTeachers(Array.from(new Map(data.map(t => [t.id, t])).values()));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchStudents = async () => {
//     try {
//       const res = await api.get("/api/students");
//       setAllStudents(res.data.students || res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchSubjects = async () => {
//     try {
//       const res = await api.get("/api/subjects");
//       setAllSubjects(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchClassStudents = async () => {
//     try {
//       const res = await api.get(`/api/class-roster/${id}`);
//       setClassStudents(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchClassSubjects = async () => {
//     try {
//       const res = await api.get(`/api/subjects/class/${id}`);
//       setClassSubjects(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchSubjectTeachers = async () => {
//     try {
//       const res = await api.get(`/api/subjects/class-teachers/${id}`);
//       setSubjectTeachers(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Handlers
//   const handleAssignTeacher = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/classes/assign-teacher", { class_id: id, teacher_id: assignData.teacher_id });
//       addToast("Homeroom teacher assigned successfully", "success");
//       fetchClass();
//     } catch (err) {
//       addToast(err.response?.data?.message || "Failed to assign teacher", "error");
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleAddStudent = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/class-roster/add", { class_id: id, student_id: assignStudentData.student_id });
//       addToast("Student added successfully", "success");
//       fetchClassStudents();
//       setAssignStudentData({ student_id: "" });
//     } catch (err) {
//       addToast(err.response?.data?.message || "Failed to add student", "error");
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleAssignSubject = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/subjects/assign", { class_id: id, subject_id: assignSubjectData.subject_id });
//       addToast("Subject assigned successfully", "success");
//       fetchClassSubjects();
//       setAssignSubjectData({ subject_id: "" });
//     } catch (err) {
//       addToast(err.response?.data?.message || "Failed to assign subject", "error");
//     } finally {
//       setBusy(false);
//     }
//   };

//   const confirmRemoveStudent = (studentId) => {
//     setConfirmAction({ type: "removeStudent", id: studentId });
//   };

//   const confirmUnassignSubject = (subjectId) => {
//     setConfirmAction({ type: "unassignSubject", id: subjectId });
//   };

//   const executeConfirm = async () => {
//     if (!confirmAction) return;
//     setBusy(true);

//     try {
//       if (confirmAction.type === "removeStudent") {
//         await api.delete(`/api/class-roster/${id}/${confirmAction.id}`);
//         addToast("Student removed successfully", "success");
//         fetchClassStudents();
//       } else if (confirmAction.type === "unassignSubject") {
//         await api.post("/api/subjects/unassign", { class_id: id, subject_id: confirmAction.id });
//         addToast("Subject unassigned successfully", "success");
//         fetchClassSubjects();
//         fetchSubjectTeachers();
//       }
//     } catch (err) {
//       addToast(err.response?.data?.message || "Operation failed", "error");
//     } finally {
//       setBusy(false);
//       setConfirmAction(null);
//     }
//   };

//   const handleAssignSubjectTeacher = async (subjectId, teacherId) => {
//     setBusy(true);
//     try {
//       await api.post("/api/subjects/assign-teacher-subject", {
//         class_id: id,
//         subject_id: subjectId,
//         teacher_id: teacherId || null,
//       });
//       addToast(teacherId ? "Teacher assigned!" : "Teacher removed!", "success");
//       fetchSubjectTeachers();
//       fetchClassSubjects();
//     } catch (err) {
//       addToast(err.response?.data?.message || "Failed to assign teacher", "error");
//     } finally {
//       setBusy(false);
//     }
//   };

//   if (authLoading || !selectedClass) return <Page><p>Loading class details...</p></Page>;
//   if (!["admin", "teacher"].includes(user?.role)) return <Page><p>Access Denied</p></Page>;

//   const classTeacher = teachers.find(t => t.id === selectedClass.teacher_id);

//   return (
//     <Page>
//       <Header>
//         <BackBtn onClick={() => navigate("/admin/classes")}>
//           <FaArrowLeft /> Back to Classes
//         </BackBtn>
//         <Title>{selectedClass.name}</Title>
//       </Header>

//       {/* Class Info */}
//       <Card>
//         <SectionTitle>Class Information</SectionTitle>
//         <Info><strong>Code:</strong> {selectedClass.class_code}</Info>
//         <Info><strong>Grade Level:</strong> {selectedClass.grade_level}</Info>
//         <Info><strong>Description:</strong> {selectedClass.description || "No description provided"}</Info>
//       </Card>

//       {/* Homeroom Teacher */}
//       <Card>
//         <SectionTitle><FaUserTie /> Homeroom Teacher</SectionTitle>
//         {classTeacher ? (
//           <div style={{ padding: "20px", background: theme.backgroundAlt, borderRadius: "12px" }}>
//             <strong>{classTeacher.first_name} {classTeacher.last_name}</strong><br />
//             <small>{classTeacher.email}</small>
//           </div>
//         ) : (
//           <p style={{ color: theme.muted, fontStyle: "italic" }}>No homeroom teacher assigned yet.</p>
//         )}

//         {user.role === "admin" && (
//           <form onSubmit={handleAssignTeacher} style={{ marginTop: "20px" }}>
//             <select
//               value={assignData.teacher_id}
//               onChange={(e) => setAssignData({ teacher_id: e.target.value })}
//               style={{ width: "100%", padding: "14px", borderRadius: "12px", marginBottom: "12px" }}
//             >
//               <option value="">Select Homeroom Teacher</option>
//               {teachers.map(t => (
//                 <option key={t.id} value={t.id}>
//                   {t.first_name} {t.last_name}
//                 </option>
//               ))}
//             </select>
//             <SubmitBtn type="submit" disabled={busy}>
//               {busy ? "Assigning..." : "Assign Homeroom Teacher"}
//             </SubmitBtn>
//           </form>
//         )}
//       </Card>

//       {/* Tabs */}
//       <TabContainer>
//         <Tab active={tab === "students"} onClick={() => setTab("students")}>
//           <FaUsers /> Students ({classStudents.length})
//         </Tab>
//         <Tab active={tab === "subjects"} onClick={() => setTab("subjects")}>
//           <FaBook /> Subjects ({classSubjects.length})
//         </Tab>
//         <Tab active={tab === "subject-teachers"} onClick={() => setTab("subject-teachers")}>
//           <FaChalkboardTeacher /> Subject Teachers
//         </Tab>
//       </TabContainer>

//       {/* Students Tab */}
//       {tab === "students" && (
//         <Card>
//           <SectionTitle><FaUsers /> Enrolled Students</SectionTitle>
//           <List>
//             {classStudents.map(s => (
//               <ListItem key={s.id}>
//                 <div>
//                   <FaUserGraduate style={{ marginRight: "10px" }} />
//                   <strong>{s.first_name} {s.last_name}</strong> ({s.admission_no})
//                 </div>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => confirmRemoveStudent(s.id)}>
//                     <FaTrash /> Remove
//                   </RemoveBtn>
//                 )}
//               </ListItem>
//             ))}
//             {classStudents.length === 0 && <EmptyState>No students enrolled yet.</EmptyState>}
//           </List>

//           {user.role === "admin" && (
//             <form onSubmit={handleAddStudent} style={{ marginTop: "24px" }}>
//               <h4>Add New Student</h4>
//               <select
//                 value={assignStudentData.student_id}
//                 onChange={(e) => setAssignStudentData({ student_id: e.target.value })}
//                 style={{ width: "100%", padding: "14px", borderRadius: "12px", margin: "12px 0" }}
//                 required
//               >
//                 <option value="">Select Student</option>
//                 {allStudents
//                   .filter(s => !classStudents.some(cs => cs.id === s.id))
//                   .map(s => (
//                     <option key={s.id} value={s.id}>
//                       {s.first_name} {s.last_name} ({s.admission_no})
//                     </option>
//                   ))}
//               </select>
//               <SubmitBtn type="submit" disabled={busy}>
//                 {busy ? "Adding..." : "Add Student to Class"}
//               </SubmitBtn>
//             </form>
//           )}
//         </Card>
//       )}

//       {/* Subjects Tab */}
//       {tab === "subjects" && (
//         <Card>
//           <SectionTitle><FaBook /> Assigned Subjects</SectionTitle>
//           <List>
//             {classSubjects.map(s => (
//               <ListItem key={s.id}>
//                 <div><FaBook style={{ marginRight: "10px" }} /> {s.name} ({s.code})</div>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => confirmUnassignSubject(s.id)}>
//                     <FaTrash /> Unassign
//                   </RemoveBtn>
//                 )}
//               </ListItem>
//             ))}
//             {classSubjects.length === 0 && <EmptyState>No subjects assigned yet.</EmptyState>}
//           </List>

//           {user.role === "admin" && (
//             <form onSubmit={handleAssignSubject} style={{ marginTop: "24px" }}>
//               <h4>Assign New Subject</h4>
//               <select
//                 value={assignSubjectData.subject_id}
//                 onChange={(e) => setAssignSubjectData({ subject_id: e.target.value })}
//                 style={{ width: "100%", padding: "14px", borderRadius: "12px", margin: "12px 0" }}
//                 required
//               >
//                 <option value="">Select Subject</option>
//                 {allSubjects
//                   .filter(s => !classSubjects.some(cs => cs.id === s.id))
//                   .map(s => (
//                     <option key={s.id} value={s.id}>
//                       {s.name} ({s.code})
//                     </option>
//                   ))}
//               </select>
//               <SubmitBtn type="submit" disabled={busy}>
//                 {busy ? "Assigning..." : "Assign Subject"}
//               </SubmitBtn>
//             </form>
//           )}
//         </Card>
//       )}

//       {/* Subject Teachers Tab */}
//       {tab === "subject-teachers" && (
//         <Card>
//           <SectionTitle><FaChalkboardTeacher /> Subject Teachers</SectionTitle>
//           {classSubjects.length === 0 ? (
//             <EmptyState>No subjects assigned to this class yet.</EmptyState>
//           ) : (
//             <SubjectGrid>
//               {classSubjects.map(subject => {
//                 const assignment = subjectTeachers.find(st => st.subject_id === subject.id);
//                 const currentTeacher = assignment ? teachers.find(t => t.id === assignment.teacher_id) : null;

//                 return (
//                   <SubjectCard key={subject.id}>
//                     <div style={{ marginBottom: "16px" }}>
//                       <strong>{subject.name}</strong> <span style={{ color: theme.muted }}>({subject.code})</span>
//                     </div>

//                     {currentTeacher ? (
//                       <div style={{ padding: "12px", background: theme.backgroundAlt, borderRadius: "12px", marginBottom: "12px" }}>
//                         <FaUserTie style={{ marginRight: "8px" }} />
//                         <strong>{currentTeacher.first_name} {currentTeacher.last_name}</strong>
//                       </div>
//                     ) : (
//                       <p style={{ color: theme.muted, fontStyle: "italic" }}>No teacher assigned</p>
//                     )}

//                     {user.role === "admin" && (
//                       <select
//                         value={currentTeacher?.id || ""}
//                         onChange={(e) => handleAssignSubjectTeacher(subject.id, e.target.value || null)}
//                         disabled={busy}
//                         style={{ width: "100%", padding: "12px", borderRadius: "12px", marginTop: "8px" }}
//                       >
//                         <option value="">Select Teacher</option>
//                         {teachers.map(t => (
//                           <option key={t.id} value={t.id}>
//                             {t.first_name} {t.last_name}
//                           </option>
//                         ))}
//                       </select>
//                     )}
//                   </SubjectCard>
//                 );
//               })}
//             </SubjectGrid>
//           )}
//         </Card>
//       )}

//       {/* Confirmation Modal */}
//       {confirmAction && (
//         <ConfirmDialog onClick={() => setConfirmAction(null)}>
//           <ConfirmModal onClick={e => e.stopPropagation()}>
//             <ConfirmTitle>Confirm Action</ConfirmTitle>
//             <ConfirmText>
//               {confirmAction.type === "removeStudent"
//                 ? "Remove this student from the class?"
//                 : "Unassign this subject from the class?"}
//             </ConfirmText>
//             <div style={{ display: "flex", gap: "12px" }}>
//               <button onClick={() => setConfirmAction(null)} style={{ flex: 1, padding: "12px" }}>
//                 Cancel
//               </button>
//               <button
//                 onClick={executeConfirm}
//                 disabled={busy}
//                 style={{ flex: 1, padding: "12px", background: "#ef4444", color: "white", border: "none", borderRadius: "12px" }}
//               >
//                 {busy ? "Processing..." : "Confirm"}
//               </button>
//             </div>
//           </ConfirmModal>
//         </ConfirmDialog>
//       )}
//     </Page>
//   );
// }








// // src/pages/Admin/ClassDetailPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import styled, { keyframes, useTheme } from "styled-components";
// import { useToast } from "../components/Global/Toast";
// import { AuthContext } from "./Auth/AuthContext";
// import api from "../api/api";
// import {
//   FaArrowLeft, FaUsers, FaBook, FaUserTie, FaTrash,
//   FaUserGraduate, FaChalkboardTeacher, FaSpinner,
// } from "react-icons/fa";

// /* =========================================================
//    ANIMATIONS
// ========================================================= */
// const fadeIn = keyframes`
//   from { opacity: 0; transform: translateY(20px); }
//   to   { opacity: 1; transform: translateY(0); }
// `;

// /* =========================================================
//    STYLED COMPONENTS
// ========================================================= */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;
//   box-sizing: border-box;
//   width: 100%;
//   overflow-x: hidden;

//   *, *::before, *::after { box-sizing: border-box; }

//   @media (max-width: 768px) { padding: 16px; }
//   @media (max-width: 480px) { padding: 12px 10px; }
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 28px;
//   flex-wrap: wrap;
//   gap: 14px;
// `;

// const BackBtn = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   color: ${({ theme }) => theme.text};
//   padding: 10px 18px;
//   border-radius: 999px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;
//   white-space: nowrap;

//   &:hover { background: ${({ theme }) => theme.hoverBg}; }

//   @media (max-width: 480px) { padding: 9px 14px; font-size: 13px; }
// `;

// const Title = styled.h1`
//   font-size: clamp(1.3rem, 4vw, 2.4rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   margin: 0;
//   word-break: break-word;
// `;

// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 22px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   margin-bottom: 20px;
//   width: 100%;
//   min-width: 0;

//   @media (max-width: 480px) { padding: 14px 12px; border-radius: 14px; }
// `;

// const SectionTitle = styled.h3`
//   font-size: clamp(1rem, 3vw, 1.35rem);
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   margin-bottom: 16px;
//   color: ${({ theme }) => theme.text};
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   flex-wrap: wrap;
// `;

// const Info = styled.p`
//   margin: 8px 0;
//   font-size: 0.95rem;
//   color: ${({ theme }) => theme.muted};
// `;

// /* Tabs */
// const TabContainer = styled.div`
//   display: flex;
//   gap: 8px;
//   margin: 24px 0 20px;
//   flex-wrap: wrap;
// `;

// const Tab = styled.button`
//   padding: 11px 20px;
//   border: none;
//   border-radius: 12px;
//   background: ${({ active, theme }) => active ? theme.primary : theme.backgroundAlt};
//   color: ${({ active, theme }) => active ? "white" : theme.text};
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.25s;
//   white-space: nowrap;
//   font-size: 13.5px;
//   display: flex;
//   align-items: center;
//   gap: 7px;

//   &:hover { background: ${({ theme }) => theme.primary}cc; color: white; }

//   @media (max-width: 480px) { padding: 9px 14px; font-size: 12.5px; }
// `;

// const List = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
// `;

// const ListItem = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   background: ${({ theme }) => theme.backgroundAlt};
//   padding: 14px 16px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   gap: 12px;
//   flex-wrap: wrap;

//   .info { display: flex; align-items: center; gap: 8px; font-size: 14px; min-width: 0; flex: 1; }
//   strong { word-break: break-word; }
// `;

// /* Subject grid: 2-col on desktop, 1-col on mobile */
// const SubjectGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
//   gap: 16px;
//   width: 100%;

//   @media (max-width: 640px) { grid-template-columns: 1fr; gap: 12px; }
// `;

// const SubjectCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 16px;
//   padding: 18px;
//   transition: all 0.25s;
//   min-width: 0;

//   &:hover { transform: translateY(-4px); box-shadow: ${({ theme }) => theme.shadow}; }

//   @media (max-width: 480px) { padding: 14px; }
// `;

// const RemoveBtn = styled.button`
//   padding: 7px 14px;
//   background: rgba(239,68,68,0.1);
//   color: #ef4444;
//   border: none;
//   border-radius: 10px;
//   cursor: pointer;
//   font-weight: 600;
//   font-size: 13px;
//   display: flex;
//   align-items: center;
//   gap: 5px;
//   transition: all 0.2s;
//   white-space: nowrap;
//   flex-shrink: 0;

//   &:hover { background: rgba(239,68,68,0.2); }
// `;

// const FormGroup = styled.div`
//   margin-top: 20px;

//   h4 {
//     font-family: 'Sora', sans-serif;
//     font-size: 14px;
//     font-weight: 700;
//     margin: 0 0 10px;
//     color: ${({ theme }) => theme.text};
//   }
// `;

// const StyledSelect = styled.select`
//   width: 100%;
//   padding: 12px 14px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
//   margin: 10px 0;
//   outline: none;
//   transition: border-color 0.2s;

//   &:focus { border-color: ${({ theme }) => theme.primary}; }
// `;

// const SubmitBtn = styled.button`
//   width: 100%;
//   padding: 13px;
//   background: ${({ theme }) => theme.primary};
//   color: white;
//   border: none;
//   border-radius: 12px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   font-size: 14px;
//   cursor: pointer;
//   transition: all 0.25s;
//   margin-top: 4px;

//   &:hover:not(:disabled) { transform: translateY(-2px); opacity: 0.92; }
//   &:disabled { opacity: 0.6; cursor: not-allowed; }
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 48px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-size: 14px;
// `;

// const ConfirmDialog = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0,0,0,0.6);
//   backdrop-filter: blur(6px);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   z-index: 2000;
//   padding: 16px;
// `;

// const ConfirmModal = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 24px;
//   max-width: 400px;
//   width: 100%;

//   @media (max-width: 480px) { padding: 18px 16px; border-radius: 14px; }
// `;

// const ConfirmTitle = styled.h3`
//   margin: 0 0 10px;
//   font-family: 'Sora', sans-serif;
//   font-size: 1.1rem;
// `;

// const ConfirmText = styled.p`
//   margin: 0 0 20px;
//   color: ${({ theme }) => theme.muted};
//   font-size: 14px;
// `;

// const ConfirmActions = styled.div`
//   display: flex;
//   gap: 10px;

//   button {
//     flex: 1;
//     padding: 12px;
//     border-radius: 12px;
//     font-weight: 600;
//     font-family: 'Sora', sans-serif;
//     cursor: pointer;
//     font-size: 14px;
//     border: none;
//     transition: all 0.2s;
//   }

//   .cancel {
//     background: ${({ theme }) => theme.backgroundAlt};
//     border: 1px solid ${({ theme }) => theme.border};
//     color: ${({ theme }) => theme.text};
//     &:hover { background: ${({ theme }) => theme.hoverBg}; }
//   }

//   .confirm {
//     background: #ef4444;
//     color: white;
//     &:hover:not(:disabled) { background: #dc2626; }
//     &:disabled { opacity: 0.6; cursor: not-allowed; }
//   }
// `;

// /* =========================================================
//    MAIN COMPONENT
// ========================================================= */

// export default function ClassDetailPage() {
//   const { user, loading: authLoading } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const theme = useTheme();
//   const { addToast } = useToast();

//   const [selectedClass, setSelectedClass] = useState(null);
//   const [teachers, setTeachers] = useState([]);
//   const [allStudents, setAllStudents] = useState([]);
//   const [allSubjects, setAllSubjects] = useState([]);
//   const [classStudents, setClassStudents] = useState([]);
//   const [classSubjects, setClassSubjects] = useState([]);
//   const [subjectTeachers, setSubjectTeachers] = useState([]);
//   const [tab, setTab] = useState("students");

//   const [assignStudentData, setAssignStudentData] = useState({ student_id: "" });
//   const [assignSubjectData, setAssignSubjectData] = useState({ subject_id: "" });
//   const [assignData, setAssignData] = useState({ teacher_id: "" });
//   const [busy, setBusy] = useState(false);
//   const [confirmAction, setConfirmAction] = useState(null);

//   useEffect(() => {
//     if (user && id) {
//       fetchClass();
//       fetchStudents();
//       fetchSubjects();
//       if (user.role === "admin") fetchTeachers();
//       fetchClassStudents();
//       fetchClassSubjects();
//       fetchSubjectTeachers();
//     }
//   }, [user, id]);

//   const fetchClass = async () => {
//     try {
//       const res = await api.get(`/api/classes/${id}`);
//       setSelectedClass(res.data);
//       setAssignData({ teacher_id: res.data.teacher_id || "" });
//     } catch { addToast("Failed to load class details", "error"); }
//   };

//   const fetchTeachers = async () => {
//     try {
//       const res = await api.get("/api/classes/teachers");
//       const data = Array.isArray(res.data) ? res.data : res.data.teachers || [];
//       setTeachers(Array.from(new Map(data.map(t => [t.id, t])).values()));
//     } catch (err) { console.error(err); }
//   };

//   const fetchStudents = async () => {
//     try {
//       const res = await api.get("/api/students");
//       setAllStudents(res.data.students || res.data || []);
//     } catch (err) { console.error(err); }
//   };

//   const fetchSubjects = async () => {
//     try {
//       const res = await api.get("/api/subjects");
//       setAllSubjects(res.data || []);
//     } catch (err) { console.error(err); }
//   };

//   const fetchClassStudents = async () => {
//     try {
//       const res = await api.get(`/api/class-roster/${id}`);
//       setClassStudents(res.data || []);
//     } catch (err) { console.error(err); }
//   };

//   const fetchClassSubjects = async () => {
//     try {
//       const res = await api.get(`/api/subjects/class/${id}`);
//       setClassSubjects(res.data || []);
//     } catch (err) { console.error(err); }
//   };

//   const fetchSubjectTeachers = async () => {
//     try {
//       const res = await api.get(`/api/subjects/class-teachers/${id}`);
//       setSubjectTeachers(res.data || []);
//     } catch (err) { console.error(err); }
//   };

//   const handleAssignTeacher = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/classes/assign-teacher", { class_id: id, teacher_id: assignData.teacher_id });
//       addToast("Homeroom teacher assigned successfully", "success");
//       fetchClass();
//     } catch (err) {
//       addToast(err.response?.data?.message || "Failed to assign teacher", "error");
//     } finally { setBusy(false); }
//   };

//   const handleAddStudent = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/class-roster/add", { class_id: id, student_id: assignStudentData.student_id });
//       addToast("Student added successfully", "success");
//       fetchClassStudents();
//       setAssignStudentData({ student_id: "" });
//     } catch (err) {
//       addToast(err.response?.data?.message || "Failed to add student", "error");
//     } finally { setBusy(false); }
//   };

//   const handleAssignSubject = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/subjects/assign", { class_id: id, subject_id: assignSubjectData.subject_id });
//       addToast("Subject assigned successfully", "success");
//       fetchClassSubjects();
//       setAssignSubjectData({ subject_id: "" });
//     } catch (err) {
//       addToast(err.response?.data?.message || "Failed to assign subject", "error");
//     } finally { setBusy(false); }
//   };

//   const executeConfirm = async () => {
//     if (!confirmAction) return;
//     setBusy(true);
//     try {
//       if (confirmAction.type === "removeStudent") {
//         await api.delete(`/api/class-roster/${id}/${confirmAction.id}`);
//         addToast("Student removed successfully", "success");
//         fetchClassStudents();
//       } else if (confirmAction.type === "unassignSubject") {
//         await api.post("/api/subjects/unassign", { class_id: id, subject_id: confirmAction.id });
//         addToast("Subject unassigned successfully", "success");
//         fetchClassSubjects();
//         fetchSubjectTeachers();
//       }
//     } catch (err) {
//       addToast(err.response?.data?.message || "Operation failed", "error");
//     } finally { setBusy(false); setConfirmAction(null); }
//   };

//   const handleAssignSubjectTeacher = async (subjectId, teacherId) => {
//     setBusy(true);
//     try {
//       await api.post("/api/subjects/assign-teacher-subject", {
//         class_id: id, subject_id: subjectId, teacher_id: teacherId || null,
//       });
//       addToast(teacherId ? "Teacher assigned!" : "Teacher removed!", "success");
//       fetchSubjectTeachers();
//       fetchClassSubjects();
//     } catch (err) {
//       addToast(err.response?.data?.message || "Failed to assign teacher", "error");
//     } finally { setBusy(false); }
//   };

//   if (authLoading || !selectedClass) return <Page><p>Loading class details...</p></Page>;
//   if (!["admin", "teacher"].includes(user?.role)) return <Page><p>Access Denied</p></Page>;

//   const classTeacher = teachers.find(t => t.id === selectedClass.teacher_id);

//   return (
//     <Page>
//       <Header>
//         <BackBtn onClick={() => navigate("/admin/classes")}>
//           <FaArrowLeft /> Back to Classes
//         </BackBtn>
//         <Title>{selectedClass.name}</Title>
//       </Header>

//       {/* Class Info */}
//       <Card>
//         <SectionTitle>Class Information</SectionTitle>
//         <Info><strong>Code:</strong> {selectedClass.class_code}</Info>
//         <Info><strong>Grade Level:</strong> {selectedClass.grade_level}</Info>
//         <Info><strong>Description:</strong> {selectedClass.description || "No description provided"}</Info>
//       </Card>

//       {/* Homeroom Teacher */}
//       <Card>
//         <SectionTitle><FaUserTie /> Homeroom Teacher</SectionTitle>
//         {classTeacher ? (
//           <div style={{ padding: "16px", background: theme.backgroundAlt, borderRadius: "12px" }}>
//             <strong>{classTeacher.first_name} {classTeacher.last_name}</strong><br />
//             <small style={{ color: theme.muted }}>{classTeacher.email}</small>
//           </div>
//         ) : (
//           <p style={{ color: theme.muted, fontStyle: "italic", fontSize: "14px" }}>No homeroom teacher assigned yet.</p>
//         )}

//         {user.role === "admin" && (
//           <form onSubmit={handleAssignTeacher}>
//             <FormGroup>
//               <StyledSelect
//                 value={assignData.teacher_id}
//                 onChange={(e) => setAssignData({ teacher_id: e.target.value })}
//               >
//                 <option value="">Select Homeroom Teacher</option>
//                 {teachers.map(t => (
//                   <option key={t.id} value={t.id}>{t.first_name} {t.last_name}</option>
//                 ))}
//               </StyledSelect>
//               <SubmitBtn type="submit" disabled={busy}>
//                 {busy ? "Assigning..." : "Assign Homeroom Teacher"}
//               </SubmitBtn>
//             </FormGroup>
//           </form>
//         )}
//       </Card>

//       {/* Tabs */}
//       <TabContainer>
//         <Tab active={tab === "students"} onClick={() => setTab("students")}>
//           <FaUsers /> Students ({classStudents.length})
//         </Tab>
//         <Tab active={tab === "subjects"} onClick={() => setTab("subjects")}>
//           <FaBook /> Subjects ({classSubjects.length})
//         </Tab>
//         <Tab active={tab === "subject-teachers"} onClick={() => setTab("subject-teachers")}>
//           <FaChalkboardTeacher /> Subject Teachers
//         </Tab>
//       </TabContainer>

//       {/* Students Tab */}
//       {tab === "students" && (
//         <Card>
//           <SectionTitle><FaUsers /> Enrolled Students</SectionTitle>
//           <List>
//             {classStudents.map(s => (
//               <ListItem key={s.id}>
//                 <div className="info">
//                   <FaUserGraduate style={{ flexShrink: 0 }} />
//                   <strong>{s.first_name} {s.last_name}</strong>
//                   <span style={{ color: theme.muted, fontSize: 12 }}>({s.admission_no})</span>
//                 </div>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => setConfirmAction({ type: "removeStudent", id: s.id })}>
//                     <FaTrash /> Remove
//                   </RemoveBtn>
//                 )}
//               </ListItem>
//             ))}
//             {classStudents.length === 0 && <EmptyState>No students enrolled yet.</EmptyState>}
//           </List>

//           {user.role === "admin" && (
//             <form onSubmit={handleAddStudent}>
//               <FormGroup>
//                 <h4>Add New Student</h4>
//                 <StyledSelect
//                   value={assignStudentData.student_id}
//                   onChange={(e) => setAssignStudentData({ student_id: e.target.value })}
//                   required
//                 >
//                   <option value="">Select Student</option>
//                   {allStudents
//                     .filter(s => !classStudents.some(cs => cs.id === s.id))
//                     .map(s => (
//                       <option key={s.id} value={s.id}>
//                         {s.first_name} {s.last_name} ({s.admission_no})
//                       </option>
//                     ))}
//                 </StyledSelect>
//                 <SubmitBtn type="submit" disabled={busy}>
//                   {busy ? "Adding..." : "Add Student to Class"}
//                 </SubmitBtn>
//               </FormGroup>
//             </form>
//           )}
//         </Card>
//       )}

//       {/* Subjects Tab */}
//       {tab === "subjects" && (
//         <Card>
//           <SectionTitle><FaBook /> Assigned Subjects</SectionTitle>
//           <List>
//             {classSubjects.map(s => (
//               <ListItem key={s.id}>
//                 <div className="info">
//                   <FaBook style={{ flexShrink: 0 }} />
//                   <strong>{s.name}</strong>
//                   <span style={{ color: theme.muted, fontSize: 12 }}>({s.code})</span>
//                 </div>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => setConfirmAction({ type: "unassignSubject", id: s.id })}>
//                     <FaTrash /> Unassign
//                   </RemoveBtn>
//                 )}
//               </ListItem>
//             ))}
//             {classSubjects.length === 0 && <EmptyState>No subjects assigned yet.</EmptyState>}
//           </List>

//           {user.role === "admin" && (
//             <form onSubmit={handleAssignSubject}>
//               <FormGroup>
//                 <h4>Assign New Subject</h4>
//                 <StyledSelect
//                   value={assignSubjectData.subject_id}
//                   onChange={(e) => setAssignSubjectData({ subject_id: e.target.value })}
//                   required
//                 >
//                   <option value="">Select Subject</option>
//                   {allSubjects
//                     .filter(s => !classSubjects.some(cs => cs.id === s.id))
//                     .map(s => (
//                       <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
//                     ))}
//                 </StyledSelect>
//                 <SubmitBtn type="submit" disabled={busy}>
//                   {busy ? "Assigning..." : "Assign Subject"}
//                 </SubmitBtn>
//               </FormGroup>
//             </form>
//           )}
//         </Card>
//       )}

//       {/* Subject Teachers Tab */}
//       {tab === "subject-teachers" && (
//         <Card>
//           <SectionTitle><FaChalkboardTeacher /> Subject Teachers</SectionTitle>
//           {classSubjects.length === 0 ? (
//             <EmptyState>No subjects assigned to this class yet.</EmptyState>
//           ) : (
//             <SubjectGrid>
//               {classSubjects.map(subject => {
//                 const assignment = subjectTeachers.find(st => st.subject_id === subject.id);
//                 const currentTeacher = assignment ? teachers.find(t => t.id === assignment.teacher_id) : null;
//                 return (
//                   <SubjectCard key={subject.id}>
//                     <div style={{ marginBottom: "12px" }}>
//                       <strong style={{ fontSize: "14px" }}>{subject.name}</strong>{" "}
//                       <span style={{ color: theme.muted, fontSize: "12px" }}>({subject.code})</span>
//                     </div>
//                     {currentTeacher ? (
//                       <div style={{ padding: "10px 12px", background: theme.backgroundAlt, borderRadius: "10px", marginBottom: "10px", fontSize: "13.5px" }}>
//                         <FaUserTie style={{ marginRight: "6px" }} />
//                         <strong>{currentTeacher.first_name} {currentTeacher.last_name}</strong>
//                       </div>
//                     ) : (
//                       <p style={{ color: theme.muted, fontStyle: "italic", fontSize: "13px" }}>No teacher assigned</p>
//                     )}
//                     {user.role === "admin" && (
//                       <StyledSelect
//                         value={currentTeacher?.id || ""}
//                         onChange={(e) => handleAssignSubjectTeacher(subject.id, e.target.value || null)}
//                         disabled={busy}
//                         style={{ marginTop: "6px" }}
//                       >
//                         <option value="">Select Teacher</option>
//                         {teachers.map(t => (
//                           <option key={t.id} value={t.id}>{t.first_name} {t.last_name}</option>
//                         ))}
//                       </StyledSelect>
//                     )}
//                   </SubjectCard>
//                 );
//               })}
//             </SubjectGrid>
//           )}
//         </Card>
//       )}

//       {/* Confirmation Modal */}
//       {confirmAction && (
//         <ConfirmDialog onClick={() => setConfirmAction(null)}>
//           <ConfirmModal onClick={e => e.stopPropagation()}>
//             <ConfirmTitle>Confirm Action</ConfirmTitle>
//             <ConfirmText>
//               {confirmAction.type === "removeStudent"
//                 ? "Remove this student from the class?"
//                 : "Unassign this subject from the class?"}
//             </ConfirmText>
//             <ConfirmActions>
//               <button className="cancel" onClick={() => setConfirmAction(null)}>Cancel</button>
//               <button className="confirm" onClick={executeConfirm} disabled={busy}>
//                 {busy ? "Processing..." : "Confirm"}
//               </button>
//             </ConfirmActions>
//           </ConfirmModal>
//         </ConfirmDialog>
//       )}
//     </Page>
//   );
// }






// // src/pages/Teacher/TeacherStudentReport.jsx
// import React, { useEffect, useState, useRef } from 'react';
// import styled, { useTheme } from 'styled-components';
// import { useParams, useNavigate } from 'react-router-dom';
// import { FaArrowLeft, FaUserGraduate, FaFilePdf, FaSpinner } from 'react-icons/fa';
// import api from "../api/api";
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';
// import { useToast } from '../components/Global/Toast';

// /* =========================================================
//    STYLED COMPONENTS
// ========================================================= */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;
//   box-sizing: border-box;
//   width: 100%;
//   overflow-x: hidden;

//   *, *::before, *::after { box-sizing: border-box; }

//   @media (max-width: 768px) { padding: 16px; }
//   @media (max-width: 480px) { padding: 12px 10px; }
// `;

// const Header = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   flex-wrap: wrap;
//   gap: 12px;
//   margin-bottom: 24px;

//   @media (max-width: 480px) { gap: 10px; }
// `;

// const BackButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   color: ${({ theme }) => theme.text};
//   padding: 10px 18px;
//   border-radius: 999px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;
//   white-space: nowrap;

//   &:hover { background: ${({ theme }) => theme.hoverBg}; }

//   @media (max-width: 480px) { padding: 9px 14px; font-size: 13px; }
// `;

// const ExportButton = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   background: linear-gradient(135deg, #e74c3c, #c0392b);
//   color: white;
//   border: none;
//   padding: 11px 20px;
//   border-radius: 999px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.3s;
//   box-shadow: 0 4px 14px rgba(231,76,60,0.3);
//   white-space: nowrap;

//   &:hover:not(:disabled) {
//     transform: translateY(-2px);
//     box-shadow: 0 6px 20px rgba(231,76,60,0.4);
//   }
//   &:disabled { opacity: 0.7; cursor: not-allowed; }

//   @media (max-width: 480px) { padding: 9px 14px; font-size: 13px; }
// `;

// const Title = styled.h1`
//   font-size: clamp(1.2rem, 4vw, 2.2rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   margin: 0;
//   display: flex;
//   align-items: center;
//   gap: 10px;
// `;

// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   padding: 24px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   margin-bottom: 20px;
//   width: 100%;
//   min-width: 0;

//   @media (max-width: 480px) { padding: 14px 12px; border-radius: 14px; }
// `;

// const StudentInfo = styled.div`
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 14px;
//   padding: 18px 20px;
//   margin-bottom: 24px;
//   font-size: 0.95rem;
//   line-height: 1.8;

//   @media (max-width: 480px) {
//     padding: 14px;
//     font-size: 0.88rem;
//   }
// `;

// const SemesterSelector = styled.div`
//   margin-bottom: 20px;
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   flex-wrap: wrap;

//   label {
//     font-weight: 600;
//     color: ${({ theme }) => theme.muted};
//     font-family: 'Sora', sans-serif;
//     font-size: 14px;
//   }

//   select {
//     padding: 10px 14px;
//     border-radius: 12px;
//     border: 1px solid ${({ theme }) => theme.border};
//     background: ${({ theme }) => theme.backgroundAlt};
//     color: ${({ theme }) => theme.text};
//     font-size: 14px;
//     min-width: 200px;
//     flex: 1;
//     max-width: 320px;
//   }
// `;

// /* Table: scrollable wrapper so it never clips */
// const ReportTableWrapper = styled.div`
//   overflow-x: auto;
//   -webkit-overflow-scrolling: touch;
//   border-radius: 14px;
//   border: 1px solid ${({ theme }) => theme.border};
//   width: 100%;
// `;

// const Table = styled.table`
//   width: 100%;
//   min-width: 620px;       /* forces scroll on narrow screens */
//   border-collapse: collapse;

//   th, td {
//     padding: 14px 10px;
//     text-align: center;
//     border-bottom: 1px solid ${({ theme }) => theme.border};
//     white-space: nowrap;
//     font-size: 13.5px;
//   }

//   th {
//     background: ${({ theme }) => theme.primary};
//     color: white;
//     font-weight: 600;
//     font-family: 'Sora', sans-serif;
//     font-size: 13px;
//   }

//   tr:last-child td {
//     font-weight: 700;
//     background: ${({ theme }) => theme.backgroundAlt};
//   }

//   @media (max-width: 480px) {
//     th, td { padding: 11px 8px; font-size: 12px; }
//   }
// `;

// const GradingScale = styled.div`
//   margin-top: 28px;
//   padding: 20px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 14px;

//   @media (max-width: 480px) { padding: 14px; }
// `;

// const ScaleGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//   gap: 10px;
//   margin-top: 14px;

//   @media (max-width: 500px) { grid-template-columns: 1fr 1fr; gap: 8px; }
//   @media (max-width: 360px) { grid-template-columns: 1fr; }
// `;

// const ScaleItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   padding: 9px 12px;
//   background: ${({ theme }) => theme.surface};
//   border-radius: 10px;
//   border-left: 4px solid ${({ color }) => color};
//   font-size: 0.88rem;
// `;

// /* =========================================================
//    MAIN COMPONENT
// ========================================================= */

// const TeacherStudentReport = () => {
//   const { classId, studentId } = useParams();
//   const navigate = useNavigate();
//   const theme = useTheme();
//   const { addToast } = useToast();
//   const reportRef = useRef(null);

//   const [studentName, setStudentName] = useState('Loading...');
//   const [classInfo, setClassInfo] = useState({ name: '', class_code: '' });
//   const [subjectGrades, setSubjectGrades] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [exporting, setExporting] = useState(false);
//   const [semesters, setSemesters] = useState([]);
//   const [semesterId, setSemesterId] = useState('');

//   useEffect(() => {
//     api.get('/grade-page/semesters')
//       .then(res => {
//         setSemesters(res.data || []);
//         if (res.data?.length > 0) setSemesterId(res.data[0].id);
//       })
//       .catch(() => addToast("Failed to load semesters", "error"));
//   }, [addToast]);

//   const getLetterGrade = (avg) => {
//     if (avg >= 90) return "A";
//     if (avg >= 85) return "A-";
//     if (avg >= 80) return "B+";
//     if (avg >= 75) return "B";
//     if (avg >= 70) return "B-";
//     if (avg >= 65) return "C+";
//     if (avg >= 60) return "C";
//     if (avg >= 55) return "C-";
//     if (avg >= 50) return "D";
//     return "F";
//   };

//   useEffect(() => {
//     if (!semesterId) return;
//     const fetchReport = async () => {
//       try {
//         setLoading(true);
//         const [classRes, studentRes, reportRes] = await Promise.all([
//           api.get(`/api/classes/${classId}`),
//           api.get(`/api/students/${studentId}`),
//           api.get(`/grade-page/homeroom/${classId}/report/${studentId}`, { params: { semesterId } })
//         ]);
//         setClassInfo({ name: classRes.data.name || 'Unknown Class', class_code: classRes.data.class_code || '' });
//         const { first_name, last_name } = studentRes.data;
//         setStudentName(`${first_name || ''} ${last_name || ''}`.trim());
//         setSubjectGrades(reportRes.data.subjects || []);
//       } catch (err) {
//         console.error(err);
//         addToast("Failed to load student report", "error");
//         navigate(-1);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchReport();
//   }, [classId, studentId, semesterId, navigate, addToast]);

//   const exportToPDF = async () => {
//     if (!reportRef.current) return;
//     setExporting(true);
//     try {
//       const canvas = await html2canvas(reportRef.current, { scale: 2, useCORS: true, backgroundColor: theme.background });
//       const imgData = canvas.toDataURL('image/png');
//       const pdf = new jsPDF('p', 'mm', 'a4');
//       const pdfWidth = pdf.internal.pageSize.getWidth();
//       const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
//       pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
//       pdf.save(`Report_${studentName.replace(/\s+/g, '_')}.pdf`);
//       addToast("Report exported successfully", "success");
//     } catch (err) {
//       console.error(err);
//       addToast("Failed to export PDF", "error");
//     } finally {
//       setExporting(false);
//     }
//   };

//   if (loading) return <Page><p>Loading report...</p></Page>;

//   const overallAverage = subjectGrades.length
//     ? (subjectGrades.reduce((sum, sub) => sum + Number(sub.average || 0), 0) / subjectGrades.length).toFixed(1)
//     : "0.0";
//   const overallGrade = getLetterGrade(parseFloat(overallAverage));

//   return (
//     <Page>
//       <Header>
//         <BackButton onClick={() => navigate(-1)}>
//           <FaArrowLeft /> Back
//         </BackButton>
//         <Title>
//           <FaUserGraduate color={theme.primary} />
//           Academic Report
//         </Title>
//         <ExportButton onClick={exportToPDF} disabled={exporting}>
//           {exporting ? <><FaSpinner /> Exporting...</> : <><FaFilePdf /> Export PDF</>}
//         </ExportButton>
//       </Header>

//       <SemesterSelector>
//         <label>Semester:</label>
//         <select value={semesterId} onChange={(e) => setSemesterId(e.target.value)}>
//           {semesters.map(s => (
//             <option key={s.id} value={s.id}>{s.name}</option>
//           ))}
//         </select>
//       </SemesterSelector>

//       <div ref={reportRef}>
//         <Card>
//           <StudentInfo>
//             <strong>Student:</strong> {studentName}<br />
//             <strong>Class:</strong> {classInfo.name} ({classInfo.class_code})<br />
//             <strong>Semester:</strong> {semesters.find(s => s.id === semesterId)?.name || "N/A"}<br />
//             <strong>Generated:</strong> {new Date().toLocaleDateString('en-GB')}
//           </StudentInfo>

//           <ReportTableWrapper>
//             <Table>
//               <thead>
//                 <tr>
//                   <th>Subject</th>
//                   <th>Midterm</th>
//                   <th>Project</th>
//                   <th>Classwork</th>
//                   <th>Homework</th>
//                   <th>Final Exam</th>
//                   <th>Average</th>
//                   <th>Grade</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {subjectGrades.map((sg, i) => (
//                   <tr key={i}>
//                     <td><strong>{sg.subject}</strong></td>
//                     <td>{sg.midterm}</td>
//                     <td>{sg.project}</td>
//                     <td>{sg.classwork}</td>
//                     <td>{sg.homework}</td>
//                     <td>{sg.finalExam}</td>
//                     <td><strong>{sg.average}%</strong></td>
//                     <td><strong>{sg.letterGrade || getLetterGrade(sg.average)}</strong></td>
//                   </tr>
//                 ))}
//                 <tr>
//                   <td colSpan="6"><strong>Overall Average</strong></td>
//                   <td><strong>{overallAverage}%</strong></td>
//                   <td><strong>{overallGrade}</strong></td>
//                 </tr>
//               </tbody>
//             </Table>
//           </ReportTableWrapper>

//           <GradingScale>
//             <strong style={{ fontSize: '1rem' }}>Grading Scale</strong>
//             <ScaleGrid>
//               <ScaleItem color="#10b981"><strong>A</strong> (90–100) — Excellent</ScaleItem>
//               <ScaleItem color="#10b981"><strong>A-</strong> (85–89) — Excellent</ScaleItem>
//               <ScaleItem color="#22c55e"><strong>B+</strong> (80–84) — Very Good</ScaleItem>
//               <ScaleItem color="#22c55e"><strong>B</strong> (75–79) — Good</ScaleItem>
//               <ScaleItem color="#22c55e"><strong>B-</strong> (70–74) — Good</ScaleItem>
//               <ScaleItem color="#eab308"><strong>C+</strong> (65–69) — Satisfactory</ScaleItem>
//               <ScaleItem color="#eab308"><strong>C</strong> (60–64) — Satisfactory</ScaleItem>
//               <ScaleItem color="#eab308"><strong>C-</strong> (55–59) — Fair</ScaleItem>
//               <ScaleItem color="#f97316"><strong>D</strong> (50–54) — Poor</ScaleItem>
//               <ScaleItem color="#ef4444"><strong>F</strong> (Below 50) — Failing</ScaleItem>
//             </ScaleGrid>
//           </GradingScale>
//         </Card>
//       </div>
//     </Page>
//   );
// };

// export default TeacherStudentReport;



// src/pages/Teacher/TeacherStudentReport.jsx
import React, { useEffect, useState, useRef } from 'react';
import styled, { useTheme } from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaUserGraduate, FaFilePdf, FaSpinner } from 'react-icons/fa';
import api from "../api/api";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useToast } from '../components/Global/Toast';

/* =========================================================
   STYLED COMPONENTS
========================================================= */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px; }
  @media (max-width: 480px) { padding: 16px; }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  padding: 11px 20px;
  border-radius: 999px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateX(-3px);
  }

  @media (max-width: 480px) {
    padding: 9px 14px;
    font-size: 13.5px;
  }
`;

const ExportButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: white;
  border: none;
  padding: 11px 22px;
  border-radius: 999px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 14px rgba(231, 76, 60, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(231, 76, 60, 0.4);
  }
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  @media (max-width: 480px) {
    padding: 9px 16px;
    font-size: 13.5px;
  }
`;

const Title = styled.h1`
  font-size: clamp(1.5rem, 5vw, 2.3rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  margin-bottom: 24px;
  transition: all 0.35s;

  @media (max-width: 480px) {
    padding: 20px 16px;
    border-radius: 16px;
  }
`;

const StudentInfo = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 24px;
  line-height: 1.75;
  font-size: 15px;

  @media (max-width: 480px) {
    padding: 16px;
    font-size: 14px;
  }
`;

const SemesterSelector = styled.div`
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  label {
    font-weight: 600;
    color: ${({ theme }) => theme.muted};
    font-family: 'Sora', sans-serif;
    white-space: nowrap;
  }

  select {
    padding: 12px 16px;
    border-radius: 12px;
    border: 1px solid ${({ theme }) => theme.border};
    background: ${({ theme }) => theme.backgroundAlt};
    color: ${({ theme }) => theme.text};
    font-size: 15px;
    min-width: 220px;
    flex: 1;
    max-width: 340px;
  }
`;

const ReportTableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.border};
  margin-bottom: 24px;
`;

const Table = styled.table`
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;

  th, td {
    padding: 16px 12px;
    text-align: center;
    border-bottom: 1px solid ${({ theme }) => theme.border};
    font-size: 14.5px;
  }

  th {
    background: ${({ theme }) => theme.primary};
    color: white;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  tr:last-child td {
    font-weight: 700;
    background: ${({ theme }) => theme.backgroundAlt};
  }

  @media (max-width: 480px) {
    th, td {
      padding: 12px 8px;
      font-size: 13px;
    }
  }
`;

const GradingScale = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 24px;

  @media (max-width: 480px) {
    padding: 18px;
  }
`;

const ScaleTitle = styled.h3`
  margin: 0 0 16px 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

const ScaleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;

  @media (max-width: 600px) {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const ScaleItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: ${({ theme }) => theme.surface};
  border-radius: 12px;
  border-left: 5px solid ${({ color }) => color};
  font-size: 14.5px;
  font-weight: 500;

  @media (max-width: 480px) {
    padding: 11px 14px;
    font-size: 14px;
  }
`;

/* =========================================================
   MAIN COMPONENT
========================================================= */

const TeacherStudentReport = () => {
  const { classId, studentId } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const { addToast } = useToast();
  const reportRef = useRef(null);

  const [studentName, setStudentName] = useState('Loading...');
  const [classInfo, setClassInfo] = useState({ name: '', class_code: '' });
  const [subjectGrades, setSubjectGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [semesters, setSemesters] = useState([]);
  const [semesterId, setSemesterId] = useState('');

  // Fetch Semesters
  useEffect(() => {
    api.get('/grade-page/semesters')
      .then(res => {
        setSemesters(res.data || []);
        if (res.data?.length > 0) setSemesterId(res.data[0].id);
      })
      .catch(() => addToast("Failed to load semesters", "error"));
  }, [addToast]);

  const getLetterGrade = (avg) => {
    if (avg >= 90) return "A";
    if (avg >= 85) return "A-";
    if (avg >= 80) return "B+";
    if (avg >= 75) return "B";
    if (avg >= 70) return "B-";
    if (avg >= 65) return "C+";
    if (avg >= 60) return "C";
    if (avg >= 55) return "C-";
    if (avg >= 50) return "D";
    return "F";
  };

  // Fetch Report Data
  useEffect(() => {
    if (!semesterId) return;

    const fetchReport = async () => {
      try {
        setLoading(true);
        const [classRes, studentRes, reportRes] = await Promise.all([
          api.get(`/api/classes/${classId}`),
          api.get(`/api/students/${studentId}`),
          api.get(`/grade-page/homeroom/${classId}/report/${studentId}`, {
            params: { semesterId }
          })
        ]);

        setClassInfo({
          name: classRes.data.name || 'Unknown Class',
          class_code: classRes.data.class_code || ''
        });

        const { first_name, last_name } = studentRes.data;
        setStudentName(`${first_name || ''} ${last_name || ''}`.trim());

        setSubjectGrades(reportRes.data.subjects || []);
      } catch (err) {
        console.error(err);
        addToast("Failed to load student report", "error");
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [classId, studentId, semesterId, navigate, addToast]);

  const exportToPDF = async () => {
    if (!reportRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: theme.background
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 10, 10, pdfWidth - 20, pdfHeight);
      pdf.save(`Report_${studentName.replace(/\s+/g, '_')}.pdf`);
      addToast("Report exported successfully", "success");
    } catch (err) {
      console.error(err);
      addToast("Failed to export PDF", "error");
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <Page>
        <p style={{ textAlign: 'center', padding: '60px 20px' }}>Loading student report...</p>
      </Page>
    );
  }

  const overallAverage = subjectGrades.length
    ? (subjectGrades.reduce((sum, sub) => sum + Number(sub.average || 0), 0) / subjectGrades.length).toFixed(1)
    : "0.0";

  const overallGrade = getLetterGrade(parseFloat(overallAverage));

  return (
    <Page>
      <Header>
        <BackButton onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </BackButton>

        <Title>
          <FaUserGraduate color={theme.primary} />
          Academic Report
        </Title>

        <ExportButton onClick={exportToPDF} disabled={exporting}>
          {exporting ? (
            <><FaSpinner className="animate-spin" /> Exporting...</>
          ) : (
            <><FaFilePdf /> Export PDF</>
          )}
        </ExportButton>
      </Header>

      <SemesterSelector>
        <label>Semester:</label>
        <select value={semesterId} onChange={(e) => setSemesterId(e.target.value)}>
          {semesters.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </SemesterSelector>

      <div ref={reportRef}>
        <Card>
          <StudentInfo>
            <strong>Student:</strong> {studentName}<br />
            <strong>Class:</strong> {classInfo.name} ({classInfo.class_code})<br />
            <strong>Semester:</strong> {semesters.find(s => s.id === semesterId)?.name || "N/A"}<br />
            <strong>Generated:</strong> {new Date().toLocaleDateString('en-GB')}
          </StudentInfo>

          <ReportTableWrapper>
            <Table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Midterm</th>
                  <th>Project</th>
                  <th>Classwork</th>
                  <th>Homework</th>
                  <th>Final Exam</th>
                  <th>Average</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {subjectGrades.map((sg, i) => (
                  <tr key={i}>
                    <td><strong>{sg.subject}</strong></td>
                    <td>{sg.midterm}</td>
                    <td>{sg.project}</td>
                    <td>{sg.classwork}</td>
                    <td>{sg.homework}</td>
                    <td>{sg.finalExam}</td>
                    <td><strong>{sg.average}%</strong></td>
                    <td><strong>{sg.letterGrade || getLetterGrade(sg.average)}</strong></td>
                  </tr>
                ))}
                <tr>
                  <td colSpan="6"><strong>Overall Average</strong></td>
                  <td><strong>{overallAverage}%</strong></td>
                  <td><strong>{overallGrade}</strong></td>
                </tr>
              </tbody>
            </Table>
          </ReportTableWrapper>

          <GradingScale>
            <ScaleTitle>Grading Scale</ScaleTitle>
            <ScaleGrid>
              <ScaleItem color="#10b981"><strong>A</strong> — 90–100 (Excellent)</ScaleItem>
              <ScaleItem color="#10b981"><strong>A-</strong> — 85–89 (Excellent)</ScaleItem>
              <ScaleItem color="#22c55e"><strong>B+</strong> — 80–84 (Very Good)</ScaleItem>
              <ScaleItem color="#22c55e"><strong>B</strong> — 75–79 (Good)</ScaleItem>
              <ScaleItem color="#22c55e"><strong>B-</strong> — 70–74 (Good)</ScaleItem>
              <ScaleItem color="#eab308"><strong>C+</strong> — 65–69 (Satisfactory)</ScaleItem>
              <ScaleItem color="#eab308"><strong>C</strong> — 60–64 (Satisfactory)</ScaleItem>
              <ScaleItem color="#eab308"><strong>C-</strong> — 55–59 (Fair)</ScaleItem>
              <ScaleItem color="#f97316"><strong>D</strong> — 50–54 (Poor)</ScaleItem>
              <ScaleItem color="#ef4444"><strong>F</strong> — Below 50 (Failing)</ScaleItem>
            </ScaleGrid>
          </GradingScale>
        </Card>
      </div>
    </Page>
  );
};

export default TeacherStudentReport;