// import React, { useEffect, useState } from "react";
// import api from "../../api/api";

// const AdminSemesters = () => {
//   const [semesters, setSemesters] = useState([]);
//   const [name, setName] = useState("");

//   const loadSemesters = () => {
//     api.get("/grade-page/semesters")
//       .then(res => setSemesters(res.data));
//   };

//   useEffect(() => {
//     loadSemesters();
//   }, []);

//   const createSemester = () => {
//     if (!name) return alert("Enter semester name");

//     api.post("/grade-page/semesters", { name })
//       .then(() => {
//         setName("");
//         loadSemesters();
//       })
//       .catch(() => alert("Failed to create"));
//   };

//   const deleteSemester = (id) => {
//     if (!window.confirm("Delete this semester?")) return;

//     api.delete(`/grade-page/semesters/${id}`)
//       .then(() => loadSemesters())
//       .catch(err => {
//         alert(err.response?.data?.error || "Delete failed");
//       });
//   };

//   return (
//     <div style={{ padding: "30px" }}>
//       <h2>Manage Semesters (Admin)</h2>

//       {/* CREATE */}
//       <div style={{ marginBottom: "20px" }}>
//         <input
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           placeholder="New Semester (e.g. Term 2)"
//         />
//         <button onClick={createSemester}>Add</button>
//       </div>

//       {/* LIST */}
//       <ul>
//         {semesters.map(s => (
//           <li key={s.id} style={{ marginBottom: "10px" }}>
//             {s.name}
//             <button
//               onClick={() => deleteSemester(s.id)}
//               style={{ marginLeft: "10px", color: "red" }}
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default AdminSemesters;




// src/pages/Admin/AdminSemesters.jsx
import React, { useEffect, useState, useContext } from 'react';
import styled, { useTheme } from 'styled-components';
import api from '../../api/api.js';
import { FaPlus, FaTrash, FaSpinner, FaCalendarAlt, FaBook } from 'react-icons/fa';
import { useToast } from '../../components/Global/Toast.jsx';

/* ══════════════════════════════════════════════════════════
   STYLED COMPONENTS — All theme-aware
══════════════════════════════════════════════════════════ */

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
  margin-bottom: 32px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  h1 {
    margin: 0;
    font-size: clamp(1.5rem, 5vw, 2rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 12px;
    transition: color 0.35s;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.muted};
    font-size: 0.9rem;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }

  @media (max-width: 480px) {
    margin-bottom: 24px;
    h1 { font-size: 1.3rem; gap: 8px; }
  }
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 24px;
  align-items: start;

  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 24px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;

  @media (max-width: 480px) {
    padding: 16px;
    border-radius: 14px;
  }
`;

const CardTitle = styled.h2`
  margin: 0 0 20px 0;
  font-size: 1.1rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 10px;
  transition: color 0.35s;
`;

const FormGroup = styled.div`
  margin-bottom: 14px;

  label {
    display: block;
    font-size: 11.5px;
    font-weight: 600;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    margin-bottom: 6px;
    transition: color 0.35s;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.surface};
  }

  &::placeholder {
    color: ${({ theme }) => theme.muted};
  }

  @media (max-width: 480px) {
    padding: 11px 12px;
    font-size: 13.5px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 16px;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const Button = styled.button`
  flex: 1;
  padding: 13px 16px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: ${({ theme }) => theme.primaryText};
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
  white-space: nowrap;

  &:hover {
    opacity: 0.88;
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: 480px) {
    padding: 12px 14px;
    font-size: 12.5px;
  }
`;

const SemestersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const SemesterItem = styled.div`
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  transition: transform 0.2s, box-shadow 0.2s, background 0.35s, border-color 0.35s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadow};
  }

  @media (max-width: 480px) {
    padding: 12px;
    flex-direction: column;
    align-items: flex-start;
  }
`;

const SemesterName = styled.div`
  flex: 1;
  font-weight: 700;
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 10px;
  transition: color 0.35s;

  @media (max-width: 480px) {
    width: 100%;
  }
`;

const DeleteButton = styled.button`
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  border: none;
  padding: 8px 12px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  transition: background 0.2s, transform 0.15s;

  &:hover {
    background: rgba(239, 68, 68, 0.2);
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (max-width: 480px) {
    align-self: flex-end;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  svg {
    margin-bottom: 12px;
    opacity: 0.25;
  }

  p {
    margin: 0 0 6px;
    font-weight: 600;
    font-size: 14px;
  }

  small {
    font-size: 12px;
  }
`;

const ConfirmDialog = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 16px;
`;

const ConfirmModal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  max-width: 400px;
  width: 100%;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  transition: background 0.35s, border-color 0.35s;

  h3 {
    margin: 0 0 10px 0;
    font-size: 1.1rem;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }

  p {
    margin: 0 0 20px 0;
    color: ${({ theme }) => theme.muted};
    font-size: 14px;
    font-family: 'Sora', sans-serif;
    transition: color 0.35s;
  }
`;

const ModalActions = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: 400px) {
    flex-direction: column;
  }
`;

const CancelBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.textSecondary};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
  }
`;

const ConfirmBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;

  &:hover {
    opacity: 0.88;
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`;

const StatBox = styled.div`
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  border-radius: 14px;
  padding: 16px;
  color: #fff;
  text-align: center;

  .stat-number {
    font-size: 1.8rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
  }

  .stat-label {
    font-size: 11.5px;
    font-family: 'JetBrains Mono', monospace;
    opacity: 0.9;
    margin-top: 4px;
  }
`;

const LoadingSpinner = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-top-color: transparent;
  animation: sb-rotate 0.7s linear infinite;
`;

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════ */

const AdminSemesters = () => {
  const { addToast } = useToast();
  const theme = useTheme();

  const [semesters, setSemesters] = useState([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const loadSemesters = async () => {
    try {
      setLoading(true);
      const res = await api.get('/grade-page/semesters');
      setSemesters(res.data || []);
    } catch (err) {
      console.error('Failed to load semesters:', err);
      addToast('Failed to load semesters', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSemesters();
  }, []);

  const createSemester = async () => {
    if (!name.trim()) {
      addToast('Please enter a semester name', 'warning');
      return;
    }

    setCreating(true);
    try {
      await api.post('/grade-page/semesters', { name: name.trim() });
      addToast('Semester created successfully!', 'success');
      setName('');
      loadSemesters();
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to create semester';
      addToast(message, 'error');
    } finally {
      setCreating(false);
    }
  };

  const deleteSemester = async (id) => {
    setDeleting(id);
    try {
      await api.delete(`/grade-page/semesters/${id}`);
      addToast('Semester deleted successfully', 'success');
      setConfirmDelete(null);
      loadSemesters();
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to delete semester';
      addToast(message, 'error');
    } finally {
      setDeleting(null);
    }
  };

  const handleDelete = (id) => {
    setConfirmDelete(id);
  };

  return (
    <Page>
      <Header>
        <h1>
          <FaCalendarAlt size={24} color={theme.primary} />
          Manage Semesters
        </h1>
        <p>Create and manage academic semesters for your school</p>
      </Header>

      <MainGrid>
        {/* Main Content */}
        <Card>
          <CardTitle>
            <FaBook size={16} color={theme.primary} />
            Semesters List
          </CardTitle>

          {loading ? (
            <EmptyState>
              <LoadingSpinner />
              <p>Loading semesters…</p>
            </EmptyState>
          ) : semesters.length === 0 ? (
            <EmptyState>
              <FaCalendarAlt size={36} />
              <p>No semesters created yet</p>
              <small>Create your first semester using the form on the right</small>
            </EmptyState>
          ) : (
            <SemestersList>
              {semesters.map(semester => (
                <SemesterItem key={semester.id}>
                  <SemesterName>
                    <FaBook size={14} color={theme.primary} />
                    {semester.name}
                  </SemesterName>
                  <DeleteButton
                    onClick={() => handleDelete(semester.id)}
                    disabled={deleting === semester.id}
                  >
                    {deleting === semester.id ? (
                      <>
                        <LoadingSpinner /> Deleting…
                      </>
                    ) : (
                      <>
                        <FaTrash size={11} /> Delete
                      </>
                    )}
                  </DeleteButton>
                </SemesterItem>
              ))}
            </SemestersList>
          )}
        </Card>

        {/* Sidebar */}
        <div>
          <Card>
            <CardTitle>
              <FaPlus size={16} color={theme.primary} />
              Create Semester
            </CardTitle>

            <FormGroup>
              <label>Semester Name</label>
              <Input
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && createSemester()}
                placeholder="e.g. Term 1, First Semester"
                disabled={creating}
              />
            </FormGroup>

            <ButtonGroup>
              <Button
                onClick={createSemester}
                disabled={creating || !name.trim()}
              >
                {creating ? (
                  <>
                    <LoadingSpinner /> Creating…
                  </>
                ) : (
                  <>
                    <FaPlus size={13} /> Create
                  </>
                )}
              </Button>
            </ButtonGroup>

            <StatBox style={{ marginTop: '20px' }}>
              <div className="stat-number">{semesters.length}</div>
              <div className="stat-label">TOTAL SEMESTERS</div>
            </StatBox>
          </Card>
        </div>
      </MainGrid>

      {/* Confirmation Dialog */}
      {confirmDelete !== null && (
        <ConfirmDialog onClick={() => setConfirmDelete(null)}>
          <ConfirmModal onClick={e => e.stopPropagation()}>
            <h3>Delete Semester?</h3>
            <p>
              Are you sure you want to delete this semester? This action cannot
              be undone.
            </p>
            <ModalActions>
              <CancelBtn onClick={() => setConfirmDelete(null)}>
                Cancel
              </CancelBtn>
              <ConfirmBtn
                onClick={() => deleteSemester(confirmDelete)}
                disabled={deleting === confirmDelete}
              >
                Delete
              </ConfirmBtn>
            </ModalActions>
          </ConfirmModal>
        </ConfirmDialog>
      )}
    </Page>
  );
};

export default AdminSemesters;
