


// src/pages/students/StudentsPage.jsx
import React, { useEffect, useState, useContext } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import api from "../../api/api.js";
import { AuthContext } from "../Auth/AuthContext.jsx";
import { useToast } from "../../components/Global/Toast.jsx";
import { FaPlus, FaEye, FaEdit, FaTrash, FaSearch, FaUserGraduate } from "react-icons/fa";

export default function StudentsPage() {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [busy, setBusy] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [confirmId, setConfirmId] = useState(null);



  const formatDOB = (dob) => {
    if (!dob) return "—";

    const date = new Date(dob);

    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",   // e.g. December
      day: "numeric",  // e.g. 1
    });
  };

  useEffect(() => {
    fetchStudents();
  }, [search, page]);

  const fetchStudents = async () => {
    setFetching(true);
    try {
      const res = await api.get("/api/students", {
        params: { search, page, limit: 10 },
      });
      setStudents(res.data.students || []);
      setPages(res.data.pages || 1);
      setTotal(res.data.total || 0);
    } catch (err) {
      addToast("Failed to load students", "error");
    } finally {
      setFetching(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setBusy(true);
      await api.delete(`/api/students/${id}`);
      addToast("Student deleted successfully", "success");
      setConfirmId(null);
      fetchStudents();
    } catch (err) {
      addToast("Failed to delete student", "error");
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Center>Verifying session…</Center>;
  if (!user || (user.role !== "admin" && user.role !== "teacher"))
    return <Center>Unauthorized</Center>;

  return (
    <Page>
      {/* HEADER */}
      <PageHeader>
        <HeaderLeft>
          <PageIcon><FaUserGraduate /></PageIcon>
          <div>
            <PageTitle>Students</PageTitle>
            <PageSub>{total} enrolled student{total !== 1 ? "s" : ""}</PageSub>
          </div>
        </HeaderLeft>

        <HeaderRight>
          <SearchWrapper>
            <SearchIcon><FaSearch /></SearchIcon>
            <SearchInput
              placeholder="Search by name or admission no…"
              value={search}
              onChange={(e) => { setPage(1); setSearch(e.target.value); }}
            />
          </SearchWrapper>

          <AddBtn onClick={() => navigate("/admin/students/add")}>
            <FaPlus />
            <span>Add Student</span>
          </AddBtn>
        </HeaderRight>
      </PageHeader>

      {/* TABLE */}
      <TableCard>
        {fetching ? (
          <LoadingRows />
        ) : students.length === 0 ? (
          <EmptyState>
            <FaUserGraduate size={40} />
            <p>No students found</p>
            <small>{search ? "Try a different search" : "Add your first student to get started"}</small>
          </EmptyState>
        ) : (
          <>
            <TableWrapper>
              <Table>
                <thead>
                  <tr>
                    <Th>Admission No</Th>
                    <Th>Name</Th>
                    <Th hide="mobile">Gender</Th>
                    <Th hide="mobile">Class</Th>
                    <Th hide="tablet">DOB</Th>
                    <Th align="right">Actions</Th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, i) => (
                    <Tr key={s.id} index={i}>
                      <Td>
                        <AdmNo>{s.admission_no}</AdmNo>
                      </Td>
                      <Td>
                        <StudentName>
                          <Avatar>{s.first_name[0]}{s.last_name[0]}</Avatar>
                          <span>{s.first_name} {s.last_name}</span>
                        </StudentName>
                      </Td>
                      <Td hide="mobile">{s.gender || "—"}</Td>
                      <Td hide="mobile">
                        {s.class_name ? <ClassPill>{s.class_name}</ClassPill> : <Muted>—</Muted>}
                      </Td>
                      {/* <Td hide="tablet">{s.dob || "—"}</Td> */}
                      <Td hide="tablet">{formatDOB(s.dob)}</Td>
                      <Td align="right">
                        <Actions>
                          <IconBtn title="View" onClick={() => navigate(`/admin/students/view/${s.id}`)}>
                            <FaEye />
                          </IconBtn>
                          <IconBtn title="Edit" onClick={() => navigate(`/admin/students/edit/${s.id}`)}>
                            <FaEdit />
                          </IconBtn>
                          <IconBtn danger title="Delete" onClick={() => setConfirmId(s.id)}>
                            <FaTrash />
                          </IconBtn>
                        </Actions>
                      </Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </TableWrapper>

            {/* PAGINATION */}
            {pages > 1 && (
              <Pagination>
                <PageInfo>Page {page} of {pages}</PageInfo>
                <PagBtns>
                  <PagBtn disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</PagBtn>
                  {Array.from({ length: Math.min(pages, 7) }).map((_, i) => {
                    const p = i + 1;
                    return (
                      <PagBtn key={p} active={page === p} onClick={() => setPage(p)}>{p}</PagBtn>
                    );
                  })}
                  <PagBtn disabled={page === pages} onClick={() => setPage(p => p + 1)}>›</PagBtn>
                </PagBtns>
              </Pagination>
            )}
          </>
        )}
      </TableCard>

      {/* CONFIRM DELETE DIALOG */}
      {confirmId && (
        <Backdrop onClick={() => setConfirmId(null)}>
          <ConfirmModal onClick={e => e.stopPropagation()}>
            <ModalIcon danger><FaTrash /></ModalIcon>
            <ModalTitle>Delete Student?</ModalTitle>
            <ModalText>This action is permanent and cannot be undone.</ModalText>
            <ModalActions>
              <CancelBtn onClick={() => setConfirmId(null)}>Cancel</CancelBtn>
              <DeleteBtn disabled={busy} onClick={() => handleDelete(confirmId)}>
                {busy ? "Deleting…" : "Yes, Delete"}
              </DeleteBtn>
            </ModalActions>
          </ConfirmModal>
        </Backdrop>
      )}
    </Page>
  );
}

/* ── Loading skeleton ── */
const LoadingRows = () => (
  <SkeletonWrapper>
    {Array.from({ length: 6 }).map((_, i) => (
      <SkeletonRow key={i} delay={i * 0.08} />
    ))}
  </SkeletonWrapper>
);

/* ══════════════════════════════════════════
   STYLES
══════════════════════════════════════════ */

const Page = styled.div`
  min-height: 100vh;
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
  gap: 16px;
  flex-wrap: wrap;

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
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 20px;
  flex-shrink: 0;
`;

const PageTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.4rem, 4vw, 1.9rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
`;

const PageSub = styled.p`
  margin: 2px 0 0;
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
  transition: color 0.35s;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const SearchWrapper = styled.div`
  position: relative;
  @media (max-width: 600px) { flex: 1; }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.muted};
  font-size: 13px;
  pointer-events: none;
`;

const SearchInput = styled.input`
  padding: 11px 14px 11px 36px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  width: 280px;
  outline: none;
  transition: border-color 0.2s, background 0.35s;

  &:focus { border-color: ${({ theme }) => theme.primary}; }
  &::placeholder { color: ${({ theme }) => theme.muted}; }

  @media (max-width: 600px) { width: 100%; }
`;

const AddBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(0,0,0,0.15);
  transition: opacity 0.2s, transform 0.15s;

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }

  span { @media (max-width: 400px) { display: none; } }
`;

const TableCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
`;

const TableWrapper = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 560px;
`;

const Th = styled.th`
  padding: 14px 16px;
  text-align: ${({ align }) => align || "left"};
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.muted};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  white-space: nowrap;

  ${({ hide }) => hide === "mobile" && `
    @media (max-width: 600px) { display: none; }
  `}
  ${({ hide }) => hide === "tablet" && `
    @media (max-width: 900px) { display: none; }
  `}
`;

const Tr = styled.tr`
  transition: background 0.15s;
  &:hover { background: ${({ theme }) => theme.hoverBg}; }
  &:not(:last-child) td { border-bottom: 1px solid ${({ theme }) => theme.border}; }
`;

const Td = styled.td`
  padding: 14px 16px;
  text-align: ${({ align }) => align || "left"};
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  vertical-align: middle;
  transition: color 0.35s;

  ${({ hide }) => hide === "mobile" && `
    @media (max-width: 600px) { display: none; }
  `}
  ${({ hide }) => hide === "tablet" && `
    @media (max-width: 900px) { display: none; }
  `}
`;

const AdmNo = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 12.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
  background: ${({ theme }) => theme.primary}18;
  padding: 3px 8px;
  border-radius: 6px;
`;

const StudentName = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
`;

const Avatar = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 11px;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  display: grid;
  place-items: center;
  flex-shrink: 0;
`;

const ClassPill = styled.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  background: ${({ theme }) => theme.primary}20;
  color: ${({ theme }) => theme.primary};
`;

const Muted = styled.span`
  color: ${({ theme }) => theme.muted};
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 6px;
`;

const IconBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: none;
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 13px;
  background: ${({ danger }) => danger ? "rgba(239,68,68,0.1)" : ({ theme }) => theme.backgroundAlt};
  color: ${({ danger }) => danger ? "#ef4444" : ({ theme }) => theme.text};
  border: 1px solid ${({ danger }) => danger ? "rgba(239,68,68,0.2)" : ({ theme }) => theme.border};
  transition: background 0.2s, transform 0.15s;

  &:hover {
    background: ${({ danger }) => danger ? "rgba(239,68,68,0.2)" : ({ theme }) => theme.hoverBg};
    transform: translateY(-1px);
  }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

/* Pagination */
const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-top: 1px solid ${({ theme }) => theme.border};
  flex-wrap: wrap;
  gap: 12px;
`;

const PageInfo = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
`;

const PagBtns = styled.div`
  display: flex;
  gap: 6px;
`;

const PagBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid ${({ active, theme }) => active ? theme.primary : theme.border};
  background: ${({ active, theme }) => active ? theme.primary : "transparent"};
  color: ${({ active }) => active ? "#fff" : ({ theme }) => theme.text};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;

  &:hover:not(:disabled) { border-color: ${({ theme }) => theme.primary}; }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
`;

/* Empty / Loading */
const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;

  svg { opacity: 0.2; margin-bottom: 14px; }
  p { margin: 0 0 6px; font-size: 15px; font-weight: 600; }
  small { font-size: 13px; }
`;

const SkeletonWrapper = styled.div`
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const SkeletonRow = styled.div`
  height: 52px;
  border-radius: 10px;
  background: ${({ theme }) => theme.backgroundAlt};
  background: linear-gradient(90deg,
    ${({ theme }) => theme.backgroundAlt} 25%,
    ${({ theme }) => theme.border} 50%,
    ${({ theme }) => theme.backgroundAlt} 75%
  );
  background-size: 400% 100%;
  animation: shimmer 1.4s ease infinite;
  animation-delay: ${({ delay }) => delay}s;

  @keyframes shimmer {
    0% { background-position: 100% 0; }
    100% { background-position: -100% 0; }
  }
`;

/* Confirm Dialog */
const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  z-index: 2000;
  padding: 16px;
`;

const ConfirmModal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 32px 28px;
  max-width: 380px;
  width: 100%;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadowStrong};
`;

const ModalIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  margin: 0 auto 16px;
  display: grid;
  place-items: center;
  font-size: 20px;
  background: ${({ danger }) => danger ? "rgba(239,68,68,0.12)" : "rgba(59,130,246,0.12)"};
  color: ${({ danger }) => danger ? "#ef4444" : "#3b82f6"};
`;

const ModalTitle = styled.h3`
  margin: 0 0 8px;
  font-size: 1.1rem;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
`;

const ModalText = styled.p`
  margin: 0 0 24px;
  font-size: 14px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  line-height: 1.6;
`;

const ModalActions = styled.div`
  display: flex;
  gap: 12px;
  @media (max-width: 400px) { flex-direction: column; }
`;

const CancelBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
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

const DeleteBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

const Center = styled.div`
  min-height: 60vh;
  display: grid;
  place-items: center;
  font-size: 1rem;
  color: ${({ theme }) => theme.muted};
`;