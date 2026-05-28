


// src/pages/classes/ClassesPage.jsx
import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import styled, { keyframes } from "styled-components";
import { AuthContext } from "../pages/Auth/AuthContext.jsx";
import api from "../api/api.js";
import { FaPlus, FaEdit, FaTrash, FaUserTie, FaTimes, FaUsers, FaBook } from "react-icons/fa";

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
  font-size: 2.2rem;
  font-weight: 800;
  background: linear-gradient(90deg, ${({ theme }) => theme.accent}, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const SearchInput = styled.input`
  padding: 0.9rem 1rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  font-size: 1rem;
  max-width: 300px;
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.accent};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.accent}33;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
`;

const AddBtn = styled.button`
  background: ${({ theme }) => theme.accent};
  color: white;
  padding: 0.9rem 1.5rem;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
`;

// const hexToRgba = (hex, alpha) => {
//   const r = parseInt(hex.slice(1, 3), 16);
//   const g = parseInt(hex.slice(3, 5), 16);
//   const b = parseInt(hex.slice(5, 7), 16);
//   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
// };
const colors = ["#3b82f6", "#10b981", "#8b5cf6", "#ec4899", "#f59e0b", "#ef4444", "#6366f1"];

// SAFE VERSION of hexToRgba
const hexToRgba = (hex, alpha) => {
  if (!hex || typeof hex !== "string" || !hex.startsWith("#") || hex.length < 7) {
    return `rgba(0,0,0,${alpha})`;
  }

  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const ClassCard = styled.div`
  background: ${props => hexToRgba(props.color || "#3b82f6", 0.15)};
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
  cursor: pointer;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 6px;
    height: 100%;
    background: ${props => props.color || "#3b82f6"};
  }
`;




// const ClassCard = styled.div`
//   background: ${props => hexToRgba(props.color, 0.15)};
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
//     background: ${props => props.color};
//   }
// `;

const ClassName = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
`;

const ClassCode = styled.p`
  font-family: 'Courier New', monospace;
  background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#e2e8f0"};
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  display: inline-block;
  font-weight: bold;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.accent};
`;

const Info = styled.p`
  margin: 0.5rem 0;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const TeacherTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.accent}22;
  color: ${({ theme }) => theme.accent};
  padding: 0.4rem 0.8rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-top: 0.8rem;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.8rem;
  margin-top: 1rem;
`;

const ActionBtn = styled.button.withConfig({
  shouldForwardProp: (prop) => !["danger", "edit"].includes(prop)
})`
  padding: 0.6rem;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  background: ${({ danger, edit }) =>
    danger ? "#ef4444" : edit ? "#f59e0b" : "#10b981"};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &:hover {
    transform: scale(1.1);
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${fadeIn} 0.3s ease-out;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: 20px;
  padding: 2rem;
  width: 90%;
  max-width: 800px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  position: relative;
  animation: ${fadeIn} 0.4s ease-out;
  max-height: 80vh;
  overflow-y: auto;
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: ${({ theme }) => theme.muted};
  cursor: pointer;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.9rem 1rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  margin-bottom: 1rem;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.accent};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.accent}33;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 0.9rem 1rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  min-height: 100px;
  resize: vertical;
  margin-bottom: 1rem;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.accent};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.accent}33;
  }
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

const Alert = styled.div`
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1rem;
  font-weight: 500;
  text-align: center;
  background: ${props => props.success ? "#dcfce7" : "#fee2e2"};
  color: ${props => props.success ? "#166534" : "#b91c1c"};
  border: 1px solid ${props => props.success ? "#86efac" : "#fca5a5"};
`;

const SubjectGrid = styled(Grid)`
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
`;

const SubjectCard = styled(ClassCard)`
  cursor: default;
  &:hover {
    transform: none;
    box-shadow: ${({ theme }) => theme.shadow};
  }
`;

export default function ClassesPage() {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [allSubjects, setAllSubjects] = useState([]);
  const [studentCounts, setStudentCounts] = useState({});
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [formData, setFormData] = useState({
    name: "", class_code: "", grade_level: "", description: ""
  });
  const [subjectFormData, setSubjectFormData] = useState({
    name: "", code: "", description: ""
  });
  const [assignData, setAssignData] = useState({ class_id: "", teacher_id: "" });
  const [msg, setMsg] = useState({ text: "", success: false });
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [search, setSearch] = useState('');

  const colors = ["#3b82f6", "#10b981", "#8b5cf6", "#ec4899", "#f59e0b", "#ef4444", "#6366f1"];

  useEffect(() => {
    if (user) {
      fetchClasses();
      if (user.role === "admin") fetchTeachers();
      fetchSubjects();
    }
  }, [user]);

  useEffect(() => {
    if (classes.length) {
      classes.forEach(cls => {
        api.get(`/api/class-roster/${cls.id}`).then(res => {
          setStudentCounts(prev => ({ ...prev, [cls.id]: res.data.length }));
        }).catch(() => { });
      });
    }
  }, [classes]);

  const fetchClasses = async () => {
    try {
      const res = await api.get("/api/classes");
      setClasses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // const fetchTeachers = async () => {
  //   try {
  //     const res = await api.get("/teachers");
  //     const list = Array.isArray(res.data) ? res.data : Array.isArray(res.data.teachers) ? res.data.teachers : Array.isArray(res.data.data) ? res.data.data : [];
  //     setTeachers(list);
  //   } catch (error) {
  //     console.error("Error fetching teachers", error);
  //     setTeachers([]);
  //   }
  // };
  const fetchTeachers = async () => {
    try {
      const res = await api.get("/api/classes/teachers"); // Use GET, not POST
      const list = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.teachers)
          ? res.data.teachers
          : [];
      setTeachers(list);
    } catch (error) {
      console.error("Error fetching teachers", error);
      setTeachers([]);
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await api.get("/api/subjects");
      setAllSubjects(res.data);
    } catch (err) {
      console.error("Failed to load subjects", err);
    }
  };

  const handleCreateClass = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg({ text: "", success: false });
    try {
      await api.post("/api/classes", formData);
      setMsg({ text: "Class created successfully!", success: true });
      setTimeout(() => {
        setModal(null);
        setFormData({ name: "", class_code: "", grade_level: "", description: "" });
        fetchClasses();
      }, 1500);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Failed to create class", success: false });
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateClass = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.put(`/api/classes/${selectedClass.id}`, formData);
      setMsg({ text: "Class updated!", success: true });
      setTimeout(() => {
        setModal(null);
        fetchClasses();
      }, 1500);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Update failed", success: false });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteClass = async (id) => {
    if (!window.confirm("Delete this class permanently?")) return;
    try {
      setBusy(true);
      await api.delete(`/api/classes/${id}`);
      fetchClasses();
    } catch (err) {
      alert("Failed to delete");
    } finally {
      setBusy(false);
    }
  };

  const handleAssignTeacher = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/api/classes/assign-teacher", assignData);
      setMsg({ text: "Teacher assigned successfully!", success: true });
      setTimeout(() => {
        setModal(null);
        fetchClasses();
      }, 1500);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Assignment failed", success: false });
    } finally {
      setBusy(false);
    }
  };

  const handleCreateSubject = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg({ text: "", success: false });
    try {
      await api.post("/api/subjects", subjectFormData);
      setMsg({ text: "Subject created successfully!", success: true });
      setTimeout(() => {
        fetchSubjects();
        setSubjectFormData({ name: "", code: "", description: "" });
        setModal('manage_subjects');
      }, 1500);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Failed to create subject", success: false });
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateSubject = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg({ text: "", success: false });
    try {
      await api.put(`/api/subjects/${selectedSubject.id}`, subjectFormData);
      setMsg({ text: "Subject updated successfully!", success: true });
      setTimeout(() => {
        fetchSubjects();
        setModal('manage_subjects');
      }, 1500);
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Failed to update subject", success: false });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteSubject = async (id) => {
    if (!window.confirm("Delete this subject permanently?")) return;
    try {
      await api.delete(`/api/subjects/${id}`);
      fetchSubjects();
    } catch (err) {
      alert("Failed to delete subject");
    }
  };

  const openClassDetail = (cls) => {
    navigate(`/admin/classes/${cls.id}`);
  };

  if (loading) return <Page><Alert>Loading session...</Alert></Page>;
  if (!user || !["admin", "teacher"].includes(user.role))
    return <Page><Alert>Unauthorized Access</Alert></Page>;

  const filteredClasses = classes.filter(cls =>
    cls.name.toLowerCase().includes(search.toLowerCase()) ||
    cls.class_code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Page>
      <Header>
        <Title>Class Management</Title>
        <SearchInput placeholder="Search classes..." value={search} onChange={e => setSearch(e.target.value)} />
        <ButtonGroup>
          {user.role === "admin" && (
            // <AddBtn onClick={() => setModal('manage_subjects')}>
            //   <FaBook /> Manage Subjects
            // </AddBtn>
            <Link to="/admin/subjects" style={{ textDecoration: "none" }}>
              <AddBtn>
                <FaBook /> Manage Subjects
              </AddBtn>
            </Link>

          )}
          {user.role === "admin" && (
            <AddBtn onClick={() => {
              setModal("create_class");
              setFormData({ name: "", class_code: "", grade_level: "", description: "" });
              setMsg({ text: "", success: false });
            }}>
              <FaPlus /> Add New Class
            </AddBtn>
          )}
        </ButtonGroup>
      </Header>

      <Grid>
        {filteredClasses.map((cls, index) => {
          const assignedTeacher = teachers.find(t => t.id === cls.teacher_id);

          return (
            <ClassCard key={cls.id} color={colors[index % colors.length]} onClick={() => openClassDetail(cls)}>
              <ClassName>{cls.name}</ClassName>
              <ClassCode>{cls.class_code}</ClassCode>
              <Info><strong>Grade:</strong> {cls.grade_level}</Info>
              <Info><strong>Description:</strong> {cls.description || "No description"}</Info>
              <Info><strong>Created by:</strong> {cls.created_by_first_name} {cls.created_by_last_name}</Info>
              <Info><FaUsers /> {studentCounts[cls.id] || 0} Students</Info>
              {assignedTeacher ? (
                <TeacherTag>
                  <FaUserTie /> {assignedTeacher.first_name} {assignedTeacher.last_name}
                </TeacherTag>
              ) : (
                <TeacherTag style={{ opacity: 0.6 }}>No teacher assigned</TeacherTag>
              )}

              {user.role === "admin" && (
                <Actions onClick={e => e.stopPropagation()}>
                  <ActionBtn edit onClick={() => {
                    setSelectedClass(cls);
                    setFormData({
                      name: cls.name,
                      grade_level: cls.grade_level,
                      description: cls.description || ""
                    });
                    setModal("edit_class");
                  }}>
                    <FaEdit />
                  </ActionBtn>
                  <ActionBtn onClick={() => {
                    setSelectedClass(cls);
                    setAssignData({ class_id: cls.id, teacher_id: cls.teacher_id || "" });
                    setModal("assign_teacher");
                  }}>
                    <FaUserTie />
                  </ActionBtn>
                  <ActionBtn danger onClick={() => handleDeleteClass(cls.id)}>
                    <FaTrash />
                  </ActionBtn>
                </Actions>
              )}
            </ClassCard>
          );
        })}
      </Grid>

      {/* Modals */}
      {modal && (
        <ModalOverlay onClick={() => !busy && setModal(null)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <CloseBtn onClick={() => !busy && setModal(null)}><FaTimes /></CloseBtn>

            {modal === "create_class" && (
              <>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Create New Class</h2>
                {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
                <form onSubmit={handleCreateClass}>
                  <Input name="name" placeholder="Class Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  <Input name="class_code" placeholder="Unique Class Code (e.g. MATH101)" value={formData.class_code} onChange={(e) => setFormData({ ...formData, class_code: e.target.value })} required />
                  <Input name="grade_level" placeholder="Grade Level (e.g. Grade 10)" value={formData.grade_level} onChange={(e) => setFormData({ ...formData, grade_level: e.target.value })} required />
                  <Textarea name="description" placeholder="Description (optional)" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                  <SubmitBtn type="submit" disabled={busy}>
                    {busy ? "Creating..." : "Create Class"}
                  </SubmitBtn>
                </form>
              </>
            )}

            {modal === "edit_class" && selectedClass && (
              <>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Edit Class</h2>
                {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
                <form onSubmit={handleUpdateClass}>
                  <Input name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  <Input name="grade_level" value={formData.grade_level} onChange={(e) => setFormData({ ...formData, grade_level: e.target.value })} required />
                  <Textarea name="description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                  <SubmitBtn type="submit" disabled={busy}>
                    {busy ? "Updating..." : "Update Class"}
                  </SubmitBtn>
                </form>
              </>
            )}

            {modal === "assign_teacher" && selectedClass && (
              <>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>
                  Assign Teacher to <strong>{selectedClass.name}</strong>
                </h2>
                {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
                <form onSubmit={handleAssignTeacher}>
                  <Select
                    value={assignData.teacher_id}
                    onChange={(e) => setAssignData({ ...assignData, teacher_id: e.target.value })}
                    required
                  >
                    <option value="">Select a Teacher</option>
                    {teachers.map(t => (
                      <option key={t.id} value={t.id}>
                        {t.first_name} {t.last_name} ({t.email})
                      </option>
                    ))}
                  </Select>
                  <SubmitBtn type="submit" disabled={busy}>
                    {busy ? "Assigning..." : "Assign Teacher"}
                  </SubmitBtn>
                </form>
              </>
            )}

            {modal === "manage_subjects" && (
              <>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Manage Subjects</h2>
                <AddBtn style={{ marginBottom: "1.5rem" }} onClick={() => {
                  setModal("create_subject");
                  setSubjectFormData({ name: "", code: "", description: "" });
                  setMsg({ text: "", success: false });
                }}>
                  <FaPlus /> Add New Subject
                </AddBtn>
                <SubjectGrid>
                  {allSubjects.map(sub => (
                    <SubjectCard key={sub.id}>
                      <ClassName>{sub.name}</ClassName>
                      <ClassCode>{sub.code}</ClassCode>
                      <Info><strong>Description:</strong> {sub.description || "No description"}</Info>
                      <Actions>
                        <ActionBtn edit onClick={() => {
                          setSelectedSubject(sub);
                          setSubjectFormData({
                            name: sub.name,
                            code: sub.code,
                            description: sub.description || ""
                          });
                          setModal("edit_subject");
                        }}>
                          <FaEdit />
                        </ActionBtn>
                        <ActionBtn danger onClick={() => handleDeleteSubject(sub.id)}>
                          <FaTrash />
                        </ActionBtn>
                      </Actions>
                    </SubjectCard>
                  ))}
                </SubjectGrid>
              </>
            )}

            {modal === "create_subject" && (
              <>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Create New Subject</h2>
                {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
                <form onSubmit={handleCreateSubject}>
                  <Input name="name" placeholder="Subject Name" value={subjectFormData.name} onChange={(e) => setSubjectFormData({ ...subjectFormData, name: e.target.value })} required />
                  <Input name="code" placeholder="Unique Subject Code" value={subjectFormData.code} onChange={(e) => setSubjectFormData({ ...subjectFormData, code: e.target.value })} required />
                  <Textarea name="description" placeholder="Description (optional)" value={subjectFormData.description} onChange={(e) => setSubjectFormData({ ...subjectFormData, description: e.target.value })} />
                  <SubmitBtn type="submit" disabled={busy}>
                    {busy ? "Creating..." : "Create Subject"}
                  </SubmitBtn>
                </form>
              </>
            )}

            {modal === "edit_subject" && selectedSubject && (
              <>
                <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>Edit Subject</h2>
                {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}
                <form onSubmit={handleUpdateSubject}>
                  <Input name="name" value={subjectFormData.name} onChange={(e) => setSubjectFormData({ ...subjectFormData, name: e.target.value })} required />
                  <Input name="code" value={subjectFormData.code} onChange={(e) => setSubjectFormData({ ...subjectFormData, code: e.target.value })} required />
                  <Textarea name="description" value={subjectFormData.description} onChange={(e) => setSubjectFormData({ ...subjectFormData, description: e.target.value })} />
                  <SubmitBtn type="submit" disabled={busy}>
                    {busy ? "Updating..." : "Update Subject"}
                  </SubmitBtn>
                </form>
              </>
            )}
          </Modal>
        </ModalOverlay>
      )}
    </Page>
  );
}









