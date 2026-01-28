
// // src/pages/classes/ClassDetailPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import styled, { keyframes } from "styled-components";
// import { AuthContext } from "./Auth/AuthContext";
// import api from "../api/api";
// import { FaArrowLeft, FaTimes, FaCheck, FaUsers, FaBook, FaUserTie, FaTrash, FaUserGraduate } from "react-icons/fa";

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

// const BackBtn = styled.button`
//   background: transparent;
//   border: none;
//   color: ${({ theme }) => theme.accent};
//   font-size: 1.2rem;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 0.5rem;
// `;

// const TabContainer = styled.div`
//   display: flex;
//   gap: 1rem;
//   margin-bottom: 1.5rem;
// `;

// const Tab = styled.button`
//   padding: 0.8rem 1.5rem;
//   border-radius: 12px 12px 0 0;
//   border: none;
//   background: ${props => props.active ? ({ theme }) => theme.accent : ({ theme }) => theme.border};
//   color: ${props => props.active ? "white" : ({ theme }) => theme.text};
//   cursor: pointer;
//   font-weight: 600;
//   transition: all 0.3s;

//   &:hover {
//     background: ${({ theme }) => theme.accent}cc;
//   }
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

// const RemoveBtn = styled.button`
//   background: #ef4444;
//   color: white;
//   padding: 0.5rem 1rem;
//   border-radius: 8px;
//   border: none;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 0.5rem;

//   &:hover {
//     background: #dc2626;
//   }
// `;

// const AssignForm = styled.form`
//   display: flex;
//   flex-direction: column;
//   gap: 1rem;
//   margin-top: 1.5rem;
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

// const Info = styled.p`
//   margin: 0.5rem 0;
//   font-size: 0.95rem;
//   color: ${({ theme }) => theme.muted};
// `;

// const Section = styled.div`
//   margin-bottom: 2rem;
// `;


// export default function ClassDetailPage() {
//   const { user, loading } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [teachers, setTeachers] = useState([]);
//   const [allStudents, setAllStudents] = useState([]);
//   const [allSubjects, setAllSubjects] = useState([]);
//   const [classStudents, setClassStudents] = useState([]);
//   const [classSubjects, setClassSubjects] = useState([]);
//   const [tab, setTab] = useState('students');
//   const [assignStudentData, setAssignStudentData] = useState({ student_id: "" });
//   const [assignSubjectData, setAssignSubjectData] = useState({ subject_id: "" });
//   const [assignData, setAssignData] = useState({ teacher_id: "" });
//   const [msg, setMsg] = useState({ text: "", success: false });
//   const [busy, setBusy] = useState(false);

//   useEffect(() => {
//     if (user) {
//       fetchClass();
//       fetchStudents();
//       fetchSubjects();
//       if (user.role === "admin") fetchTeachers();
//       fetchClassStudents();
//       fetchClassSubjects();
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

//   // const fetchTeachers = async () => {
//   //   try {
//   //     const res = await api.post("/api/classes/assign-teacher");
//   //     const list = Array.isArray(res.data) ? res.data : Array.isArray(res.data.teachers) ? res.data.teachers : Array.isArray(res.data.data) ? res.data.data : [];
//   //     setTeachers(list);
//   //   } catch (error) {
//   //     console.error("Error fetching teachers", error);
//   //     setTeachers([]);
//   //   } 
//   // };
//   const fetchTeachers = async () => {
//   try {
//     const res = await api.get("/api/classes/teachers"); // Correct: GET + proper route
//     const list = Array.isArray(res.data)
//       ? res.data
//       : Array.isArray(res.data.teachers)
//       ? res.data.teachers
//       : Array.isArray(res.data.data)
//       ? res.data.data
//       : [];
//     setTeachers(list);
//   } catch (error) {
//     console.error("Error fetching teachers", error);
//     setTeachers([]);
//   }
// };  


//   const fetchStudents = async () => {
//     try {
//       const res = await api.get("/api/students");
//       const list = Array.isArray(res.data) ? res.data : Array.isArray(res.data.students) ? res.data.students : Array.isArray(res.data.data) ? res.data.data : [];
//       setAllStudents(list);
//     } catch (err) {
//       console.error("Failed to load students", err);
//       setAllStudents([]);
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

//   const fetchClassStudents = async () => {
//     try {
//       const res = await api.get(`/api/class-roster/${id}`);
//       setClassStudents(res.data);
//     } catch (err) {
//       console.error("Failed to load class students", err);
//     }
//   };

//   const fetchClassSubjects = async () => {
//     try {
//       const res = await api.get(`/api/subjects/class/${id}`);
//       setClassSubjects(res.data);
//     } catch (err) {
//       console.error("Failed to load class subjects", err);
//     }
//   };

//   const handleAssignTeacher = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/classes/assign-teacher", { class_id: id, teacher_id: assignData.teacher_id });
//       setMsg({ text: "Teacher assigned successfully!", success: true });
//       setTimeout(() => {
//         fetchClass();
//         setMsg({ text: "", success: false });
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Assignment failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleAddStudent = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     setMsg({ text: "", success: false });
//     try {
//       await api.post("/api/class-roster/add", { class_id: id, student_id: assignStudentData.student_id });
//       setMsg({ text: "Student added successfully!", success: true });
//       setTimeout(() => {
//         fetchClassStudents();
//         setAssignStudentData({ student_id: "" });
//         setMsg({ text: "", success: false });
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to add student", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleRemoveStudent = async (studentId) => {
//     if (!window.confirm("Remove this student from the class?")) return;
//     try {
//       await api.delete(`/api/class-roster/${id}/${studentId}`);
//       fetchClassStudents();
//     } catch (err) {
//       alert("Failed to remove student");
//     }
//   };

//   const handleAssignSubject = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     setMsg({ text: "", success: false });
//     try {
//       await api.post("/api/subjects/assign", { class_id: id, subject_id: assignSubjectData.subject_id });
//       setMsg({ text: "Subject assigned successfully!", success: true });
//       setTimeout(() => {
//         fetchClassSubjects();
//         setAssignSubjectData({ subject_id: "" });
//         setMsg({ text: "", success: false });
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed to assign subject", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleUnassignSubject = async (subjectId) => {
//     if (!window.confirm("Unassign this subject from the class?")) return;
//     try {
//       await api.post("/api/subjects/unassign", { class_id: id, subject_id: subjectId });
//       fetchClassSubjects();
//     } catch (err) {
//       alert("Failed to unassign subject");
//     }
//   };

//   if (loading || !selectedClass) return <Page><Alert>Loading...</Alert></Page>;
//   if (!user || !["admin", "teacher"].includes(user.role))
//     return <Page><Alert>Unauthorized Access</Alert></Page>;

//   const assignedTeacher = teachers.find(t => t.id === selectedClass.teacher_id);

//   return (
//     <Page>
//       <Header>
//         <BackBtn onClick={() => navigate('/admin/classes')}>
//           <FaArrowLeft /> Back to Classes
//         </BackBtn>
//         <Title>{selectedClass.name} Details</Title>
//       </Header>

//       <Section>
//         <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Class Information</h3>
//         <Info><strong>Code:</strong> {selectedClass.class_code}</Info>
//         <Info><strong>Grade:</strong> {selectedClass.grade_level}</Info>
//         <Info><strong>Description:</strong> {selectedClass.description || "No description"}</Info>
//       </Section>

//       {/* <Section>
//         <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Assigned Teacher</h3>
//         {assignedTeacher ? (
//           <Info><FaUserTie /> {assignedTeacher.first_name} {assignedTeacher.last_name}</Info>
//         ) : (
//           <Info>No teacher assigned</Info>
//         )}
//         {user.role === "admin" && (
//           <AssignForm onSubmit={handleAssignTeacher}>
//             {msg.text && tab === 'teacher' && <Alert success={msg.success}>{msg.text}</Alert>}
//             <Select
//               value={assignData.teacher_id}
//               onChange={(e) => setAssignData({ teacher_id: e.target.value })}
//             >
//               <option value="">Select a Teacher</option>
//               {teachers.map(t => (
//                 <option key={t.id} value={t.id}>
//                   {t.first_name} {t.last_name} ({t.email})
//                 </option>
//               ))}
//             </Select>
//             <SubmitBtn type="submit" disabled={busy}>
//               {busy ? "Assigning..." : "Assign Teacher"}
//             </SubmitBtn>
//           </AssignForm>
//         )}
//       </Section> */}


//       <Section>
//   <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Assigned Teacher</h3>

//   {assignedTeacher ? (
//     <Info><FaUserTie /> {assignedTeacher.first_name} {assignedTeacher.last_name}</Info>
//   ) : (
//     <Info>No teacher assigned</Info>
//   )}

//   {user.role === "admin" && (
//     <AssignForm onSubmit={handleAssignTeacher}>
      
//       {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}

//       <Select
//         value={assignData.teacher_id}
//         onChange={(e) => setAssignData({ teacher_id: e.target.value })}
//       >
//         <option value="">Select a Teacher</option>
//         {teachers.map(t => (
//           <option key={t.id} value={t.id}>
//             {t.first_name} {t.last_name} ({t.email})
//           </option>
//         ))}
//       </Select>

//       <SubmitBtn type="submit" disabled={busy}>
//         {busy ? "Assigning..." : "Assign Teacher"}
//       </SubmitBtn>
//     </AssignForm>
//   )}
// </Section>


//       <TabContainer>
//         <Tab active={tab === 'students'} onClick={() => setTab('students')}>Students</Tab>
//         <Tab active={tab === 'subjects'} onClick={() => setTab('subjects')}>Subjects</Tab>
//         {/* Add more tabs for other functionalities like assignments, grades, etc. */}
//       </TabContainer>

//       {tab === 'students' && (
//         <>
//           <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Enrolled Students</h3>
//           <List>
//             {classStudents.map(student => (
//               <ListItem key={student.id}>
//                 <ItemName><FaUserGraduate /> {student.first_name} {student.last_name} ({student.admission_no})</ItemName>
//                 {["admin", "teacher"].includes(user.role) && (
//                   <RemoveBtn onClick={() => handleRemoveStudent(student.id)}>
//                     <FaTrash /> Remove
//                   </RemoveBtn>
//                 )}
//               </ListItem>
//             ))}
//             {classStudents.length === 0 && <Info>No students enrolled yet.</Info>}
//           </List>

//           {["admin", "teacher"].includes(user.role) && (
//             <AssignForm onSubmit={handleAddStudent}>
//               <h4 style={{ fontSize: "1.2rem", marginTop: "1.5rem", marginBottom: "0.5rem" }}>Add Student</h4>
//               {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//               <Select
//                 value={assignStudentData.student_id}
//                 onChange={(e) => setAssignStudentData({ student_id: e.target.value })}
//                 required
//               >
//                 <option value="">Select a Student</option>
//                 {allStudents.filter(s => !classStudents.some(cs => cs.id === s.id)).map(s => (
//                   <option key={s.id} value={s.id}>
//                     {s.first_name} {s.last_name} ({s.admission_no})
//                   </option>
//                 ))}
//               </Select>
//               <SubmitBtn type="submit" disabled={busy}>
//                 {busy ? "Adding..." : "Add Student"}
//               </SubmitBtn>
//             </AssignForm>
//           )}
//         </>
//       )}

//       {tab === 'subjects' && (
//         <>
//           <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Assigned Subjects</h3>
//           <List>
//             {classSubjects.map(subject => (
//               <ListItem key={subject.id}>
//                 <ItemName><FaBook /> {subject.name} ({subject.code})</ItemName>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => handleUnassignSubject(subject.id)}>
//                     <FaTrash /> Unassign
//                   </RemoveBtn>
//                 )}
//               </ListItem>
//             ))}
//             {classSubjects.length === 0 && <Info>No subjects assigned yet.</Info>}
//           </List>

//           {user.role === "admin" && (
//             <AssignForm onSubmit={handleAssignSubject}>
//               <h4 style={{ fontSize: "1.2rem", marginTop: "1.5rem", marginBottom: "0.5rem" }}>Assign Subject</h4>
//               {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//               <Select
//                 value={assignSubjectData.subject_id}
//                 onChange={(e) => setAssignSubjectData({ subject_id: e.target.value })}
//                 required
//               >
//                 <option value="">Select a Subject</option>
//                 {allSubjects.filter(sub => !classSubjects.some(cs => cs.id === sub.id)).map(sub => (
//                   <option key={sub.id} value={sub.id}>
//                     {sub.name} ({sub.code})
//                   </option>
//                 ))}
//               </Select>
//               <SubmitBtn type="submit" disabled={busy}>
//                 {busy ? "Assigning..." : "Assign Subject"}
//               </SubmitBtn>
//             </AssignForm>
//           )}
//         </>
//       )}

//       {/* Add more sections for other functionalities like assignments, announcements, grades, etc. */}
//     </Page>
//   );
// }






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

// // Subject Teachers Tab Styles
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

// // Students & Subjects Tabs Styles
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
//   const { user, loading } = useContext(AuthContext);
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
//     } catch (err) { console.error(err); }
//   };

//   const fetchTeachers = async () => {
//     try {
//       const res = await api.get("/api/classes/teachers");
//       setTeachers(Array.isArray(res.data) ? res.data : res.data.teachers || []);
//     } catch (error) {
//       console.error(error);
//       setTeachers([]);
//     }
//   };

//   // const fetchStudents = async () => {
//   //   try {
//   //     const res = await api.get("/api/students");
//   //     setAllStudents(Array.isArray(res.data) ? res.data : []);
//   //   } catch (err) { setAllStudents([]); }
//   // };

//   const fetchStudents = async () => {
//   try {
//     const res = await api.get("/api/students");
//     setAllStudents(res.data.students || []);
//   } catch (err) {
//     console.error(err);
//     setAllStudents([]);
//   }
// };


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
//     } catch (err) {
//       console.error("Failed to load subject teachers", err);
//       setSubjectTeachers([]);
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
//       setMsg({ text: teacherId ? "Teacher assigned!" : "Teacher removed!", success: true });
//       fetchSubjectTeachers();
//       setTimeout(() => setMsg({ text: "", success: false }), 2000);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//     const handleAssignTeacher = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/classes/assign-teacher", { class_id: id, teacher_id: assignData.teacher_id });
//       setMsg({ text: "Teacher assigned successfully!", success: true });
//       setTimeout(() => {
//         fetchClass();
//         setMsg({ text: "", success: false });
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Assignment failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };


//   const handleAddStudent = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/class-roster/add", { class_id: id, student_id: assignStudentData.student_id });
//       setMsg({ text: "Student added!", success: true });
//       fetchClassStudents();
//       setAssignStudentData({ student_id: "" });
//       setTimeout(() => setMsg({ text: "", success: false }), 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleRemoveStudent = async (studentId) => {
//     if (!window.confirm("Remove student from class?")) return;
//     try {
//       await api.delete(`/api/class-roster/${id}/${studentId}`);
//       fetchClassStudents();
//     } catch (err) {
//       alert("Failed to remove student");
//     }
//   };

//   const handleAssignSubject = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/subjects/assign", { class_id: id, subject_id: assignSubjectData.subject_id });
//       setMsg({ text: "Subject assigned!", success: true });
//       fetchClassSubjects();
//       setAssignSubjectData({ subject_id: "" });
//       setTimeout(() => setMsg({ text: "", success: false }), 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleUnassignSubject = async (subjectId) => {
//     if (!window.confirm("Unassign subject from class?")) return;
//     try {
//       await api.post("/api/subjects/unassign", { class_id: id, subject_id: subjectId });
//       fetchClassSubjects();
//     } catch (err) {
//       alert("Failed to unassign subject");
//     }
//   };

//   if (loading || !selectedClass) return <Page><Alert>Loading...</Alert></Page>;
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
//           <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Enrolled Students</h3>
//           <List>
//             {classStudents.map(s => (
//               <ListItem key={s.id}>
//                 <ItemName><FaUserGraduate /> {s.first_name} {s.last_name} ({s.admission_no})</ItemName>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => handleRemoveStudent(s.id)}>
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
//               {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//               <Select value={assignStudentData.student_id} onChange={e => setAssignStudentData({ student_id: e.target.value })} required>
//                 <option value="">Select Student</option>
//                 {allStudents
//                   .filter(s => !classStudents.some(cs => cs.id === s.id))
//                   .map(s => (
//                     <option key={s.id} value={s.id}>
//                       {s.first_name} {s.last_name} ({s.admission_no})
//                     </option>
//                   ))}
//               </Select>
// {/* 
//               <Select
//   value={assignStudentData.student_id}
//   onChange={e => setAssignStudentData({ student_id: e.target.value })}
//   required
// >
//   <option value="">Select Student</option>

//   {Array.isArray(allStudents) &&
//     Array.isArray(classStudents) &&
//     allStudents
//       .filter(s => !classStudents.some(cs => cs.student_id === s.id))
//       .map(s => (
//         <option key={s.id} value={s.id}>
//           {s.first_name} {s.last_name} ({s.admission_no})
//         </option>
//       ))
//   }
// </Select> */}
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
//           <List>
//             {classSubjects.map(s => (
//               <ListItem key={s.id}>
//                 <ItemName><FaBook /> {s.name} ({s.code})</ItemName>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => handleUnassignSubject(s.id)}>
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
//               {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
//               <Select value={assignSubjectData.subject_id} onChange={e => setAssignSubjectData({ subject_id: e.target.value })} required>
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
//                           <RemoveBtn onClick={() => handleAssignSubjectTeacher(subject.id, null)}>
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
//                         onChange={e => handleAssignSubjectTeacher(subject.id, e.target.value)}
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

// // Subject Teachers Tab Styles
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

// // Students & Subjects Tabs Styles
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
//   const { user, loading } = useContext(AuthContext);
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

//   const handleAssignSubjectTeacher = async (subjectId, teacherId) => {
//     setBusy(true);
//     try {
//       await api.post("/api/subjects/assign-teacher-subject", {
//         class_id: id,
//         subject_id: subjectId,
//         teacher_id: teacherId || null,
//       });
//       setMsg({ text: teacherId ? "Teacher assigned!" : "Teacher removed!", success: true });
//       fetchSubjectTeachers();
//       fetchClassSubjects();
//       setTimeout(() => setMsg({ text: "", success: false }), 2000);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleAssignTeacher = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/classes/assign-teacher", { class_id: id, teacher_id: assignData.teacher_id });
//       setMsg({ text: "Teacher assigned successfully!", success: true });
//       setTimeout(() => {
//         fetchClass();
//         setMsg({ text: "", success: false });
//       }, 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Assignment failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleAddStudent = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/class-roster/add", { class_id: id, student_id: assignStudentData.student_id });
//       setMsg({ text: "Student added!", success: true });
//       fetchClassStudents();
//       setAssignStudentData({ student_id: "" });
//       setTimeout(() => setMsg({ text: "", success: false }), 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleRemoveStudent = async (studentId) => {
//     if (!window.confirm("Remove student from class?")) return;
//     try {
//       await api.delete(`/api/class-roster/${id}/${studentId}`);
//       fetchClassStudents();
//     } catch (err) {
//       alert("Failed to remove student");
//     }
//   };

//   const handleAssignSubject = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     try {
//       await api.post("/api/subjects/assign", { class_id: id, subject_id: assignSubjectData.subject_id });
//       setMsg({ text: "Subject assigned!", success: true });
//       fetchClassSubjects();
//       setAssignSubjectData({ subject_id: "" });
//       setTimeout(() => setMsg({ text: "", success: false }), 1500);
//     } catch (err) {
//       setMsg({ text: err.response?.data?.message || "Failed", success: false });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleUnassignSubject = async (subjectId) => {
//     if (!window.confirm("Unassign subject from class?")) return;
//     try {
//       await api.post("/api/subjects/unassign", { class_id: id, subject_id: subjectId });
//       fetchClassSubjects();
//       fetchSubjectTeachers();
//     } catch (err) {
//       alert("Failed to unassign subject");
//     }
//   };

//   if (loading || !selectedClass) return <Page><Alert>Loading...</Alert></Page>;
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
//           <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Enrolled Students</h3>
//           <List>
//             {classStudents.map(s => (
//               <ListItem key={s.id}>
//                 <ItemName><FaUserGraduate /> {s.first_name} {s.last_name} ({s.admission_no})</ItemName>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => handleRemoveStudent(s.id)}>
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
//               {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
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
//           <List>
//             {classSubjects.map(s => (
//               <ListItem key={s.id}>
//                 <ItemName><FaBook /> {s.name} ({s.code})</ItemName>
//                 {user.role === "admin" && (
//                   <RemoveBtn onClick={() => handleUnassignSubject(s.id)}>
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
//               {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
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
//                           <RemoveBtn onClick={() => handleAssignSubjectTeacher(subject.id, null)}>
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





// src/pages/classes/ClassDetailPage.jsx
import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { AuthContext } from "./Auth/AuthContext";
import api from "../api/api";
import {
  FaArrowLeft,
  FaUsers,
  FaBook,
  FaUserTie,
  FaTrash,
  FaUserGraduate,
  FaChalkboardTeacher,
} from "react-icons/fa";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Page = styled.div`
  min-height: 100vh;
  padding: 2rem;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  animation: ${fadeIn} 0.5s ease-out;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  font-size: 2.4rem;
  font-weight: 800;
  background: linear-gradient(90deg, ${({ theme }) => theme.accent}, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const BackBtn = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.accent};
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 600;
`;

const TabContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin: 2rem 0 1.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  flex-wrap: wrap;
`;

const Tab = styled.button`
  padding: 0.9rem 1.8rem;
  border: none;
  border-radius: 12px 12px 0 0;
  background: ${({ active, theme }) => (active ? theme.accent : "transparent")};
  color: ${({ active, theme }) => (active ? "white" : theme.text)};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  &:hover {
    background: ${({ theme }) => theme.accent}cc;
    color: white;
  }
`;

const Section = styled.div`
  margin-bottom: 3rem;
`;

const Info = styled.p`
  margin: 0.7rem 0;
  font-size: 1rem;
  color: ${({ theme }) => theme.muted};
`;

const Alert = styled.div`
  padding: 1rem;
  border-radius: 12px;
  margin: 1rem 0;
  text-align: center;
  background: ${({ success }) => (success ? "#dcfce7" : "#fee2e2")};
  color: ${({ success }) => (success ? "#166534" : "#b91c1c")};
  border: 1px solid ${({ success }) => (success ? "#86efac" : "#fca5a5")};
  font-weight: 500;
`;

const SubjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 1.6rem;
  margin-top: 1.5rem;
`;

const SubjectCard = styled.div`
  background: ${({ theme }) => theme.card || "#ffffff"};
  border-radius: 18px;
  padding: 1.8rem;
  box-shadow: ${({ theme }) => theme.shadow || "0 4px 15px rgba(0,0,0,0.1)"};
  border: 1px solid ${({ theme }) => theme.border};
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.12);
  }
`;

const SubjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.2rem;
`;

const SubjectName = styled.h4`
  font-size: 1.4rem;
  font-weight: 700;
  margin: 0;
`;

const SubjectCode = styled.span`
  background: ${({ theme }) => theme.accent}22;
  color: ${({ theme }) => theme.accent};
  padding: 0.4rem 1rem;
  border-radius: 30px;
  font-size: 0.9rem;
  font-weight: 600;
`;

const CurrentTeacher = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#f8fafc"};
  border-radius: 14px;
  margin: 1rem 0;
  font-weight: 500;
`;

const NoTeacher = styled.div`
  color: ${({ theme }) => theme.muted};
  font-style: italic;
  padding: 1.2rem;
  text-align: center;
  background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#f1f5f9"};
  border-radius: 14px;
  margin: 1rem 0;
  border: 2px dashed ${({ theme }) => theme.border};
`;

const TeacherSelect = styled.select`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  font-size: 1rem;
  margin: 1rem 0;
  cursor: pointer;
`;

const RemoveBtn = styled.button`
  padding: 0.9rem 1.2rem;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s;
  &:hover { background: #dc2626; }
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#f1f5f9"};
  padding: 1rem;
  border-radius: 12px;
  box-shadow: ${({ theme }) => theme.shadow};
`;

const ItemName = styled.span`
  font-weight: 600;
  font-size: 1rem;
`;

const AssignForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const Select = styled.select`
  width: 100%;
  padding: 0.9rem 1rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  margin-bottom: 1rem;
  font-size: 1rem;
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 1rem;
  background: ${({ theme }) => theme.accent};
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s;
  &:hover {
    background: ${({ theme }) => theme.accent}dd;
    transform: translateY(-2px);
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export default function ClassDetailPage() {
  const { user, loading: authLoading } = useContext(AuthContext);
  const navigate = useNavigate();
  const { id } = useParams();

  const [selectedClass, setSelectedClass] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [allSubjects, setAllSubjects] = useState([]);
  const [classStudents, setClassStudents] = useState([]);
  const [classSubjects, setClassSubjects] = useState([]);
  const [subjectTeachers, setSubjectTeachers] = useState([]);
  const [tab, setTab] = useState("students");

  const [assignStudentData, setAssignStudentData] = useState({ student_id: "" });
  const [assignSubjectData, setAssignSubjectData] = useState({ subject_id: "" });
  const [assignData, setAssignData] = useState({ teacher_id: "" });
  const [msg, setMsg] = useState({ text: "", success: false });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user && id) {
      fetchClass();
      fetchStudents();
      fetchSubjects();
      if (user.role === "admin") fetchTeachers();
      fetchClassStudents();
      fetchClassSubjects();
      fetchSubjectTeachers();
    }
  }, [user, id]);

  const fetchClass = async () => {
    try {
      const res = await api.get(`/api/classes/${id}`);
      setSelectedClass(res.data);
      setAssignData({ teacher_id: res.data.teacher_id || "" });
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await api.get("/api/classes/teachers");
      const data = Array.isArray(res.data) ? res.data : res.data.teachers || [];
      const unique = Array.from(new Map(data.map(t => [t.id, t])).values());
      setTeachers(unique);
    } catch (error) {
      console.error(error);
      setTeachers([]);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await api.get("/api/students");
      const students = res.data.students || res.data || [];
      const unique = Array.from(new Map(students.map(s => [s.id, s])).values());
      setAllStudents(unique);
    } catch (err) {
      console.error(err);
      setAllStudents([]);
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await api.get("/api/subjects");
      const subjects = res.data || [];
      const unique = Array.from(new Map(subjects.map(s => [s.id, s])).values());
      setAllSubjects(unique);
    } catch (err) {
      console.error(err);
      setAllSubjects([]);
    }
  };

  const fetchClassStudents = async () => {
    try {
      const res = await api.get(`/api/class-roster/${id}`);
      const roster = res.data || [];
      const unique = Array.from(new Map(roster.map(s => [s.id, s])).values());
      setClassStudents(unique);
    } catch (err) {
      console.error(err);
      setClassStudents([]);
    }
  };

  const fetchClassSubjects = async () => {
    try {
      const res = await api.get(`/api/subjects/class/${id}`);
      const subjects = res.data || [];
      const unique = Array.from(new Map(subjects.map(s => [s.id, s])).values());
      setClassSubjects(unique);
    } catch (err) {
      console.error(err);
      setClassSubjects([]);
    }
  };

  const fetchSubjectTeachers = async () => {
    try {
      const res = await api.get(`/api/subjects/class-teachers/${id}`);
      const assignments = res.data || [];
      const unique = Array.from(new Map(assignments.map(a => [a.subject_id, a])).values());
      setSubjectTeachers(unique);
    } catch (err) {
      console.error("Failed to load subject teachers", err);
      setSubjectTeachers([]);
    }
  };

  const handleAssignSubjectTeacher = async (subjectId, teacherId) => {
    setBusy(true);
    try {
      await api.post("/api/subjects/assign-teacher-subject", {
        class_id: id,
        subject_id: subjectId,
        teacher_id: teacherId || null,
      });
      setMsg({ text: teacherId ? "Teacher assigned!" : "Teacher removed!", success: true });
      fetchSubjectTeachers();
      fetchClassSubjects();
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Operation failed", success: false });
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } finally {
      setBusy(false);
    }
  };

  const handleAssignTeacher = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/api/classes/assign-teacher", { class_id: id, teacher_id: assignData.teacher_id });
      setMsg({ text: "Teacher assigned successfully!", success: true });
      fetchClass();
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Assignment failed", success: false });
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } finally {
      setBusy(false);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/api/class-roster/add", { class_id: id, student_id: assignStudentData.student_id });
      setMsg({ text: "Student added successfully!", success: true });
      fetchClassStudents();
      setAssignStudentData({ student_id: "" });
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Failed to add student", success: false });
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } finally {
      setBusy(false);
    }
  };

  // FIXED: Better error handling + consistent feedback
  const handleRemoveStudent = async (studentId) => {
    if (!window.confirm("Are you sure you want to remove this student from the class?")) return;

    setBusy(true);
    try {
      await api.delete(`/api/class-roster/${id}/${studentId}`);
      setMsg({ text: "Student removed successfully!", success: true });
      fetchClassStudents(); // Refresh list
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to remove student";
      setMsg({ text: errorMsg, success: false });
      setTimeout(() => setMsg({ text: "", success: false }), 4000);
      // Optional: refresh anyway if 404 (already removed)
      if (err.response?.status === 404) {
        fetchClassStudents();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleAssignSubject = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/api/subjects/assign", { class_id: id, subject_id: assignSubjectData.subject_id });
      setMsg({ text: "Subject assigned successfully!", success: true });
      fetchClassSubjects();
      setAssignSubjectData({ subject_id: "" });
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Failed to assign subject", success: false });
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } finally {
      setBusy(false);
    }
  };

  const handleUnassignSubject = async (subjectId) => {
    if (!window.confirm("Unassign this subject from the class?")) return;

    setBusy(true);
    try {
      await api.post("/api/subjects/unassign", { class_id: id, subject_id: subjectId });
      setMsg({ text: "Subject unassigned successfully!", success: true });
      fetchClassSubjects();
      fetchSubjectTeachers();
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Failed to unassign subject", success: false });
      setTimeout(() => setMsg({ text: "", success: false }), 3000);
    } finally {
      setBusy(false);
    }
  };

  if (authLoading || !selectedClass) return <Page><Alert>Loading...</Alert></Page>;
  if (!user || !["admin", "teacher"].includes(user.role)) return <Page><Alert>Unauthorized</Alert></Page>;

  const classTeacher = teachers.find(t => t.id === selectedClass.teacher_id);

  return (
    <Page>
      <Header>
        <BackBtn onClick={() => navigate("/admin/classes")}>
          <FaArrowLeft /> Back to Classes
        </BackBtn>
        <Title>{selectedClass.name} Details</Title>
      </Header>

      <Section>
        <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Class Information</h3>
        <Info><strong>Code:</strong> {selectedClass.class_code}</Info>
        <Info><strong>Grade:</strong> {selectedClass.grade_level}</Info>
        <Info><strong>Description:</strong> {selectedClass.description || "—"}</Info>
      </Section>

      <Section>
        <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Class Teacher (Homeroom)</h3>
        {classTeacher ? (
          <CurrentTeacher>
            <FaUserTie />
            <div>
              <strong>{classTeacher.first_name} {classTeacher.last_name}</strong><br />
              <small>{classTeacher.email}</small>
            </div>
          </CurrentTeacher>
        ) : (
          <NoTeacher>No class teacher assigned</NoTeacher>
        )}

        {user.role === "admin" && (
          <AssignForm onSubmit={handleAssignTeacher}>
            {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
            <Select value={assignData.teacher_id} onChange={e => setAssignData({ teacher_id: e.target.value })}>
              <option value="">Select Teacher</option>
              {teachers.map(t => (
                <option key={t.id} value={t.id}>
                  {t.first_name} {t.last_name} ({t.email})
                </option>
              ))}
            </Select>
            <SubmitBtn type="submit" disabled={busy}>
              {busy ? "Assigning..." : "Assign Class Teacher"}
            </SubmitBtn>
          </AssignForm>
        )}
      </Section>

      <TabContainer>
        <Tab active={tab === "students"} onClick={() => setTab("students")}>
          <FaUsers /> Students
        </Tab>
        <Tab active={tab === "subjects"} onClick={() => setTab("subjects")}>
          <FaBook /> Subjects
        </Tab>
        <Tab active={tab === "subject-teachers"} onClick={() => setTab("subject-teachers")}>
          <FaChalkboardTeacher /> Subject Teachers
        </Tab>
      </TabContainer>

      {/* Students Tab */}
      {tab === "students" && (
        <>
          <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Enrolled Students ({classStudents.length})</h3>
          {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
          <List>
            {classStudents.map(s => (
              <ListItem key={s.id}>
                <ItemName><FaUserGraduate /> {s.first_name} {s.last_name} ({s.admission_no})</ItemName>
                {user.role === "admin" && (
                  <RemoveBtn onClick={() => handleRemoveStudent(s.id)} disabled={busy}>
                    <FaTrash /> Remove
                  </RemoveBtn>
                )}
              </ListItem>
            ))}
            {classStudents.length === 0 && <Info>No students enrolled yet.</Info>}
          </List>

          {user.role === "admin" && (
            <AssignForm onSubmit={handleAddStudent}>
              <h4 style={{ margin: "1.5rem 0 0.5rem" }}>Add Student</h4>
              <Select
                value={assignStudentData.student_id}
                onChange={e => setAssignStudentData({ student_id: e.target.value })}
                required
              >
                <option value="">Select Student</option>
                {allStudents
                  .filter(s => !classStudents.some(cs => cs.id === s.id))
                  .map(s => (
                    <option key={s.id} value={s.id}>
                      {s.first_name} {s.last_name} ({s.admission_no})
                    </option>
                  ))}
              </Select>
              <SubmitBtn type="submit" disabled={busy}>
                {busy ? "Adding..." : "Add Student"}
              </SubmitBtn>
            </AssignForm>
          )}
        </>
      )}

      {/* Subjects Tab */}
      {tab === "subjects" && (
        <>
          <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Assigned Subjects</h3>
          {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
          <List>
            {classSubjects.map(s => (
              <ListItem key={s.id}>
                <ItemName><FaBook /> {s.name} ({s.code})</ItemName>
                {user.role === "admin" && (
                  <RemoveBtn onClick={() => handleUnassignSubject(s.id)} disabled={busy}>
                    <FaTrash /> Unassign
                  </RemoveBtn>
                )}
              </ListItem>
            ))}
            {classSubjects.length === 0 && <Info>No subjects assigned yet.</Info>}
          </List>

          {user.role === "admin" && (
            <AssignForm onSubmit={handleAssignSubject}>
              <h4 style={{ margin: "1.5rem 0 0.5rem" }}>Assign Subject</h4>
              <Select
                value={assignSubjectData.subject_id}
                onChange={e => setAssignSubjectData({ subject_id: e.target.value })}
                required
              >
                <option value="">Select Subject</option>
                {allSubjects
                  .filter(s => !classSubjects.some(cs => cs.id === s.id))
                  .map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.code})
                    </option>
                  ))}
              </Select>
              <SubmitBtn type="submit" disabled={busy}>
                {busy ? "Assigning..." : "Assign Subject"}
              </SubmitBtn>
            </AssignForm>
          )}
        </>
      )}

      {/* Subject Teachers Tab */}
      {tab === "subject-teachers" && (
        <Section>
          <h3 style={{ fontSize: "1.6rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <FaChalkboardTeacher /> Subject Teachers
          </h3>

          {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}

          {classSubjects.length === 0 ? (
            <NoTeacher>No subjects assigned to this class yet.</NoTeacher>
          ) : (
            <SubjectGrid>
              {classSubjects.map(subject => {
                const assignment = subjectTeachers.find(st => st.subject_id === subject.id);
                const teacher = assignment ? teachers.find(t => t.id === assignment.teacher_id) : null;

                return (
                  <SubjectCard key={subject.id}>
                    <SubjectHeader>
                      <SubjectName>{subject.name}</SubjectName>
                      <SubjectCode>{subject.code}</SubjectCode>
                    </SubjectHeader>

                    {teacher ? (
                      <CurrentTeacher>
                        <FaUserTie />
                        <div>
                          <strong>{teacher.first_name} {teacher.last_name}</strong><br />
                          <small>{teacher.email}</small>
                        </div>
                        {user.role === "admin" && (
                          <RemoveBtn onClick={() => handleAssignSubjectTeacher(subject.id, null)} disabled={busy}>
                            <FaTrash />
                          </RemoveBtn>
                        )}
                      </CurrentTeacher>
                    ) : (
                      <NoTeacher>No teacher assigned</NoTeacher>
                    )}

                    {user.role === "admin" && (
                      <TeacherSelect
                        value={teacher?.id || ""}
                        onChange={e => handleAssignSubjectTeacher(subject.id, e.target.value || null)}
                        disabled={busy}
                      >
                        <option value="">Choose Teacher</option>
                        {teachers.map(t => (
                          <option key={t.id} value={t.id}>
                            {t.first_name} {t.last_name}
                          </option>
                        ))}
                      </TeacherSelect>
                    )}
                  </SubjectCard>
                );
              })}
            </SubjectGrid>
          )}
        </Section>
      )}
    </Page>
  );
}