// src/pages/subjects/SubjectsPage.jsx
import React, { useState, useEffect, useContext } from "react";
import styled, { keyframes } from "styled-components";
import { AuthContext } from "../pages/Auth/AuthContext.jsx";
import api from "../api/api.js";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaBook,
  FaSearch,
  FaTimes,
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
  background: linear-gradient(90deg, #8b5cf6, #ec4899);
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
  width: 320px;
  &:focus {
    outline: none;
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px #8b5cf633;
  }
`;

const AddBtn = styled.button`
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: white;
  padding: 0.9rem 1.8rem;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.3);
  transition: all 0.3s;
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(139, 92, 246, 0.4);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.8rem;
`;

const hexToRgba = (hex, alpha = 0.15) => {
  if (!hex) return "rgba(139, 92, 246, 0.15)";
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16) || 139;
  const g = parseInt(clean.substring(2, 4), 16) || 92;
  const b = parseInt(clean.substring(4, 6), 16) || 246;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const SubjectCard = styled.div`
  background: ${({ color }) => hexToRgba(color)};
  border-radius: 18px;
  padding: 1.8rem;
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 8px;
    height: 100%;
    background: ${({ color }) => color || "#8b5cf6"};
  }
`;

const SubjectName = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
  color: ${({ theme }) => theme.text};
`;

const SubjectCode = styled.p`
  font-family: 'Courier New', monospace;
  background: ${({ theme }) => theme.bg === "#0f172a" ? "#1e293b" : "#e2e8f0"};
  padding: 0.5rem 1rem;
  border-radius: 12px;
  display: inline-block;
  font-weight: bold;
  font-size: 1rem;
  color: #8b5cf6;
  margin: 0.5rem 0;
`;

const Description = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 0.98rem;
  line-height: 1.5;
  margin-top: 1rem;
`;

const Actions = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const ActionBtn = styled.button`
  padding: 0.7rem;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  background: ${({ danger }) => (danger ? "#ef4444" : "#f59e0b")};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  &:hover {
    transform: scale(1.1);
  }
`;

// Modal Styles
const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: 20px;
  padding: 2.5rem;
  width: 90%;
  max-width: 550px;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3);
  position: relative;
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 1.2rem;
  right: 1.2rem;
  background: none;
  border: none;
  font-size: 1.8rem;
  color: ${({ theme }) => theme.muted};
  cursor: pointer;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  margin-bottom: 1.2rem;
  font-size: 1rem;
  &:focus {
    outline: none;
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px #8b5cf633;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.input || theme.bg};
  color: ${({ theme }) => theme.text};
  min-height: 110px;
  resize: vertical;
  margin-bottom: 1.2rem;
  font-size: 1rem;
  &:focus {
    outline: none;
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px #8b5cf633;
  }
`;

const SubmitBtn = styled.button`
  width: 100%;
  padding: 1.1rem;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s;
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(139, 92, 246, 0.4);
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Alert = styled.div`
  padding: 1rem;
  border-radius: 12px;
  margin-bottom: 1.2rem;
  text-align: center;
  background: ${({ success }) => (success ? "#dcfce7" : "#fee2e2")};
  color: ${({ success }) => (success ? "#166534" : "#b91c1c")};
  border: 1px solid ${({ success }) => (success ? "#86efac" : "#fca5a5")};
  font-weight: 500;
`;

const EmptyState = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  padding: 4rem 2rem;
  color: ${({ theme }) => theme.muted};
  font-size: 1.2rem;
`;

// Colors for subjects
const subjectColors = [
  "#8b5cf6", "#ec4899", "#3b82f6", "#10b981",
  "#f59e0b", "#ef4444", "#6366f1", "#14b8a6"
];

const getSubjectColor = (id) => {
  if (!id) return subjectColors[0];
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return subjectColors[Math.abs(hash) % subjectColors.length];
};

export default function SubjectsPage() {
  const { user, loading } = useContext(AuthContext);
  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null); // 'create', 'create', 'edit'
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [formData, setFormData] = useState({ name: "", code: "", description: "" });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ text: "", success: false });

  useEffect(() => {
    if (user) fetchSubjects();
  }, [user]);

  const fetchSubjects = async () => {
    try {
      const res = await api.get("/api/subjects");
      setSubjects(res.data || []);
    } catch (err) {
      console.error("Failed to load subjects", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg({ text: "", success: false });

    try {
      if (modal === "create") {
        await api.post("/api/subjects", formData);
        setMsg({ text: "Subject created successfully!", success: true });
      } else if (modal === "edit") {
        await api.put(`/api/subjects/${selectedSubject.id}`, formData);
        setMsg({ text: "Subject updated!", success: true });
      }

      setTimeout(() => {
        setModal(null);
        setFormData({ name: "", code: "", description: "" });
        fetchSubjects();
      }, 1500);
    } catch (err) {
      setMsg({
        text: err.response?.data?.message || "Operation failed",
        success: false,
      });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this subject permanently?")) return;
    try {
      await api.delete(`/api/subjects/${id}`);
      fetchSubjects();
    } catch (err) {
      alert("Failed to delete subject");
    }
  };

  const openEditModal = (subject) => {
    setSelectedSubject(subject);
    setFormData({
      name: subject.name,
      code: subject.code,
      description: subject.description || "",
    });
    setModal("edit");
  };

  const filteredSubjects = subjects.filter(
    (s) =>
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.code?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Page><Alert>Loading...</Alert></Page>;
  if (!user || user.role !== "admin")
    return <Page><Alert>Access Denied</Alert></Page>;

  return (
    <Page>
      <Header>
        <div>
          <Title>Subject Management</Title>
          <p style={{ color: "var(--muted)", marginTop: "0.5rem" }}>
            Manage all subjects in the school
          </p>
        </div>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <SearchInput
            type="text"
            placeholder="Search subjects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <AddBtn onClick={() => {
            setModal("create");
            setFormData({ name: "", code: "", description: "" });
            setMsg({ text: "", success: false });
          }}>
            <FaPlus /> Add Subject
          </AddBtn>
        </div>
      </Header>

      {filteredSubjects.length === 0 ? (
        <EmptyState>
          <FaBook style={{ fontSize: "4rem", marginBottom: "1rem", opacity: 0.3 }} />
          <h3>No subjects found</h3>
          <p>Try adjusting your search or add a new subject</p>
        </EmptyState>
      ) : (
        <Grid>
          {filteredSubjects.map((subject) => (
            <SubjectCard key={subject.id} color={getSubjectColor(subject.id)}>
              <SubjectName>{subject.name}</SubjectName>
              <SubjectCode>{subject.code}</SubjectCode>
              <Description>
                {subject.description || "No description provided"}
              </Description>

              <Actions>
                <ActionBtn onClick={() => openEditModal(subject)}>
                  <FaEdit />
                </ActionBtn>
                <ActionBtn danger onClick={() => handleDelete(subject.id)}>
                  <FaTrash />
                </ActionBtn>
              </Actions>
            </SubjectCard>
          ))}
        </Grid>
      )}

      {/* Modal */}
      {modal && (
        <ModalOverlay onClick={() => !busy && setModal(null)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <CloseBtn onClick={() => !busy && setModal(null)}>
              <FaTimes />
            </CloseBtn>

            <h2 style={{ fontSize: "1.9rem", marginBottom: "1.5rem" }}>
              {modal === "create" ? "Create New Subject" : "Edit Subject"}
            </h2>

            {msg.text && <Alert success={msg.success}>{msg.text}</Alert>}

            <form onSubmit={handleSubmit}>
              <Input
                placeholder="Subject Name (e.g. Mathematics)"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <Input
                placeholder="Subject Code (e.g. MATH)"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                required
              />
              <Textarea
                placeholder="Description (optional)"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />

              <SubmitBtn type="submit" disabled={busy}>
                {busy
                  ? "Saving..."
                  : modal === "create"
                    ? "Create Subject"
                    : "Update Subject"}
              </SubmitBtn>
            </form>
          </Modal>
        </ModalOverlay>
      )}
    </Page>
  );
}