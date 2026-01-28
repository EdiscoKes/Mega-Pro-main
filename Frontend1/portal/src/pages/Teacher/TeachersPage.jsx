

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



// src/pages/teachers/TeachersPage.jsx
import React, { useState, useEffect, useContext } from "react";
import styled, { keyframes } from "styled-components";
import { AuthContext } from "../Auth/AuthContext";
import api from "../../api/api";
import { FaUserTie, FaChalkboardTeacher, FaBook, FaSearch, FaPhone, FaEnvelope, FaEdit, FaTrash } from "react-icons/fa";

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
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h1`
  font-size: 2.4rem;
  font-weight: 800;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const SearchInput = styled.input`
  padding: 0.9rem 1.2rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  font-size: 1rem;
  width: 320px;
  &:focus {
    outline: none;
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px #8b5cf633;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: 2rem;
`;

const TeacherCard = styled.div`
  background: ${({ theme }) => theme.card || "#ffffff"};
  border-radius: 20px;
  padding: 2rem;
  box-shadow: ${({ theme }) => theme.shadow || "0 6px 20px rgba(0,0,0,0.1)"};
  border: 1px solid ${({ theme }) => theme.border};
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
  }
`;

const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const LeftInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
  font-weight: bold;
`;

const TeacherInfo = styled.div``;

const TeacherName = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.muted};
  margin: 0.4rem 0;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.8rem;
`;

const ActionBtn = styled.button`
  padding: 0.7rem;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  background: ${({ danger }) => (danger ? "#ef4444" : "#f59e0b")};
  color: white;
  transition: all 0.2s;
  &:hover {
    transform: scale(1.1);
  }
`;

const SectionTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  margin: 1.5rem 0 0.8rem;
  color: ${({ theme }) => theme.accent};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const ListItem = styled.li`
  padding: 0.6rem 0;
  font-size: 0.95rem;
  border-bottom: 1px solid ${({ theme }) => theme.border}33;
  &:last-child { border-bottom: none; }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: ${({ theme }) => theme.muted};
  grid-column: 1 / -1;
`;

export default function TeachersPage() {
  const { user, loading } = useContext(AuthContext);
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    if (user?.role === "admin") {
      fetchTeachers();
    }
  }, [user]);

  const fetchTeachers = async () => {
    setBusy(true);
    try {
      const res = await api.get("/api/teachers");
      setTeachers(res.data || []);
    } catch (err) {
      console.error("Failed to load teachers", err);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteTeacher = async (teacherId) => {
    if (!window.confirm("Are you sure you want to delete this teacher? This action cannot be undone.")) {
      return;
    }

    try {
      await api.delete(`/api/teachers/${teacherId}`);
      setTeachers(prev => prev.filter(t => t.id !== teacherId));
      alert("Teacher deleted successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete teacher");
    }
  };

  const filteredTeachers = teachers.filter(t =>
    `${t.first_name || ""} ${t.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
    (t.email || "").toLowerCase().includes(search.toLowerCase())
  );

  if (loading || busy) return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Loading teachers...</div></Page>;
  if (user?.role !== "admin") return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Access Denied</div></Page>;

  return (
    <Page>
      <Header>
        <div>
          <Title>Teachers Management</Title>
          <p style={{ color: "var(--muted)", margin: "0.5rem 0 0" }}>
            View all teachers and their assignments
          </p>
        </div>
        <SearchInput
          type="text"
          placeholder="Search teachers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Header>

      {filteredTeachers.length === 0 ? (
        <EmptyState>
          <FaUserTie style={{ fontSize: "4rem", opacity: 0.3, marginBottom: "1rem" }} />
          <h3>No teachers found</h3>
          <p>Try adjusting your search</p>
        </EmptyState>
      ) : (
        <Grid>
          {filteredTeachers.map(teacher => (
            <TeacherCard key={teacher.id}>
              <ProfileHeader>
                <LeftInfo>
                  <Avatar>
                    {(teacher.first_name?.[0] || "T")}{(teacher.last_name?.[0] || "")}
                  </Avatar>
                  <TeacherInfo>
                    <TeacherName>{teacher.first_name} {teacher.last_name}</TeacherName>
                    <ContactItem><FaEnvelope /> {teacher.email}</ContactItem>
                    {teacher.phone && <ContactItem><FaPhone /> {teacher.phone}</ContactItem>}
                  </TeacherInfo>
                </LeftInfo>
                <Actions>
                  {/* You can add Edit button here later */}
                  <ActionBtn danger onClick={() => handleDeleteTeacher(teacher.id)}>
                    <FaTrash />
                  </ActionBtn>
                </Actions>
              </ProfileHeader>

              <div>
                <SectionTitle><FaChalkboardTeacher /> Homeroom Classes</SectionTitle>
                {teacher.homeroom_classes?.length > 0 ? (
                  <List>
                    {teacher.homeroom_classes.map(cls => (
                      <ListItem key={cls.id}>
                        <strong>{cls.name}</strong> ({cls.class_code}) - {cls.grade_level}
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <p style={{ color: "var(--muted)", fontStyle: "italic" }}>No homeroom classes assigned</p>
                )}
              </div>

              <div>
                <SectionTitle><FaBook /> Subjects Teaching</SectionTitle>
                {teacher.subjects_taught?.length > 0 ? (
                  <List>
                    {teacher.subjects_taught.map(sub => (
                      <ListItem key={`${sub.subject_id}-${sub.class_id}`}>
                        <strong>{sub.subject_name}</strong> ({sub.subject_code})
                        <span style={{ color: "var(--muted)", marginLeft: "0.5rem" }}>
                          — {sub.class_name} ({sub.class_code})
                        </span>
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <p style={{ color: "var(--muted)", fontStyle: "italic" }}>No subjects assigned</p>
                )}
              </div>
            </TeacherCard>
          ))}
        </Grid>
      )}
    </Page>
  );
}