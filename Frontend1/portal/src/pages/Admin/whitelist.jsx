// import React, { useState, useEffect,useContext } from "react";
// import styled from "styled-components";
// import { motion } from "framer-motion";
// import api from "../../api/api"; // your Axios instance
// import { FaPlus, FaTrash } from "react-icons/fa";
// import { AuthContext,AuthProvider } from "../Auth/AuthContext";
// import {  AnimatePresence } from "framer-motion";


// const WhitelistContainer = styled.div`
//   padding: 2rem;
//   color: ${({ theme }) => theme.text};
//   background: ${({ theme }) => theme.bg};
//   min-height: 100vh;
//   transition: all 0.3s ease;
// `;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 2rem;
//   flex-wrap: wrap;
// `;

// const Title = styled.h2`
//   font-size: 1.8rem;
//   font-weight: 700;
// `;

// const AddButton = styled.button`
//   background: #007bff;
//   color: white;
//   border: none;
//   border-radius: 10px;
//   padding: 0.7rem 1.3rem;
//   font-weight: 600;
//   cursor: pointer;
//   transition: background 0.3s ease;

//   &:hover {
//     background: #0056b3;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   background: ${({ theme }) => theme.card};
//   border-radius: 10px;
//   overflow: hidden;
// `;

// const Th = styled.th`
//   text-align: left;
//   background: ${({ theme }) => theme.secondary};
//   padding: 1rem;
//   font-size: 1rem;
//   color: white;
// `;

// const Td = styled.td`
//   padding: 1rem;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
// `;

// const Empty = styled.p`
//   text-align: center;
//   padding: 2rem;
//   color: gray;
// `;

// const Modal = styled(motion.div)`
//   position: fixed;
//   inset: 0;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: rgba(0, 0, 0, 0.5);
// `;

// const ModalContent = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 2rem;
//   width: 400px;
//   max-width: 90%;
// `;

// const Input = styled.input`
//   width: 100%;
//   padding: 0.8rem;
//   margin-bottom: 1rem;
//   border: 1px solid #ddd;
//   border-radius: 8px;
// `;

// const Select = styled.select`
//   width: 100%;
//   padding: 0.8rem;
//   margin-bottom: 1rem;
//   border: 1px solid #ddd;
//   border-radius: 8px;
// `;

// const SubmitButton = styled.button`
//   width: 100%;
//   background: #28a745;
//   color: white;
//   border: none;
//   padding: 0.8rem;
//   font-weight: 600;
//   border-radius: 8px;
//   cursor: pointer;
//   transition: 0.3s;
//   &:hover {
//     background: #218838;
//   }
// `;

// const DeleteButton = styled.button`
//   background: #dc3545;
//   color: white;
//   border: none;
//   border-radius: 6px;
//   padding: 0.5rem 0.8rem;
//   cursor: pointer;
//   transition: 0.3s;
//   &:hover {
//     background: #b02a37;
//   }
// `;

// const Whitelist = () => {
//   const { token } = useContext(AuthContext);
  
//   const [whitelist, setWhitelist] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [form, setForm] = useState({ email: "", role: "Student" });
//   const [loading, setLoading] = useState(false);

//   const fetchWhitelist = async () => {
//     try {
//       const res = await api.get("api/admin/whitelist/", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setWhitelist(res.data);
//     } catch (err) {
//       console.error(err);  
//     }
//   };

//   useEffect(() => {
//     fetchWhitelist();
//   }, []);

//   const handleAdd = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await api.post(
//         "api/admin/whitelist",
//         { email: form.email, role: form.role },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setForm({ email: "", role: "Student" });
//       setShowModal(false);
//       fetchWhitelist();
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Failed to add email");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (email) => {
//     if (!window.confirm("Remove this email from whitelist?")) return;
//     try {
//       await api.delete(`api/admin/whitelist/${email}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       fetchWhitelist();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <WhitelistContainer>
//       <Header>
//         <Title>Whitelist Management</Title>
//         <AddButton onClick={() => setShowModal(true)}>
//           <FaPlus /> Add Email
//         </AddButton>
//       </Header>

//       {whitelist.length === 0 ? (
//         <Empty>No whitelisted users found</Empty>
//       ) : (
//         <Table>
//           <thead>
//             <tr>
//               <Th>Email</Th>
//               <Th>Role</Th>
//               <Th>Date Added</Th>
//               <Th>Action</Th>
//             </tr>
//           </thead>
//           <tbody>
//             {whitelist.map((item) => (
//               <tr key={item.email}>
//                 <Td>{item.email}</Td>
//                 <Td>{item.role}</Td>
//                 <Td>{new Date(item.created_at).toLocaleString()}</Td>
//                 <Td>
//                   <DeleteButton onClick={() => handleDelete(item.email)}>
//                     <FaTrash />
//                   </DeleteButton>
//                 </Td>
//               </tr>
//             ))}
//           </tbody>
//         </Table>
//       )}

//       <AnimatePresence>
//         {showModal && (
//           <Modal
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setShowModal(false)}
//           >
//             <ModalContent onClick={(e) => e.stopPropagation()}>
//               <h3>Add to Whitelist</h3>
//               <form onSubmit={handleAdd}>
//                 <Input
//                   type="email"
//                   placeholder="Enter email"
//                   value={form.email}
//                   onChange={(e) =>
//                     setForm({ ...form, email: e.target.value })
//                   }
//                   required
//                 />
//                 <Select
//                   value={form.role}
//                   onChange={(e) =>
//                     setForm({ ...form, role: e.target.value })
//                   }
//                 >
//                   <option value="student">Student</option>
//                   <option value="teacher">Teacher</option>
//                   <option value="parent">Parent</option>
//                   <option value="admin">Admin</option>
//                 </Select>
//                 <SubmitButton type="submit" disabled={loading}>
//                   {loading ? "Adding..." : "Add"}
//                 </SubmitButton>
//               </form>
//             </ModalContent>
//           </Modal>
//         )}
//       </AnimatePresence>
//     </WhitelistContainer>
//   );
// };

// export default Whitelist;





/////////////////////////////////////////////////////////////////////////////////////////////////////////////




/////////////////////////////////////////////////////////////////////////////////////////////////////////////////

import React, { useState, useEffect, useMemo, useContext } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../api/api"; // your Axios instance
import { FaPlus, FaTrash, FaSearch, FaSpinner } from "react-icons/fa";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import { AuthContext } from "../Auth/AuthContext";

/* ---------------------- Styled components (Admin style) --------------------- */

const Page = styled.div`
  padding: 24px;
  min-height: 100vh;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  transition: all 0.25s ease;
  box-sizing: border-box;
`;

const Header = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  flex-wrap:wrap;
`;

const TitleGroup = styled.div`
  display:flex;
  gap:12px;
  align-items:center;
`;

const Title = styled.h2`
  margin:0;
  font-size:1.6rem;
  font-weight:800;
`;

const CountPill = styled.div`
  background:${({ theme }) => theme.card};
  color:${({ theme }) => theme.text};
  padding:6px 12px;
  border-radius:999px;
  font-weight:700;
  font-size:0.9rem;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
`;

const Controls = styled.div`
  display:flex;
  gap:12px;
  align-items:center;
  flex-wrap:wrap;
`;

const ControlBox = styled.div`
  display:flex;
  align-items:center;
  gap:8px;
  background:${({ theme }) => theme.card};
  padding:6px 8px;
  border-radius:10px;
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  background: transparent;
  width: 220px;
  color: ${({ theme }) => theme.text};
  &::placeholder { color: #9aa3b2; }
  @media (max-width:520px) { width:140px; }
`;

const Select = styled.select`
  border:none;
  background:transparent;
  color:${({ theme }) => theme.text};
  padding:6px;
  outline:none;
`;

const AddButton = styled.button`
  display:inline-flex;
  align-items:center;
  gap:8px;
  background: linear-gradient(90deg,#2563eb,#06b6d4);
  color:white;
  border:none;
  padding:8px 12px;
  border-radius:10px;
  cursor:pointer;
  font-weight:800;
  box-shadow:0 10px 30px rgba(37,99,235,0.12);
  transition: transform .12s ease;
  &:hover{ transform: translateY(-2px); }
`;

const Card = styled.div`
  margin-top:14px;
  background:${({ theme }) => theme.card};
  border-radius:12px;
  overflow:hidden;
  box-shadow: 0 8px 30px rgba(2,6,23,0.04);
`;

const Table = styled.table`
  width:100%;
  border-collapse:collapse;
  min-width:760px;

  @media (max-width:820px) {
    display:block;
  }
`;

const Th = styled.th`
  text-align:left;
  padding:14px 16px;
  font-size:0.9rem;
  color: ${({ theme }) => theme.text};
  border-bottom:1px solid rgba(0,0,0,0.06);

  @media (max-width:820px) { display:none; }
`;

const Tbody = styled.tbody`
  tr { &:hover { background: rgba(0,0,0,0.02); } }
  @media (max-width:820px) { display:block; }
`;

const Tr = styled.tr`
  @media (max-width:820px) {
    display:block;
    margin:12px;
    background: ${({ theme }) => theme.bg};
    padding:12px;
    border-radius:10px;
  }
`;

const Td = styled.td`
  padding:12px 16px;
  border-bottom:1px solid rgba(0,0,0,0.04);
  vertical-align:middle;
  font-size:0.95rem;

  @media (max-width:820px) {
    display:block;
    padding:6px 0;
    border-bottom:none;
  }
`;

const EmailCell = styled.div`
  font-weight:700;
  word-break:break-all;
`;

const SmallMuted = styled.div`
  color: #8b96a6;
  font-size:0.82rem;
  margin-top:6px;
`;

const RoleBadge = styled.span`
  display:inline-block;
  padding:6px 10px;
  border-radius:999px;
  color:white;
  font-weight:800;
  font-size:0.82rem;
  text-transform:capitalize;
  background: ${({ role }) =>
    role === "admin"
      ? "linear-gradient(90deg,#fb923c,#ef4444)"
      : role === "teacher"
      ? "linear-gradient(90deg,#06b6d4,#0ea5a3)"
      : role === "parent"
      ? "linear-gradient(90deg,#60a5fa,#7c3aed)"
      : "linear-gradient(90deg,#34d399,#10b981)"};
`;

const ActionBtn = styled.button`
  background:transparent;
  border:none;
  cursor:pointer;
  padding:8px;
  border-radius:8px;
  display:inline-flex;
  align-items:center;
  &:hover { background: rgba(0,0,0,0.04); }
`;

const Footer = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:12px;
  gap:12px;
  flex-wrap:wrap;
`;

const Pagination = styled.div`
  display:flex;
  gap:8px;
  align-items:center;
  button {
    border:none;
    background:transparent;
    padding:8px 10px;
    border-radius:8px;
    cursor:pointer;
    font-weight:700;
    &:disabled{ opacity:0.4; cursor:not-allowed; }
  }
`;



  //    background: ${(props) => (props.$active ? "#555" : "transparent")};
  // color: ${(props) => (props.$active ? "white" : "inherit")};

const PageBtn = styled.button`
  background: ${({ active, theme }) => (active ? theme.primary || "#2563eb" : "transparent")};
  color: ${({ active }) => (active ? "white" : "inherit")};

  padding:8px 10px;
  border-radius:8px;
  border:none;
  cursor:pointer;
  font-weight:800;
`;








const Empty = styled.div`
  padding:36px;
  text-align:center;
  color: #8b96a6;
`;

const SpinnerRow = styled.div`
  padding:36px;
  text-align:center;
`;

/* ------------------------------- Component ------------------------------- */

const rolesList = ["all", "teacher", "parent", "admin"];

const Whitelist = () => {
  const { token, user } = useContext(AuthContext); // expects { token, user }
  const [whitelist, setWhitelist] = useState([]);
  const [loading, setLoading] = useState(true);

  // UI state
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [pageSize, setPageSize] = useState(8);
  const [page, setPage] = useState(1);

  // Add modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState({ email: "", role: "student" });
  const [adding, setAdding] = useState(false);

  // Fetch whitelist
  const fetchWhitelist = async () => {
    setLoading(true);
    try {
      const res = await api.get("api/admin/whitelist", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWhitelist(res.data || []);
    } catch (err) {
      console.error("Fetch whitelist error:", err);
      Swal.fire({
        icon: "error",
        title: "Load failed",
        text: err?.response?.data?.message || "Could not fetch whitelist",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWhitelist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 320);
    return () => clearTimeout(t);
  }, [search]);

  // filtered list
  const filtered = useMemo(() => {
    let arr = [...whitelist];
    if (roleFilter !== "all") arr = arr.filter((i) => (i.role || "").toLowerCase() === roleFilter.toLowerCase());
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      arr = arr.filter((i) => (i.email || "").toLowerCase().includes(q) || (i.role || "").toLowerCase().includes(q));
    }
    return arr;
  }, [whitelist, roleFilter, debouncedSearch]);

  // pagination
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [pageSize, totalPages]); // eslint-disable-line

  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  // counts by role
  const roleCounts = useMemo(() => {
    const counts = rolesList.reduce((acc, r) => ({ ...acc, [r]: 0 }), {});
    whitelist.forEach((w) => {
      const rl = (w.role || "student").toLowerCase();
      counts[rl] = (counts[rl] || 0) + 1;
      counts["all"] = (counts["all"] || 0) + 1;
    });
    return counts;
  }, [whitelist]);

  /* ---------------------- Add new whitelist entry ---------------------- */
  const handleAdd = async (e) => {
    e?.preventDefault();
    setAdding(true);
    try {
      await api.post(
        "api/admin/whitelist",
        { email: form.email, role: form.role },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setForm({ email: "", role: "student" });
      setShowAddModal(false);
      await fetchWhitelist();
      Swal.fire({ icon: "success", title: "Added", text: "Email added successfully." });
    } catch (err) {
      console.error("Add error:", err);
      Swal.fire({ icon: "error", title: "Add failed", text: err?.response?.data?.message || "Could not add email." });
    } finally {
      setAdding(false);
    }
  };

  // /* ---------------------------- Delete item ---------------------------- */
  // const handleDelete = (email, role) => {
  //   // Close add modal if open so user sees only one overlay
  //   if (showAddModal) setShowAddModal(false);

  //   // Prevent deleting yourself (UI-level; backend should also check)
  //   if (user?.email && user.email.toLowerCase() === email.toLowerCase()) {
  //     Swal.fire({ icon: "warning", title: "Can't delete self", text: "You cannot remove yourself here." });
  //     return;
  //   }

  //   // Confirm with SweetAlert2 (use .then, not .catch)
  //   Swal.fire({
  //     title: `Remove ${email}?`,
  //     html:
  //       `<p style="font-size:14px;color:#666">This will permanently remove <strong>${email}</strong> from the whitelist.</p>` +
  //       (role === "admin" ? `<p style="font-size:13px;color:#b91c1c;margin-top:8px">Only the root admin can delete admin accounts.</p>` : ""),
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonText: "Yes, remove",
  //     cancelButtonText: "Cancel",
  //     focusCancel: true,
  //     showLoaderOnConfirm: true,
  //     allowOutsideClick: () => !Swal.isLoading(),
  //   }).then(async (result) => {
  //     if (!result.isConfirmed) return;

  //     try {
  //       const encoded = encodeURIComponent(email);
  //       await api.delete(`api/admin/whitelist/${encoded}`, {
  //         headers: { Authorization: `Bearer ${token}` },
  //       });
  //       await fetchWhitelist();
  //       Swal.fire({ icon: "success", title: "Deleted", text: `${email} removed.` });
  //     } catch (err) {
  //       console.error("Delete error:", err);
  //       Swal.fire({ icon: "error", title: "Deletion failed", text: err?.response?.data?.message || "Could not delete email." });
  //     }
  //   });
  // };


  const handleDelete = async (email) => {
  const result = await Swal.fire({
    title: "Remove this email?",
    text: `This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
    backdrop: true,
  });

  if (result.isConfirmed) {
    try {
      await api.delete(`/admin/whitelist/${email}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Swal.fire("Deleted!", "Email removed from whitelist.", "success");

      setShowAddModal(false); // closes modal if open
      fetchWhitelist();

    } catch (error) {
      Swal.fire("Error", "Failed to delete email.", "error");
    }
  }
};


  /* ----------------------------- Render UI ----------------------------- */
  return (
    <Page>
      <Header>
        <TitleGroup>
          <Title>Whitelist Management</Title>
          <CountPill>Total: {whitelist.length} • Filtered: {totalItems}</CountPill>
        </TitleGroup>

        <Controls>
          <ControlBox>
            <FaSearch style={{ opacity: 0.8 }} />
            <SearchInput
              placeholder="Search email or role..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </ControlBox>

          <ControlBox>
            <Select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
              aria-label="Filter by role"
            >
              {rolesList.map((r) => (
                <option key={r} value={r}>
                  {r === "all" ? `All (${whitelist.length})` : `${r} (${roleCounts[r] || 0})`}
                </option>
              ))}
            </Select>
          </ControlBox>

          <ControlBox>
            <Select
              value={pageSize}
              onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
            >
              {[5, 8, 12, 20].map((n) => (<option key={n} value={n}>{n} / page</option>))}
            </Select>
          </ControlBox>

          <AddButton onClick={() => setShowAddModal(true)}>
            <FaPlus /> Add Email
          </AddButton>
        </Controls>
      </Header>

      <Card>
        {loading ? (
          <SpinnerRow><FaSpinner className="spin" /> Loading...</SpinnerRow>
        ) : whitelist.length === 0 ? (
          <Empty>No whitelisted users yet. Click "Add Email" to add.</Empty>
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>Email</Th>
                <Th>Role</Th>
                <Th>Date Added</Th>
                <Th style={{ width: 120, textAlign: "center" }}>Action</Th>
              </tr>
            </thead>

            <Tbody>
              {pageItems.map((item) => {
                // unique key uses email + created_at to avoid duplicates if any
                const key = `${item.email}-${new Date(item.created_at).getTime()}`;
                return (
                  <Tr key={key}>
                    <Td>
                      <EmailCell>{item.email}</EmailCell>
                      <SmallMuted>{user?.email && user.email.toLowerCase() === item.email.toLowerCase() ? "You" : ""}</SmallMuted>
                    </Td>

                    <Td>
                      <RoleBadge role={(item.role || "student").toLowerCase()}>
                        {item.role || "student"}
                      </RoleBadge>
                    </Td>

                    <Td>
                      <div>{new Date(item.created_at).toLocaleString()}</div>
                      <SmallMuted>{/* reserved for extra info */}</SmallMuted>
                    </Td>

                    <Td style={{ textAlign: "center" }}>
                      <ActionBtn
                        title="Delete"
                        onClick={() => handleDelete(item.email, item.role)}
                        aria-label={`Delete ${item.email}`}
                      >
                        <FaTrash style={{ color: "#ef4444" }} />
                      </ActionBtn>
                    </Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
        )}

        <Footer>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ color: "#6b7280" }}>Showing</div>
            <strong>
              {totalItems === 0 ? 0 : (Math.min((page - 1) * pageSize + 1, totalItems))} -
              {Math.min(page * pageSize, totalItems)}
            </strong>
            <div style={{ color: "#6b7280" }}>of {totalItems} users</div>
          </div>

          <Pagination>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              // render condensed when many pages
              if (totalPages > 9) {
                if (pageNum > 2 && pageNum < totalPages - 1 && Math.abs(pageNum - page) > 1) {
                  if (pageNum === 3 && page <= 3) { /* show */ }
                  else if (pageNum === totalPages - 2 && page >= totalPages - 2) { /* show */ }
                  else return null;
                }
              }
              return (
                // <PageBtn key={`p-${pageNum}`} active={page === pageNum} onClick={() => setPage(pageNum)}>
                //   {pageNum}
                // </PageBtn>


                <PageBtn
  key={`p-${pageNum}`}
  $active={page === pageNum}
  onClick={() => setPage(pageNum)}
>
  {pageNum}
</PageBtn>

              );
            })}

            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
          </Pagination>
        </Footer>
      </Card>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <ModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
          >
            <ModalCard onClick={(e) => e.stopPropagation()}>
              <h3 style={{ margin: 0 }}>Add to Whitelist</h3>
              <form onSubmit={handleAdd} style={{ marginTop: 12 }}>
                <label style={{ fontSize: 13, color: "#6b7280" }}>Email</label>
                <ModalInput
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="user@example.com"
                />
                <label style={{ fontSize: 13, color: "#6b7280" }}>Role</label>
                <Select
                  value={form.role}
                  onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                  style={{ color:'green' }}
                >
                  {/* <option value="student">Student</option> */}
                  <option value="teacher"  >Teacher</option>
                  <option value="parent">Parent</option>
                  <option value="admin">Admin</option>
                </Select>

                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <ModalSubmit type="submit" disabled={adding}>
                    {adding ? <><FaSpinner className="spin" /> Adding...</> : "Add"}
                  </ModalSubmit>
                  <ModalCancel type="button" onClick={() => setShowAddModal(false)}>Cancel</ModalCancel>
                </div>
              </form>
            </ModalCard>
          </ModalOverlay>
        )}
      </AnimatePresence>

      {/* small spinner style */}
      <style>{`
        .spin { animation: spin 1s linear infinite; display:inline-block; margin-right:6px; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </Page>
  );
};

/* --------------------------- Modal styled components --------------------------- */

const ModalOverlay = styled(motion.div)`
  position:fixed;
  inset:0;
  display:flex;
  align-items:center;
  justify-content:center;
  background: rgba(2,6,23,0.45);
  z-index:3000;
`;
//${({ theme }) => theme.card}
const ModalCard = styled.div`
  width:420px;
  max-width:94%;
  background:white;
  color:${({ theme }) => theme.text};
  padding:18px;
  border-radius:12px;
  box-shadow:0 20px 60px rgba(2,6,23,0.18);
`;

const ModalInput = styled.input`
  width:100%;
  padding:10px 12px;
  margin-top:6px;
  border-radius:8px;
  border:1px solid rgba(0,0,0,0.06);
  background:transparent;
  color:${({ theme }) => theme.text};
  box-sizing:border-box;
`;

const ModalSubmit = styled.button`
  flex:1;
  background: linear-gradient(90deg,#2563eb,#06b6d4);
  color:white;
  border:none;
  padding:10px 12px;
  font-weight:800;
  border-radius:10px;
  cursor:pointer;
`;

// const ModalCancel = styled.button`
//   flex:1;
//   background: red;
//   border:1px solid rgba(0,0,0,0.06);
//   padding:10px 12px;
//   border-radius:10px;
//   cursor:pointer;
  
// `;



const ModalCancel = styled.button`
  flex: 1;
  background: red;
  border: 1px solid rgba(0, 0, 0, 0.06);
  padding: 10px 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.1s ease;

  &:hover {
    background: #e60000;        // darker red
    // or use: background: #ff1a1a; for a brighter red
  }

  &:active {
    transform: scale(0.98);     // optional slight press effect
  }
`;

export default Whitelist;










