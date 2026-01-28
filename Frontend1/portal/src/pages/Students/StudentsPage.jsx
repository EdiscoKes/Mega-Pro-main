// // src/pages/students/StudentsPage.jsx
// import React, { useEffect, useState, useContext } from "react";
// import styled, { ThemeProvider } from "styled-components";
// import { useNavigate } from "react-router-dom";
// import api from "../../api/api"; // axios withCredentials:true
// import { AuthContext } from "../Auth/AuthContext";
// import StudentCard from "./StudentCard";
// import { FaPlus, FaSun, FaMoon } from "react-icons/fa";

// const lightTheme = {
//   bg: "#f5f7fb",    
//   card: "#ffffff",
//   text: "#0f172a",
//   accent: "#3b82f6",
//   muted: "#64748b",
//   shadow: "0 6px 18px rgba(15,23,42,0.06)"
// };

// const darkTheme = {
//   bg: "#0b1220",
//   card: "#0f1724",
//   text: "#e6eef8",
//   accent: "#60a5fa",
//   muted: "#94a3b8",
//   shadow: "0 6px 18px rgba(2,6,23,0.6)"
// };

// export default function StudentsPage() {
//   const { user, loading } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const [students, setStudents] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [pages, setPages] = useState(1);
//   const [themeName, setThemeName] = useState("light");
//   const [busy, setBusy] = useState(false);

//   useEffect(() => {
//     fetchStudents();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [search, page]);

//   const fetchStudents = async () => {
//     try {
//       const res = await api.get("/api/students", {
//         params: { search, page, limit: 10 },
//       });
//       setStudents(res.data.students || []);
//       setPages(res.data.pages || 1);
//     } catch (err) {
//       console.error("Failed to fetch students:", err?.response?.data || err);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this student?")) return;
//     try {
//       setBusy(true);
//       await api.delete(`/api/students/${id}`);
//       fetchStudents();
//     } catch (err) {
//       console.error("Delete failed:", err?.response?.data || err);
//     } finally {
//       setBusy(false);
//     }
//   };

//   if (loading) return <Center>Verifying session...</Center>;
//   if (!user || (user.role !== "admin" && user.role !== "teacher"))
//     return <Center>Unauthorized</Center>;

//   return (
//     <ThemeProvider theme={themeName === "light" ? lightTheme : darkTheme}>
//       <Page>
//         <Header>
//           <Title>Students</Title>

//           <Controls>
//             <SearchWrapper>
//               <input
//                 placeholder="Search by name or admission no..."
//                 value={search}
//                 onChange={(e) => {
//                   setPage(1);
//                   setSearch(e.target.value);
//                 }}
//               />
//             </SearchWrapper>

//             <IconBtn
//               title={themeName === "light" ? "Switch to dark" : "Switch to light"}
//               onClick={() => setThemeName((t) => (t === "light" ? "dark" : "light"))}
//             >
//               {themeName === "light" ? <FaMoon /> : <FaSun />}
//             </IconBtn>

//             <AddBtn onClick={() => navigate("/admin/students/add")}>
//               <FaPlus /> Add Student
//             </AddBtn>
//           </Controls>
//         </Header>

//         <Grid>
//           {students.length === 0 ? (
//             <EmptyCard>No students found.</EmptyCard>
//           ) : (
//             students.map((s) => (
//               <StudentCard
//                 key={s.id}
//                 student={s}
//                 onEdit={() => navigate(`/admin/students/edit/${s.id}`)}
//                 onView={() => navigate(`/admin/students/view/${s.id}`)}
//                 onDelete={() => handleDelete(s.id)}
//                 disabled={busy}
//               />
//             ))
//           )}
//         </Grid>

//         <Pagination>
//           {Array.from({ length: pages }).map((_, i) => (
//             <PageBtn key={i} active={page === i + 1} onClick={() => setPage(i + 1)}>
//               {i + 1}
//             </PageBtn>
//           ))}
//         </Pagination>
//       </Page>
//     </ThemeProvider>
//   );
// }

// /* Styled */
// const Page = styled.div`
//   min-height: 100vh;
//   padding: 28px;
//   background: ${({ theme }) => theme.bg};
//   color: ${({ theme }) => theme.text};
// `;

// const Header = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 16px;
//   justify-content: space-between;
//   margin-bottom: 20px;
// `;

// const Title = styled.h1`
//   font-size: 28px;
//   font-weight: 700;
// `;

// const Controls = styled.div`
//   display: flex;
//   gap: 12px;
//   align-items: center;
// `;

// const SearchWrapper = styled.div`
//   background: ${({ theme }) => theme.card};
//   border-radius: 10px;
//   padding: 8px 10px;
//   box-shadow: ${({ theme }) => theme.shadow};
//   input {
//     background: transparent;
//     border: none;
//     outline: none;
//     color: ${({ theme }) => theme.text};
//     width: 280px;
//     font-size: 14px;
//   }
// `;

// const IconBtn = styled.button`
//   background: ${({ theme }) => theme.card};
//   color: ${({ theme }) => theme.text};
//   border: none;
//   padding: 9px;
//   border-radius: 8px;
//   cursor: pointer;
//   box-shadow: ${({ theme }) => theme.shadow};
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
// `;

// const AddBtn = styled.button`
//   background: ${({ theme }) => theme.accent};
//   color: white;
//   border: none;
//   padding: 10px 14px;
//   border-radius: 10px;
//   font-weight: 600;
//   display: inline-flex;
//   gap: 8px;
//   align-items: center;
//   cursor: pointer;
// `;

// const Grid = styled.div`
//   display: grid;
//   gap: 18px;
//   grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
//   align-items: start;
// `;

// const EmptyCard = styled.div`
//   padding: 40px;
//   border-radius: 12px;
//   background: ${({ theme }) => theme.card};
//   box-shadow: ${({ theme }) => theme.shadow};
//   text-align: center;
//   color: ${({ theme }) => theme.muted};
// `;

// const Pagination = styled.div`
//   margin-top: 28px;
//   display: flex;
//   justify-content: center;
//   gap: 8px;
// `;

// const PageBtn = styled.button`
//   padding: 8px 12px;
//   border-radius: 8px;
//   background: ${({ active, theme }) => (active ? theme.accent : theme.card)};
//   color: ${({ active }) => (active ? "#fff" : undefined)};
//   border: none;
//   cursor: pointer;
// `;

// const Center = styled.div`
//   min-height: 60vh;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: ${({ theme }) => theme.muted};
// `;








// src/pages/students/StudentsPage.jsx
import React, { useEffect, useState, useContext } from "react";
import styled, { ThemeProvider } from "styled-components";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import { AuthContext } from "../Auth/AuthContext";
import { FaPlus, FaSun, FaMoon, FaEye, FaEdit, FaTrash } from "react-icons/fa";

/* ================= THEMES ================= */
const lightTheme = {
  bg: "#f1f5f9",
  card: "#ffffff",
  text: "#0f172a",
  accent: "#2563eb",
  muted: "#64748b",
  shadow: "0 4px 14px rgba(0,0,0,0.08)",
  border: "#e2e8f0",
};

const darkTheme = {
  bg: "#0f172a",
  card: "#1e293b",
  text: "#e2e8f0",
  accent: "#3b82f6",
  muted: "#94a3b8",
  shadow: "0 4px 14px rgba(0,0,0,0.5)",
  border: "#334155",
};

/* ================= COMPONENT ================= */
export default function StudentsPage() {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [themeName, setThemeName] = useState("light");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, [search, page]);

  const fetchStudents = async () => {
    try {
      const res = await api.get("/api/students", {
        params: { search, page, limit: 10 },
      });
      setStudents(res.data.students || []);
      setPages(res.data.pages || 1);
    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      setBusy(true);
      await api.delete(`/api/students/${id}`);
      fetchStudents();
    } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Center>Verifying session...</Center>;
  if (!user || (user.role !== "admin" && user.role !== "teacher"))
    return <Center>Unauthorized</Center>;

  return (
    <ThemeProvider theme={themeName === "light" ? lightTheme : darkTheme}>
      <Page>
        {/* HEADER */}
        <Header>
          <Title>Student Management</Title>

          <Controls>
            <SearchBar
              placeholder="Search by name or admission no..."
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
            />

            <IconBtn onClick={() => setThemeName(t => (t === "light" ? "dark" : "light"))}>
              {themeName === "light" ? <FaMoon /> : <FaSun />}
            </IconBtn>

            <AddBtn onClick={() => navigate("/admin/students/add")}>
              <FaPlus /> Add Student
            </AddBtn>
          </Controls>
        </Header>

        {/* TABLE */}
        <TableWrapper>
          <Table>
            <thead>
              <tr>
                <th>Admission No</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Class</th>
                <th>DOB</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <NoData>No students found.</NoData>
              ) : (
                students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.admission_no}</td>
                    <td>{s.first_name + " " + s.last_name}</td>
                    <td>{s.gender}</td>
                    <td>{s.class_name}</td>
                    <td>{s.dob}</td>
                    <td>
                      <Actions>
                        <ActionBtn onClick={() => navigate(`/admin/students/view/${s.id}`)}>
                          <FaEye />
                        </ActionBtn>  

                        <ActionBtn onClick={() => navigate(`/admin/students/edit/${s.id}`)}>
                          <FaEdit />
                        </ActionBtn>

                        <ActionBtn danger disabled={busy} onClick={() => handleDelete(s.id)}>
                          <FaTrash />
                        </ActionBtn>
                      </Actions>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </TableWrapper>

        {/* PAGINATION */}
        <Pagination>
          {Array.from({ length: pages }).map((_, i) => (
            <PageBtn key={i} active={page === i + 1} onClick={() => setPage(i + 1)}>
              {i + 1}
            </PageBtn>
          ))}
        </Pagination>

      </Page>
    </ThemeProvider>
  );
}

/* ================= STYLES ================= */

const Page = styled.div`
  min-height: 100vh;
  padding: 28px;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 25px;
  align-items: center;
`;

const Title = styled.h1`
  font-size: 26px;
  font-weight: 700;
`;

const Controls = styled.div`
  display: flex;
  gap: 14px;
`;

const SearchBar = styled.input`
  width: 280px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  outline: none;
  font-size: 14px;
`;

const IconBtn = styled.button`
  padding: 10px;
  border-radius: 8px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  font-size: 16px;
`;

const AddBtn = styled.button`
  background: ${({ theme }) => theme.accent};
  color: white;
  padding: 10px 15px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const TableWrapper = styled.div`
  background: ${({ theme }) => theme.card};
  box-shadow: ${({ theme }) => theme.shadow};
  border-radius: 12px;
  padding: 18px;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 700px;

  th, td {
    padding: 14px;
    border-bottom: 1px solid ${({ theme }) => theme.border};
    text-align: left;
  }

  th {
    font-size: 14px;
    color: ${({ theme }) => theme.muted};
    text-transform: uppercase;
  }

  tr:hover {
    background: ${({ theme }) => theme.bg === "#f1f5f9" ? "#f8fafc" : "#1e293b"};
  }
`;

const NoData = styled.tr`
  td {
    padding: 40px;
    text-align: center;
    color: ${({ theme }) => theme.muted};
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionBtn = styled.button`
  padding: 8px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: ${({ danger }) => (danger ? "#dc2626" : "#3b82f6")};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 22px;
  gap: 10px;
`;

const PageBtn = styled.button`
  padding: 8px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background: ${({ active, theme }) =>
    active ? theme.accent : theme.card};
  color: ${({ active, theme }) =>
    active ? "#fff" : theme.text};
`;

const Center = styled.div`
  display: flex;
  height: 60vh;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.muted};
`;
