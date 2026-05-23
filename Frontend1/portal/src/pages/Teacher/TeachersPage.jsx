

// // src/pages/teachers/TeachersPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import styled, { keyframes } from "styled-components";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import { FaUserTie, FaChalkboardTeacher, FaBook, FaSearch, FaPhone, FaEnvelope } from "react-icons/fa";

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
//   margin-bottom: 2.5rem;
//   flex-wrap: wrap;
//   gap: 1rem;
// `;

// const Title = styled.h1`
//   font-size: 2.4rem;
//   font-weight: 800;
//   background: linear-gradient(90deg, #6366f1, #8b5cf6);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
// `;

// const SearchInput = styled.input`
//   padding: 0.9rem 1.2rem;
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

// const Grid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
//   gap: 2rem;
// `;

// const TeacherCard = styled.div`
//   background: ${({ theme }) => theme.card || "#ffffff"};
//   border-radius: 20px;
//   padding: 2rem;
//   box-shadow: ${({ theme }) => theme.shadow || "0 6px 20px rgba(0,0,0,0.1)"};
//   border: 1px solid ${({ theme }) => theme.border};
//   transition: all 0.3s ease;
//   &:hover {
//     transform: translateY(-10px);
//     box-shadow: 0 20px 40px rgba(0,0,0,0.15);
//   }
// `;

// const ProfileHeader = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 1.5rem;
//   margin-bottom: 1.5rem;
// `;

// const Avatar = styled.div`
//   width: 80px;
//   height: 80px;
//   background: linear-gradient(135deg, #6366f1, #8b5cf6);
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: white;
//   font-size: 2rem;
//   font-weight: bold;
// `;

// const TeacherInfo = styled.div`
//   flex: 1;
// `;

// const TeacherName = styled.h3`
//   font-size: 1.5rem;
//   font-weight: 700;
//   margin: 0 0 0.5rem;
// `;

// const ContactItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 0.6rem;
//   font-size: 0.95rem;
//   color: ${({ theme }) => theme.muted};
//   margin: 0.4rem 0;
// `;

// const SectionTitle = styled.h4`
//   font-size: 1.1rem;
//   font-weight: 600;
//   margin: 1.5rem 0 0.8rem;
//   color: ${({ theme }) => theme.accent};
//   display: flex;
//   align-items: center;
//   gap: 0.5rem;
// `;

// const List = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin: 0;
// `;

// const ListItem = styled.li`
//   padding: 0.6rem 0;
//   font-size: 0.95rem;
//   border-bottom: 1px solid ${({ theme }) => theme.border}33;
//   &:last-child { border-bottom: none; }
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 4rem 2rem;
//   color: ${({ theme }) => theme.muted};
//   grid-column: 1 / -1;
// `;

// export default function TeachersPage() {
//   const { user, loading } = useContext(AuthContext);
//   const [teachers, setTeachers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [busy, setBusy] = useState(true);

//   useEffect(() => {
//     if (user?.role === "admin") {
//       fetchTeachers();
//     }
//   }, [user]);

//   const fetchTeachers = async () => {
//     setBusy(true);
//     try {
//       const res = await api.get("/api/teachers");
//       setTeachers(res.data || []);
//     } catch (err) {
//       console.error("Failed to load teachers", err);
//     } finally {
//       setBusy(false);
//     }
//   };

//   const filteredTeachers = teachers.filter(t =>
//     `${t.first_name || ""} ${t.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
//     (t.email || "").toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading || busy) return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Loading teachers...</div></Page>;
//   if (user?.role !== "admin") return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Access Denied</div></Page>;

//   return (
//     <Page>
//       <Header>
//         <div>
//           <Title>Teachers Management</Title>
//           <p style={{ color: "var(--muted)", margin: "0.5rem 0 0" }}>
//             View all teachers and their assignments
//           </p>
//         </div>
//         <SearchInput
//           type="text"
//           placeholder="Search teachers..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </Header>

//       {filteredTeachers.length === 0 ? (
//         <EmptyState>
//           <FaUserTie style={{ fontSize: "4rem", opacity: 0.3, marginBottom: "1rem" }} />
//           <h3>No teachers found</h3>
//           <p>Try adjusting your search</p>
//         </EmptyState>
//       ) : (
//         <Grid>
//           {filteredTeachers.map(teacher => (
//             <TeacherCard key={teacher.id}>
//               <ProfileHeader>
//                 <Avatar>
//                   {(teacher.first_name?.[0] || "T")}{(teacher.last_name?.[0] || "")}
//                 </Avatar>
//                 <TeacherInfo>
//                   <TeacherName>{teacher.first_name} {teacher.last_name}</TeacherName>
//                   <ContactItem><FaEnvelope /> {teacher.email || "—"}</ContactItem>
//                   {teacher.phone && <ContactItem><FaPhone /> {teacher.phone}</ContactItem>}
//                 </TeacherInfo>
//               </ProfileHeader>

//               <div>
//                 <SectionTitle><FaChalkboardTeacher /> Homeroom Classes</SectionTitle>
//                 {teacher.homeroom_classes && teacher.homeroom_classes.length > 0 ? (
//                   <List>
//                     {teacher.homeroom_classes.map(cls => (
//                       <ListItem key={cls.id}>
//                         <strong>{cls.name}</strong> ({cls.class_code}) - {cls.grade_level}
//                       </ListItem>
//                     ))}
//                   </List>
//                 ) : (
//                   <p style={{ color: "var(--muted)", fontStyle: "italic" }}>No homeroom classes assigned</p>
//                 )}
//               </div>

//               <div>
//                 <SectionTitle><FaBook /> Subjects Teaching</SectionTitle>
//                 {teacher.subjects_taught && teacher.subjects_taught.length > 0 ? (
//                   <List>
//                     {teacher.subjects_taught.map(sub => (
//                       <ListItem key={`${sub.subject_id}-${sub.class_id}`}>
//                         <strong>{sub.subject_name}</strong> ({sub.subject_code})
//                         <span style={{ color: "var(--muted)", marginLeft: "0.5rem" }}>
//                           — {sub.class_name} ({sub.class_code})
//                         </span>
//                       </ListItem>
//                     ))}
//                   </List>
//                 ) : (
//                   <p style={{ color: "var(--muted)", fontStyle: "italic" }}>No subjects assigned</p>
//                 )}
//               </div>
//             </TeacherCard>
//           ))}
//         </Grid>
//       )}
//     </Page>
//   );
// }



// // src/pages/teachers/TeachersPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import styled, { keyframes } from "styled-components";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import { FaUserTie, FaChalkboardTeacher, FaBook, FaSearch, FaPhone, FaEnvelope, FaEdit, FaTrash } from "react-icons/fa";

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
//   margin-bottom: 2.5rem;
//   flex-wrap: wrap;
//   gap: 1rem;
// `;

// const Title = styled.h1`
//   font-size: 2.4rem;
//   font-weight: 800;
//   background: linear-gradient(90deg, #6366f1, #8b5cf6);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
// `;

// const SearchInput = styled.input`
//   padding: 0.9rem 1.2rem;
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

// const Grid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
//   gap: 2rem;
// `;

// const TeacherCard = styled.div`
//   background: ${({ theme }) => theme.card || "#ffffff"};
//   border-radius: 20px;
//   padding: 2rem;
//   box-shadow: ${({ theme }) => theme.shadow || "0 6px 20px rgba(0,0,0,0.1)"};
//   border: 1px solid ${({ theme }) => theme.border};
//   transition: all 0.3s ease;
//   &:hover {
//     transform: translateY(-10px);
//     box-shadow: 0 20px 40px rgba(0,0,0,0.15);
//   }
// `;

// const ProfileHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 1.5rem;
// `;

// const LeftInfo = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 1.5rem;
// `;

// const Avatar = styled.div`
//   width: 80px;
//   height: 80px;
//   background: linear-gradient(135deg, #6366f1, #8b5cf6);
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: white;
//   font-size: 2rem;
//   font-weight: bold;
// `;

// const TeacherInfo = styled.div``;

// const TeacherName = styled.h3`
//   font-size: 1.5rem;
//   font-weight: 700;
//   margin: 0 0 0.5rem;
// `;

// const ContactItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 0.6rem;
//   font-size: 0.95rem;
//   color: ${({ theme }) => theme.muted};
//   margin: 0.4rem 0;
// `;

// const Actions = styled.div`
//   display: flex;
//   gap: 0.8rem;
// `;

// const ActionBtn = styled.button`
//   padding: 0.7rem;
//   border-radius: 10px;
//   border: none;
//   cursor: pointer;
//   background: ${({ danger }) => (danger ? "#ef4444" : "#f59e0b")};
//   color: white;
//   transition: all 0.2s;
//   &:hover {
//     transform: scale(1.1);
//   }
// `;

// const SectionTitle = styled.h4`
//   font-size: 1.1rem;
//   font-weight: 600;
//   margin: 1.5rem 0 0.8rem;
//   color: ${({ theme }) => theme.accent};
//   display: flex;
//   align-items: center;
//   gap: 0.5rem;
// `;

// const List = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin: 0;
// `;

// const ListItem = styled.li`
//   padding: 0.6rem 0;
//   font-size: 0.95rem;
//   border-bottom: 1px solid ${({ theme }) => theme.border}33;
//   &:last-child { border-bottom: none; }
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 4rem 2rem;
//   color: ${({ theme }) => theme.muted};
//   grid-column: 1 / -1;
// `;

// export default function TeachersPage() {
//   const { user, loading } = useContext(AuthContext);
//   const [teachers, setTeachers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [busy, setBusy] = useState(true);

//   useEffect(() => {
//     if (user?.role === "admin") {
//       fetchTeachers();
//     }
//   }, [user]);

//   const fetchTeachers = async () => {
//     setBusy(true);
//     try {
//       const res = await api.get("/api/teachers");
//       setTeachers(res.data || []);
//     } catch (err) {
//       console.error("Failed to load teachers", err);
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleDeleteTeacher = async (teacherId) => {
//     if (!window.confirm("Are you sure you want to delete this teacher? This action cannot be undone.")) {
//       return;
//     }

//     try {
//       await api.delete(`/api/teachers/${teacherId}`);
//       setTeachers(prev => prev.filter(t => t.id !== teacherId));
//       alert("Teacher deleted successfully");
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to delete teacher");
//     }
//   };

//   const filteredTeachers = teachers.filter(t =>
//     `${t.first_name || ""} ${t.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
//     (t.email || "").toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading || busy) return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Loading teachers...</div></Page>;
//   if (user?.role !== "admin") return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Access Denied</div></Page>;

//   return (
//     <Page>
//       <Header>
//         <div>
//           <Title>Teachers Management</Title>
//           <p style={{ color: "var(--muted)", margin: "0.5rem 0 0" }}>
//             View all teachers and their assignments
//           </p>
//         </div>
//         <SearchInput
//           type="text"
//           placeholder="Search teachers..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </Header>

//       {filteredTeachers.length === 0 ? (
//         <EmptyState>
//           <FaUserTie style={{ fontSize: "4rem", opacity: 0.3, marginBottom: "1rem" }} />
//           <h3>No teachers found</h3>
//           <p>Try adjusting your search</p>
//         </EmptyState>
//       ) : (
//         <Grid>
//           {filteredTeachers.map(teacher => (
//             <TeacherCard key={teacher.id}>
//               <ProfileHeader>
//                 <LeftInfo>
//                   <Avatar>
//                     {(teacher.first_name?.[0] || "T")}{(teacher.last_name?.[0] || "")}
//                   </Avatar>
//                   <TeacherInfo>
//                     <TeacherName>{teacher.first_name} {teacher.last_name}</TeacherName>
//                     <ContactItem><FaEnvelope /> {teacher.email}</ContactItem>
//                     {teacher.phone && <ContactItem><FaPhone /> {teacher.phone}</ContactItem>}
//                   </TeacherInfo>
//                 </LeftInfo>
//                 <Actions>
//                   {/* You can add Edit button here later */}
//                   <ActionBtn danger onClick={() => handleDeleteTeacher(teacher.id)}>
//                     <FaTrash />
//                   </ActionBtn>
//                 </Actions>
//               </ProfileHeader>

//               <div>
//                 <SectionTitle><FaChalkboardTeacher /> Homeroom Classes</SectionTitle>
//                 {teacher.homeroom_classes?.length > 0 ? (
//                   <List>
//                     {teacher.homeroom_classes.map(cls => (
//                       <ListItem key={cls.id}>
//                         <strong>{cls.name}</strong> ({cls.class_code}) - {cls.grade_level}
//                       </ListItem>
//                     ))}
//                   </List>
//                 ) : (
//                   <p style={{ color: "var(--muted)", fontStyle: "italic" }}>No homeroom classes assigned</p>
//                 )}
//               </div>

//               <div>
//                 <SectionTitle><FaBook /> Subjects Teaching</SectionTitle>
//                 {teacher.subjects_taught?.length > 0 ? (
//                   <List>
//                     {teacher.subjects_taught.map(sub => (
//                       <ListItem key={`${sub.subject_id}-${sub.class_id}`}>
//                         <strong>{sub.subject_name}</strong> ({sub.subject_code})
//                         <span style={{ color: "var(--muted)", marginLeft: "0.5rem" }}>
//                           — {sub.class_name} ({sub.class_code})
//                         </span>
//                       </ListItem>
//                     ))}
//                   </List>
//                 ) : (
//                   <p style={{ color: "var(--muted)", fontStyle: "italic" }}>No subjects assigned</p>
//                 )}
//               </div>
//             </TeacherCard>
//           ))}
//         </Grid>
//       )}
//     </Page>
//   );
// }



// // src/pages/Admin/TeachersPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import styled, { keyframes } from "styled-components";
// import { useTheme } from "styled-components";
// import { useToast } from "../../components/Global/Toast";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import { FaUserTie, FaChalkboardTeacher, FaBook, FaSearch, FaPhone, FaEnvelope, FaTrash, FaSpinner } from "react-icons/fa";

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

// const Title = styled.h1`
//   font-size: clamp(1.8rem, 5vw, 2.6rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   margin: 0;
// `;

// const SearchInput = styled.input`
//   padding: 14px 18px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 15px;
//   width: 320px;
//   max-width: 100%;
//   font-family: 'Sora', sans-serif;

//   &:focus {
//     outline: none;
//     border-color: ${({ theme }) => theme.primary};
//     box-shadow: 0 0 0 3px ${({ theme }) => theme.primary}33;
//   }

//   &::placeholder {
//     color: ${({ theme }) => theme.muted};
//   }
// `;

// const Grid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
//   gap: 24px;
// `;

// const TeacherCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   padding: 28px;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: all 0.35s ease;
//   animation: ${fadeIn} 0.5s ease-out forwards;

//   &:hover {
//     transform: translateY(-8px);
//     box-shadow: ${({ theme }) => theme.shadow};
//   }
// `;

// const ProfileHeader = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 24px;
// `;

// const LeftInfo = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 16px;
// `;

// const Avatar = styled.div`
//   width: 78px;
//   height: 78px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2 || '#8b5cf6'});
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: white;
//   font-size: 1.8rem;
//   font-weight: bold;
//   flex-shrink: 0;
// `;

// const TeacherInfo = styled.div``;

// const TeacherName = styled.h3`
//   font-size: 1.45rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   margin: 0 0 8px 0;
//   color: ${({ theme }) => theme.text};
// `;

// const ContactItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   color: ${({ theme }) => theme.muted};
//   font-size: 0.95rem;
//   margin: 4px 0;
// `;

// const DeleteButton = styled.button`
//   padding: 10px;
//   border-radius: 10px;
//   border: none;
//   background: rgba(239, 68, 68, 0.1);
//   color: #ef4444;
//   cursor: pointer;
//   transition: all 0.2s;

//   &:hover {
//     background: rgba(239, 68, 68, 0.2);
//     transform: scale(1.08);
//   }
// `;

// const SectionTitle = styled.h4`
//   font-size: 1.05rem;
//   font-weight: 600;
//   margin: 20px 0 10px 0;
//   color: ${({ theme }) => theme.text};
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   font-family: 'Sora', sans-serif;
// `;

// const List = styled.ul`
//   list-style: none;
//   padding: 0;
//   margin: 0;
// `;

// const ListItem = styled.li`
//   padding: 10px 0;
//   font-size: 0.95rem;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   color: ${({ theme }) => theme.text};

//   &:last-child {
//     border-bottom: none;
//   }
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 80px 20px;
//   color: ${({ theme }) => theme.muted};
//   grid-column: 1 / -1;

//   svg {
//     font-size: 4rem;
//     opacity: 0.3;
//     margin-bottom: 16px;
//   }
// `;

// /* Confirmation Modal */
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
//   font-size: 1.2rem;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
// `;

// const ConfirmText = styled.p`
//   margin: 0 0 24px 0;
//   color: ${({ theme }) => theme.muted};
//   line-height: 1.5;
// `;

// const ModalActions = styled.div`
//   display: flex;
//   gap: 12px;
// `;

// const CancelBtn = styled.button`
//   flex: 1;
//   padding: 13px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-weight: 600;
//   cursor: pointer;
// `;

// const ConfirmBtn = styled.button`
//   flex: 1;
//   padding: 13px;
//   border-radius: 12px;
//   border: none;
//   background: linear-gradient(135deg, #ef4444, #dc2626);
//   color: white;
//   font-weight: 700;
//   cursor: pointer;
// `;

// /* =========================================================
//    MAIN COMPONENT
// ========================================================= */

// export default function TeachersPage() {
//   const { user, loading: authLoading } = useContext(AuthContext);
//   const theme = useTheme();
//   const { addToast } = useToast();

//   const [teachers, setTeachers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [busy, setBusy] = useState(true);
//   const [deletingId, setDeletingId] = useState(null);
//   const [confirmDelete, setConfirmDelete] = useState(null);

//   useEffect(() => {
//     if (user?.role === "admin") {
//       fetchTeachers();
//     }
//   }, [user]);

//   const fetchTeachers = async () => {
//     setBusy(true);
//     try {
//       const res = await api.get("/api/teachers");
//       setTeachers(res.data || []);
//     } catch (err) {
//       console.error("Failed to load teachers", err);
//       addToast("Failed to load teachers", "error");
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleDeleteClick = (teacherId) => {
//     setConfirmDelete(teacherId);
//   };

//   const deleteTeacher = async (teacherId) => {
//     setDeletingId(teacherId);
//     try {
//       await api.delete(`/api/teachers/${teacherId}`);
//       setTeachers(prev => prev.filter(t => t.id !== teacherId));
//       addToast("Teacher deleted successfully", "success");
//       setConfirmDelete(null);
//     } catch (err) {
//       const message = err.response?.data?.message || "Failed to delete teacher";
//       addToast(message, "error");
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   const filteredTeachers = teachers.filter(t =>
//     `${t.first_name || ""} ${t.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
//     (t.email || "").toLowerCase().includes(search.toLowerCase())
//   );

//   if (authLoading || busy) {
//     return (
//       <Page>
//         <div style={{ textAlign: "center", padding: "4rem" }}>
//           Loading teachers...
//         </div>
//       </Page>
//     );
//   }

//   if (user?.role !== "admin") {
//     return (
//       <Page>
//         <div style={{ textAlign: "center", padding: "4rem" }}>
//           Access Denied
//         </div>
//       </Page>
//     );
//   }

//   return (
//     <Page>
//       <Header>
//         <div>
//           <Title>Teachers Management</Title>
//           <p style={{ color: theme.muted, margin: "6px 0 0" }}>
//             Manage all teachers and their assignments
//           </p>
//         </div>

//         <SearchInput
//           type="text"
//           placeholder="Search teachers by name or email..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </Header>

//       {filteredTeachers.length === 0 ? (
//         <EmptyState>
//           <FaUserTie />
//           <h3>No teachers found</h3>
//           <p>Try adjusting your search criteria</p>
//         </EmptyState>
//       ) : (
//         <Grid>
//           {filteredTeachers.map((teacher) => (
//             <TeacherCard key={teacher.id}>
//               <ProfileHeader>
//                 <LeftInfo>
//                   <Avatar>
//                     {(teacher.first_name?.[0] || "T")}{(teacher.last_name?.[0] || "")}
//                   </Avatar>
//                   <TeacherInfo>
//                     <TeacherName>
//                       {teacher.first_name} {teacher.last_name}
//                     </TeacherName>
//                     <ContactItem>
//                       <FaEnvelope /> {teacher.email}
//                     </ContactItem>
//                     {teacher.phone && (
//                       <ContactItem>
//                         <FaPhone /> {teacher.phone}
//                       </ContactItem>
//                     )}
//                   </TeacherInfo>
//                 </LeftInfo>

//                 <DeleteButton onClick={() => handleDeleteClick(teacher.id)} disabled={deletingId === teacher.id}>
//                   {deletingId === teacher.id ? <FaSpinner className="animate-spin" /> : <FaTrash />}
//                 </DeleteButton>
//               </ProfileHeader>

//               {/* Homeroom Classes */}
//               <div>
//                 <SectionTitle>
//                   <FaChalkboardTeacher /> Homeroom Classes
//                 </SectionTitle>
//                 {teacher.homeroom_classes?.length > 0 ? (
//                   <List>
//                     {teacher.homeroom_classes.map((cls) => (
//                       <ListItem key={cls.id}>
//                         <strong>{cls.name}</strong> ({cls.class_code}) — {cls.grade_level}
//                       </ListItem>
//                     ))}
//                   </List>
//                 ) : (
//                   <p style={{ color: theme.muted, fontStyle: "italic" }}>
//                     No homeroom classes assigned
//                   </p>
//                 )}
//               </div>

//               {/* Subjects */}
//               <div>
//                 <SectionTitle>
//                   <FaBook /> Subjects Teaching
//                 </SectionTitle>
//                 {teacher.subjects_taught?.length > 0 ? (
//                   <List>
//                     {teacher.subjects_taught.map((sub, idx) => (
//                       <ListItem key={idx}>
//                         <strong>{sub.subject_name}</strong> ({sub.subject_code})
//                         <span style={{ color: theme.muted, marginLeft: "8px" }}>
//                           — {sub.class_name}
//                         </span>
//                       </ListItem>
//                     ))}
//                   </List>
//                 ) : (
//                   <p style={{ color: theme.muted, fontStyle: "italic" }}>
//                     No subjects assigned
//                   </p>
//                 )}
//               </div>
//             </TeacherCard>
//           ))}
//         </Grid>
//       )}

//       {/* Delete Confirmation Modal */}
//       {confirmDelete !== null && (
//         <ConfirmDialog onClick={() => setConfirmDelete(null)}>
//           <ConfirmModal onClick={e => e.stopPropagation()}>
//             <ConfirmTitle>Delete Teacher?</ConfirmTitle>
//             <ConfirmText>
//               This action cannot be undone. All associated data for this teacher will be permanently removed.
//             </ConfirmText>
//             <ModalActions>
//               <CancelBtn onClick={() => setConfirmDelete(null)}>
//                 Cancel
//               </CancelBtn>
//               <ConfirmBtn
//                 onClick={() => deleteTeacher(confirmDelete)}
//                 disabled={deletingId === confirmDelete}
//               >
//                 {deletingId === confirmDelete ? "Deleting..." : "Delete Teacher"}
//               </ConfirmBtn>
//             </ModalActions>
//           </ConfirmModal>
//         </ConfirmDialog>
//       )}
//     </Page>
//   );
// }


// src/pages/Admin/TeachersPage.jsx
import React, { useState, useEffect, useContext } from "react";
import styled, { keyframes } from "styled-components";
import { useToast } from "../../components/Global/Toast";
import { AuthContext } from "../Auth/AuthContext";
import api from "../../api/api";
import {
  FaUserTie, FaChalkboardTeacher, FaBook,
  FaSearch, FaPhone, FaEnvelope, FaTrash,
  FaGraduationCap, FaLayerGroup,
} from "react-icons/fa";

/* ══════════════════════════════════════════════════════
   ANIMATIONS
══════════════════════════════════════════════════════ */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`;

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

/* ── Page Header ── */
const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const PageIcon = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 22px;
  flex-shrink: 0;
  box-shadow: 0 6px 20px ${({ theme }) => theme.primary}44;
`;

const HeaderText = styled.div``;

const PageTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.4rem, 4vw, 1.9rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
`;

const PageSub = styled.p`
  margin: 3px 0 0;
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
  letter-spacing: 0.04em;
  transition: color 0.35s;
`;

const SearchWrapper = styled.div`
  position: relative;
  @media (max-width: 600px) { width: 100%; }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.muted};
  font-size: 13px;
  pointer-events: none;
`;

const SearchInput = styled.input`
  padding: 12px 16px 12px 38px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  width: 300px;
  outline: none;
  transition: border-color 0.2s, background 0.35s, box-shadow 0.2s;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primary}22;
  }

  &::placeholder { color: ${({ theme }) => theme.muted}; }

  @media (max-width: 600px) { width: 100%; }
`;

/* ── Stats Bar ── */
const StatsBar = styled.div`
  display: flex;
  gap: 14px;
  margin-bottom: 28px;
  flex-wrap: wrap;
`;

const StatPill = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  font-size: 13px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, border-color 0.35s;

  span {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 800;
    color: ${({ theme }) => theme.primary};
  }
`;

/* ── Card Grid ── */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 22px;

  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

const TeacherCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 22px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  animation: ${fadeUp} 0.45s ease both;
  animation-delay: ${({ index }) => index * 0.06}s;
  transition: transform 0.25s, box-shadow 0.25s, background 0.35s, border-color 0.35s;

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${({ theme }) => theme.shadow};
  }
`;

/* coloured top stripe */
const CardStripe = styled.div`
  height: 5px;
  background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
`;

const CardBody = styled.div`
  padding: 22px 22px 0;
`;

/* ── Profile Row ── */
const ProfileRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
`;

const ProfileLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
`;

const Avatar = styled.div`
  width: 62px;
  height: 62px;
  border-radius: 18px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 1.3rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  box-shadow: 0 4px 14px ${({ theme }) => theme.primary}44;
`;

const TeacherMeta = styled.div`min-width: 0;`;

const TeacherName = styled.h3`
  margin: 0 0 5px;
  font-size: 1.1rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.35s;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${({ theme }) => theme.muted};
  font-size: 12.5px;
  font-family: 'Sora', sans-serif;
  margin: 3px 0;
  transition: color 0.35s;

  svg { flex-shrink: 0; font-size: 11px; }
`;

const DeleteBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 11px;
  border: none;
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 13px;
  flex-shrink: 0;
  border: 1px solid rgba(239, 68, 68, 0.18);
  transition: background 0.2s, transform 0.15s;

  &:hover {
    background: rgba(239, 68, 68, 0.2);
    transform: translateY(-1px);
  }

  &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
`;

/* ── Card Sections ── */
const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.border};
  margin: 0 -22px;
  transition: background 0.35s;
`;

const CardSection = styled.div`
  padding: 16px 0;
`;

const SectionLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 10px;
  transition: color 0.35s;
`;

const CountBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  border-radius: 999px;
  background: ${({ theme }) => theme.primary}20;
  color: ${({ theme }) => theme.primary};
  font-size: 10px;
  font-weight: 800;
  padding: 0 5px;
  margin-left: auto;
`;

const ItemList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  border-radius: 10px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  transition: background 0.35s, border-color 0.35s;
`;

const ItemMain = styled.div`
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
`;

const ItemSub = styled.div`
  font-size: 11.5px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
  transition: color 0.35s;
`;

const CodeTag = styled.span`
  font-size: 10.5px;
  font-family: 'JetBrains Mono', monospace;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 6px;
  background: ${({ theme }) => theme.primary}18;
  color: ${({ theme }) => theme.primary};
  flex-shrink: 0;
`;

const EmptyNote = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  font-style: italic;
  font-family: 'Sora', sans-serif;
  margin: 0;
  padding: 8px 0;
  transition: color 0.35s;
`;

/* Card footer with subject count */
const CardFooter = styled.div`
  padding: 12px 22px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-top: 1px solid ${({ theme }) => theme.border};
  display: flex;
  gap: 16px;
  transition: background 0.35s, border-color 0.35s;
`;

const FooterStat = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.muted};
  font-weight: 600;
  transition: color 0.35s;

  strong {
    font-weight: 800;
    color: ${({ theme }) => theme.text};
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    transition: color 0.35s;
  }
`;

/* ── Skeleton ── */
const SkeletonCard = styled.div`
  border-radius: 22px;
  overflow: hidden;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};

  &::after {
    content: '';
    display: block;
    height: 220px;
    background: linear-gradient(90deg,
      ${({ theme }) => theme.backgroundAlt} 25%,
      ${({ theme }) => theme.border} 50%,
      ${({ theme }) => theme.backgroundAlt} 75%
    );
    background-size: 400% 100%;
    animation: ${shimmer} 1.4s ease infinite;
    animation-delay: ${({ delay }) => delay}s;
  }
`;

/* ── Empty State ── */
const EmptyState = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  padding: 80px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  svg { font-size: 3.5rem; opacity: 0.18; margin-bottom: 16px; }

  h3 {
    margin: 0 0 8px;
    font-size: 1.15rem;
    font-weight: 700;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }

  p { margin: 0; font-size: 14px; }
`;

/* ── Confirm Dialog ── */
const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(7px);
  display: grid;
  place-items: center;
  z-index: 2000;
  padding: 16px;
`;

const ConfirmModal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 22px;
  padding: 32px 28px;
  max-width: 400px;
  width: 100%;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  transition: background 0.35s, border-color 0.35s;
`;

const ModalIconWrap = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 18px;
  margin: 0 auto 18px;
  display: grid;
  place-items: center;
  font-size: 22px;
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
`;

const ModalTitle = styled.h3`
  margin: 0 0 10px;
  font-size: 1.15rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
`;

const ModalText = styled.p`
  margin: 0 0 26px;
  font-size: 14px;
  line-height: 1.7;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;
`;

const ModalActions = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: 400px) { flex-direction: column; }
`;

const CancelBtn = styled.button`
  flex: 1;
  padding: 13px;
  border-radius: 13px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const ConfirmBtn = styled.button`
  flex: 1;
  padding: 13px;
  border-radius: 13px;
  border: none;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
`;

const Center = styled.div`
  min-height: 60vh;
  display: grid;
  place-items: center;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
`;

/* ══════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════ */

export default function TeachersPage() {
  const { user, loading: authLoading } = useContext(AuthContext);
  const { addToast } = useToast();

  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    if (user?.role === "admin") fetchTeachers();
  }, [user]);

  const fetchTeachers = async () => {
    setBusy(true);
    try {
      const res = await api.get("/api/teachers");
      setTeachers(res.data || []);
    } catch {
      addToast("Failed to load teachers", "error");
    } finally {
      setBusy(false);
    }
  };

  const deleteTeacher = async (id) => {
    setDeletingId(id);
    try {
      await api.delete(`/api/teachers/${id}`);
      setTeachers(prev => prev.filter(t => t.id !== id));
      addToast("Teacher removed successfully", "success");
      setConfirmDelete(null);
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to delete teacher", "error");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = teachers.filter(t =>
    `${t.first_name || ""} ${t.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
    (t.email || "").toLowerCase().includes(search.toLowerCase())
  );

  const totalSubjects = teachers.reduce((s, t) => s + (t.subjects_taught?.length || 0), 0);
  const totalClasses = teachers.reduce((s, t) => s + (t.homeroom_classes?.length || 0), 0);

  if (authLoading) return <Page><Center>Verifying session…</Center></Page>;
  if (user?.role !== "admin") return <Page><Center>Access Denied</Center></Page>;

  return (
    <Page>

      {/* ── Header ── */}
      <PageHeader>
        <HeaderLeft>
          <PageIcon><FaUserTie /></PageIcon>
          <HeaderText>
            <PageTitle>Teachers</PageTitle>
            <PageSub>{teachers.length} staff member{teachers.length !== 1 ? "s" : ""} · manage assignments</PageSub>
          </HeaderText>
        </HeaderLeft>

        <SearchWrapper>
          <SearchIcon><FaSearch /></SearchIcon>
          <SearchInput
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </SearchWrapper>
      </PageHeader>

      {/* ── Stats Bar ── */}
      {!busy && teachers.length > 0 && (
        <StatsBar>
          <StatPill>
            <FaUserTie size={13} />
            <span>{teachers.length}</span> Teacher{teachers.length !== 1 ? "s" : ""}
          </StatPill>
          <StatPill>
            <FaChalkboardTeacher size={13} />
            <span>{totalClasses}</span> Homeroom Class{totalClasses !== 1 ? "es" : ""}
          </StatPill>
          <StatPill>
            <FaBook size={13} />
            <span>{totalSubjects}</span> Subject Assignment{totalSubjects !== 1 ? "s" : ""}
          </StatPill>
        </StatsBar>
      )}

      {/* ── Grid ── */}
      {busy ? (
        <Grid>
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} delay={i * 0.08} />
          ))}
        </Grid>
      ) : filtered.length === 0 ? (
        <Grid>
          <EmptyState>
            <FaUserTie />
            <h3>No teachers found</h3>
            <p>{search ? "Try a different search term" : "No teacher accounts have been created yet"}</p>
          </EmptyState>
        </Grid>
      ) : (
        <Grid>
          {filtered.map((teacher, index) => (
            <TeacherCard key={teacher.id} index={index}>
              <CardStripe />
              <CardBody>

                {/* Profile */}
                <ProfileRow>
                  <ProfileLeft>
                    <Avatar>
                      {(teacher.first_name?.[0] || "T").toUpperCase()}
                      {(teacher.last_name?.[0] || "").toUpperCase()}
                    </Avatar>
                    <TeacherMeta>
                      <TeacherName>
                        {teacher.first_name} {teacher.last_name}
                      </TeacherName>
                      <ContactItem>
                        <FaEnvelope /> {teacher.email || "—"}
                      </ContactItem>
                      {teacher.phone && (
                        <ContactItem>
                          <FaPhone /> {teacher.phone}
                        </ContactItem>
                      )}
                    </TeacherMeta>
                  </ProfileLeft>

                  <DeleteBtn
                    title="Delete teacher"
                    disabled={deletingId === teacher.id}
                    onClick={() => setConfirmDelete(teacher.id)}
                  >
                    <FaTrash />
                  </DeleteBtn>
                </ProfileRow>

                {/* Homeroom Classes */}
                <Divider />
                <CardSection>
                  <SectionLabel>
                    <FaChalkboardTeacher size={11} />
                    Homeroom Classes
                    <CountBadge>{teacher.homeroom_classes?.length || 0}</CountBadge>
                  </SectionLabel>

                  {teacher.homeroom_classes?.length > 0 ? (
                    <ItemList>
                      {teacher.homeroom_classes.map(cls => (
                        <Item key={cls.id}>
                          <div>
                            <ItemMain>{cls.name}</ItemMain>
                            <ItemSub>{cls.grade_level}</ItemSub>
                          </div>
                          <CodeTag>{cls.class_code}</CodeTag>
                        </Item>
                      ))}
                    </ItemList>
                  ) : (
                    <EmptyNote>No homeroom classes assigned</EmptyNote>
                  )}
                </CardSection>

                {/* Subjects */}
                <Divider />
                <CardSection>
                  <SectionLabel>
                    <FaBook size={11} />
                    Subjects Teaching
                    <CountBadge>{teacher.subjects_taught?.length || 0}</CountBadge>
                  </SectionLabel>

                  {teacher.subjects_taught?.length > 0 ? (
                    <ItemList>
                      {teacher.subjects_taught.map((sub, idx) => (
                        <Item key={idx}>
                          <div>
                            <ItemMain>{sub.subject_name}</ItemMain>
                            <ItemSub>{sub.class_name}</ItemSub>
                          </div>
                          <CodeTag>{sub.subject_code}</CodeTag>
                        </Item>
                      ))}
                    </ItemList>
                  ) : (
                    <EmptyNote>No subjects assigned</EmptyNote>
                  )}
                </CardSection>

              </CardBody>

              {/* Card Footer */}
              <CardFooter>
                <FooterStat>
                  <FaLayerGroup size={11} />
                  <strong>{teacher.homeroom_classes?.length || 0}</strong> class{teacher.homeroom_classes?.length !== 1 ? "es" : ""}
                </FooterStat>
                <FooterStat>
                  <FaGraduationCap size={11} />
                  <strong>{teacher.subjects_taught?.length || 0}</strong> subject{teacher.subjects_taught?.length !== 1 ? "s" : ""}
                </FooterStat>
              </CardFooter>
            </TeacherCard>
          ))}
        </Grid>
      )}

      {/* ── Confirm Delete ── */}
      {confirmDelete !== null && (
        <Backdrop onClick={() => setConfirmDelete(null)}>
          <ConfirmModal onClick={e => e.stopPropagation()}>
            <ModalIconWrap><FaTrash /></ModalIconWrap>
            <ModalTitle>Delete Teacher?</ModalTitle>
            <ModalText>
              This will permanently remove the teacher account and all associated data. This action cannot be undone.
            </ModalText>
            <ModalActions>
              <CancelBtn onClick={() => setConfirmDelete(null)}>Cancel</CancelBtn>
              <ConfirmBtn
                disabled={deletingId === confirmDelete}
                onClick={() => deleteTeacher(confirmDelete)}
              >
                {deletingId === confirmDelete ? "Deleting…" : "Yes, Delete"}
              </ConfirmBtn>
            </ModalActions>
          </ConfirmModal>
        </Backdrop>
      )}

    </Page>
  );
}