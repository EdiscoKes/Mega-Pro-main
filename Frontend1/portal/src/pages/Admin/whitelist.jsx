


// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// // import React, { useState, useEffect, useMemo, useContext } from "react";
// // import styled from "styled-components";
// // import { motion, AnimatePresence } from "framer-motion";
// // import api from "../../api/api"; // your Axios instance
// // import { FaPlus, FaTrash, FaSearch, FaSpinner } from "react-icons/fa";
// // import Swal from "sweetalert2";
// // import "sweetalert2/dist/sweetalert2.min.css";
// // import { AuthContext } from "../Auth/AuthContext.jsx";

// // /* ---------------------- Styled components (Admin style) --------------------- */

// // const Page = styled.div`
// //   padding: 24px;
// //   min-height: 100vh;
// //   background: ${({ theme }) => theme.bg};
// //   color: ${({ theme }) => theme.text};
// //   transition: all 0.25s ease;
// //   box-sizing: border-box;
// // `;

// // const Header = styled.div`
// //   display:flex;
// //   justify-content:space-between;
// //   align-items:center;
// //   gap:12px;
// //   flex-wrap:wrap;
// // `;

// // const TitleGroup = styled.div`
// //   display:flex;
// //   gap:12px;
// //   align-items:center;
// // `;

// // const Title = styled.h2`
// //   margin:0;
// //   font-size:1.6rem;
// //   font-weight:800;
// // `;

// // const CountPill = styled.div`
// //   background:${({ theme }) => theme.card};
// //   color:${({ theme }) => theme.text};
// //   padding:6px 12px;
// //   border-radius:999px;
// //   font-weight:700;
// //   font-size:0.9rem;
// //   box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
// // `;

// // const Controls = styled.div`
// //   display:flex;
// //   gap:12px;
// //   align-items:center;
// //   flex-wrap:wrap;
// // `;

// // const ControlBox = styled.div`
// //   display:flex;
// //   align-items:center;
// //   gap:8px;
// //   background:${({ theme }) => theme.card};
// //   padding:6px 8px;
// //   border-radius:10px;
// // `;

// // const SearchInput = styled.input`
// //   border: none;
// //   outline: none;
// //   background: transparent;
// //   width: 220px;
// //   color: ${({ theme }) => theme.text};
// //   &::placeholder { color: #9aa3b2; }
// //   @media (max-width:520px) { width:140px; }
// // `;

// // const Select = styled.select`
// //   border:none;
// //   background:transparent;
// //   color:${({ theme }) => theme.text};
// //   padding:6px;
// //   outline:none;
// // `;

// // const AddButton = styled.button`
// //   display:inline-flex;
// //   align-items:center;
// //   gap:8px;
// //   background: linear-gradient(90deg,#2563eb,#06b6d4);
// //   color:white;
// //   border:none;
// //   padding:8px 12px;
// //   border-radius:10px;
// //   cursor:pointer;
// //   font-weight:800;
// //   box-shadow:0 10px 30px rgba(37,99,235,0.12);
// //   transition: transform .12s ease;
// //   &:hover{ transform: translateY(-2px); }
// // `;

// // const Card = styled.div`
// //   margin-top:14px;
// //   background:${({ theme }) => theme.card};
// //   border-radius:12px;
// //   overflow:hidden;
// //   box-shadow: 0 8px 30px rgba(2,6,23,0.04);
// // `;

// // const Table = styled.table`
// //   width:100%;
// //   border-collapse:collapse;
// //   min-width:760px;

// //   @media (max-width:820px) {
// //     display:block;
// //   }
// // `;

// // const Th = styled.th`
// //   text-align:left;
// //   padding:14px 16px;
// //   font-size:0.9rem;
// //   color: ${({ theme }) => theme.text};
// //   border-bottom:1px solid rgba(0,0,0,0.06);

// //   @media (max-width:820px) { display:none; }
// // `;

// // const Tbody = styled.tbody`
// //   tr { &:hover { background: rgba(0,0,0,0.02); } }
// //   @media (max-width:820px) { display:block; }
// // `;

// // const Tr = styled.tr`
// //   @media (max-width:820px) {
// //     display:block;
// //     margin:12px;
// //     background: ${({ theme }) => theme.bg};
// //     padding:12px;
// //     border-radius:10px;
// //   }
// // `;

// // const Td = styled.td`
// //   padding:12px 16px;
// //   border-bottom:1px solid rgba(0,0,0,0.04);
// //   vertical-align:middle;
// //   font-size:0.95rem;

// //   @media (max-width:820px) {
// //     display:block;
// //     padding:6px 0;
// //     border-bottom:none;
// //   }
// // `;

// // const EmailCell = styled.div`
// //   font-weight:700;
// //   word-break:break-all;
// // `;

// // const SmallMuted = styled.div`
// //   color: #8b96a6;
// //   font-size:0.82rem;
// //   margin-top:6px;
// // `;

// // const RoleBadge = styled.span`
// //   display:inline-block;
// //   padding:6px 10px;
// //   border-radius:999px;
// //   color:white;
// //   font-weight:800;
// //   font-size:0.82rem;
// //   text-transform:capitalize;
// //   background: ${({ role }) =>
// //     role === "admin"
// //       ? "linear-gradient(90deg,#fb923c,#ef4444)"
// //       : role === "teacher"
// //         ? "linear-gradient(90deg,#06b6d4,#0ea5a3)"
// //         : role === "parent"
// //           ? "linear-gradient(90deg,#60a5fa,#7c3aed)"
// //           : "linear-gradient(90deg,#34d399,#10b981)"};
// // `;

// // const ActionBtn = styled.button`
// //   background:transparent;
// //   border:none;
// //   cursor:pointer;
// //   padding:8px;
// //   border-radius:8px;
// //   display:inline-flex;
// //   align-items:center;
// //   &:hover { background: rgba(0,0,0,0.04); }
// // `;

// // const Footer = styled.div`
// //   display:flex;
// //   justify-content:space-between;
// //   align-items:center;
// //   padding:12px;
// //   gap:12px;
// //   flex-wrap:wrap;
// // `;

// // const Pagination = styled.div`
// //   display:flex;
// //   gap:8px;
// //   align-items:center;
// //   button {
// //     border:none;
// //     background:transparent;
// //     padding:8px 10px;
// //     border-radius:8px;
// //     cursor:pointer;
// //     font-weight:700;
// //     &:disabled{ opacity:0.4; cursor:not-allowed; }
// //   }
// // `;



// // //    background: ${(props) => (props.$active ? "#555" : "transparent")};
// // // color: ${(props) => (props.$active ? "white" : "inherit")};

// // const PageBtn = styled.button`
// //   background: ${({ active, theme }) => (active ? theme.primary || "#2563eb" : "transparent")};
// //   color: ${({ active }) => (active ? "white" : "inherit")};

// //   padding:8px 10px;
// //   border-radius:8px;
// //   border:none;
// //   cursor:pointer;
// //   font-weight:800;
// // `;








// // const Empty = styled.div`
// //   padding:36px;
// //   text-align:center;
// //   color: #8b96a6;
// // `;

// // const SpinnerRow = styled.div`
// //   padding:36px;
// //   text-align:center;
// // `;

// // /* ------------------------------- Component ------------------------------- */

// // const rolesList = ["all", "teacher", "parent", "admin"];

// // const Whitelist = () => {
// //   const { token, user } = useContext(AuthContext); // expects { token, user }
// //   const [whitelist, setWhitelist] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   // UI state
// //   const [search, setSearch] = useState("");
// //   const [debouncedSearch, setDebouncedSearch] = useState("");
// //   const [roleFilter, setRoleFilter] = useState("all");
// //   const [pageSize, setPageSize] = useState(8);
// //   const [page, setPage] = useState(1);

// //   // Add modal state
// //   const [showAddModal, setShowAddModal] = useState(false);
// //   // const [form, setForm] = useState({ email: "", role: "student" });
// //   const [form, setForm] = useState({ email: "", role: "teacher" });
// //   const [adding, setAdding] = useState(false);

// //   // Fetch whitelist
// //   const fetchWhitelist = async () => {
// //     setLoading(true);
// //     try {
// //       const res = await api.get("api/admin/whitelist", {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       setWhitelist(res.data || []);
// //     } catch (err) {
// //       console.error("Fetch whitelist error:", err);
// //       Swal.fire({
// //         icon: "error",
// //         title: "Load failed",
// //         text: err?.response?.data?.message || "Could not fetch whitelist",
// //       });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchWhitelist();
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, []);

// //   // debounce search
// //   useEffect(() => {
// //     const t = setTimeout(() => setDebouncedSearch(search.trim()), 320);
// //     return () => clearTimeout(t);
// //   }, [search]);

// //   // filtered list
// //   const filtered = useMemo(() => {
// //     let arr = [...whitelist];
// //     if (roleFilter !== "all") arr = arr.filter((i) => (i.role || "").toLowerCase() === roleFilter.toLowerCase());
// //     if (debouncedSearch) {
// //       const q = debouncedSearch.toLowerCase();
// //       arr = arr.filter((i) => (i.email || "").toLowerCase().includes(q) || (i.role || "").toLowerCase().includes(q));
// //     }
// //     return arr;
// //   }, [whitelist, roleFilter, debouncedSearch]);

// //   // pagination
// //   const totalItems = filtered.length;
// //   const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
// //   useEffect(() => {
// //     if (page > totalPages) setPage(1);
// //   }, [pageSize, totalPages]); // eslint-disable-line

// //   const pageItems = useMemo(() => {
// //     const start = (page - 1) * pageSize;
// //     return filtered.slice(start, start + pageSize);
// //   }, [filtered, page, pageSize]);

// //   // counts by role
// //   const roleCounts = useMemo(() => {
// //     const counts = rolesList.reduce((acc, r) => ({ ...acc, [r]: 0 }), {});
// //     whitelist.forEach((w) => {
// //       const rl = (w.role || "student").toLowerCase();
// //       counts[rl] = (counts[rl] || 0) + 1;
// //       counts["all"] = (counts["all"] || 0) + 1;
// //     });
// //     return counts;
// //   }, [whitelist]);

// //   /* ---------------------- Add new whitelist entry ---------------------- */
// //   const handleAdd = async (e) => {
// //     e?.preventDefault();
// //     setAdding(true);
// //     try {
// //       await api.post(
// //         "api/admin/whitelist",
// //         { email: form.email, role: form.role },
// //         { headers: { Authorization: `Bearer ${token}` } }
// //       );
// //       setForm({ email: "", role: "student" });
// //       setShowAddModal(false);
// //       await fetchWhitelist();
// //       Swal.fire({ icon: "success", title: "Added", text: "Email added successfully." });
// //     } catch (err) {
// //       console.error("Add error:", err);
// //       Swal.fire({ icon: "error", title: "Add failed", text: err?.response?.data?.message || "Could not add email." });
// //     } finally {
// //       setAdding(false);
// //     }
// //   };



// //   const handleDelete = async (email) => {
// //     const result = await Swal.fire({
// //       title: "Remove this email?",
// //       text: `This action cannot be undone.`,
// //       icon: "warning",
// //       showCancelButton: true,
// //       confirmButtonColor: "#d33",
// //       cancelButtonColor: "#3085d6",
// //       confirmButtonText: "Yes, delete it!",
// //       cancelButtonText: "Cancel",
// //       backdrop: true,
// //     });

// //     if (result.isConfirmed) {
// //       try {
// //         await api.delete(`api/admin/whitelist/${email}`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });

// //         Swal.fire("Deleted!", "Email removed from whitelist.", "success");

// //         setShowAddModal(false); // closes modal if open
// //         fetchWhitelist();

// //       } catch (error) {
// //         Swal.fire("Error", "Failed to delete email.", "error");
// //       }
// //     }
// //   };


// //   /* ----------------------------- Render UI ----------------------------- */
// //   return (
// //     <Page>
// //       <Header>
// //         <TitleGroup>
// //           <Title>Whitelist Management</Title>
// //           <CountPill>Total: {whitelist.length} • Filtered: {totalItems}</CountPill>
// //         </TitleGroup>

// //         <Controls>
// //           <ControlBox>
// //             <FaSearch style={{ opacity: 0.8 }} />
// //             <SearchInput
// //               placeholder="Search email or role..."
// //               value={search}
// //               onChange={(e) => { setSearch(e.target.value); setPage(1); }}
// //             />
// //           </ControlBox>

// //           <ControlBox>
// //             <Select
// //               value={roleFilter}
// //               onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
// //               aria-label="Filter by role"
// //             >
// //               {rolesList.map((r) => (
// //                 <option key={r} value={r}>
// //                   {r === "all" ? `All (${whitelist.length})` : `${r} (${roleCounts[r] || 0})`}
// //                 </option>
// //               ))}
// //             </Select>
// //           </ControlBox>

// //           <ControlBox>
// //             <Select
// //               value={pageSize}
// //               onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
// //             >
// //               {[5, 8, 12, 20].map((n) => (<option key={n} value={n}>{n} / page</option>))}
// //             </Select>
// //           </ControlBox>

// //           <AddButton onClick={() => setShowAddModal(true)}>
// //             <FaPlus /> Add Email
// //           </AddButton>
// //         </Controls>
// //       </Header>

// //       <Card>
// //         {loading ? (
// //           <SpinnerRow><FaSpinner className="spin" /> Loading...</SpinnerRow>
// //         ) : whitelist.length === 0 ? (
// //           <Empty>No whitelisted users yet. Click "Add Email" to add.</Empty>
// //         ) : (
// //           <Table>
// //             <thead>
// //               <tr>
// //                 <Th>Email</Th>
// //                 <Th>Role</Th>
// //                 <Th>Date Added</Th>
// //                 <Th style={{ width: 120, textAlign: "center" }}>Action</Th>
// //               </tr>
// //             </thead>

// //             <Tbody>
// //               {pageItems.map((item) => {
// //                 // unique key uses email + created_at to avoid duplicates if any
// //                 const key = `${item.email}-${new Date(item.created_at).getTime()}`;
// //                 return (
// //                   <Tr key={key}>
// //                     <Td>
// //                       <EmailCell>{item.email}</EmailCell>
// //                       <SmallMuted>{user?.email && user.email.toLowerCase() === item.email.toLowerCase() ? "You" : ""}</SmallMuted>
// //                     </Td>

// //                     <Td>
// //                       <RoleBadge role={(item.role || "student").toLowerCase()}>
// //                         {item.role || "student"}
// //                       </RoleBadge>
// //                     </Td>

// //                     <Td>
// //                       <div>{new Date(item.created_at).toLocaleString()}</div>
// //                       <SmallMuted>{/* reserved for extra info */}</SmallMuted>
// //                     </Td>

// //                     <Td style={{ textAlign: "center" }}>
// //                       <ActionBtn
// //                         title="Delete"
// //                         onClick={() => handleDelete(item.email, item.role)}
// //                         aria-label={`Delete ${item.email}`}
// //                       >
// //                         <FaTrash style={{ color: "#ef4444" }} />
// //                       </ActionBtn>
// //                     </Td>
// //                   </Tr>
// //                 );
// //               })}
// //             </Tbody>
// //           </Table>
// //         )}

// //         <Footer>
// //           <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
// //             <div style={{ color: "#6b7280" }}>Showing</div>
// //             <strong>
// //               {totalItems === 0 ? 0 : (Math.min((page - 1) * pageSize + 1, totalItems))} -
// //               {Math.min(page * pageSize, totalItems)}
// //             </strong>
// //             <div style={{ color: "#6b7280" }}>of {totalItems} users</div>
// //           </div>

// //           <Pagination>
// //             <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>

// //             {Array.from({ length: totalPages }).map((_, i) => {
// //               const pageNum = i + 1;
// //               // render condensed when many pages
// //               if (totalPages > 9) {
// //                 if (pageNum > 2 && pageNum < totalPages - 1 && Math.abs(pageNum - page) > 1) {
// //                   if (pageNum === 3 && page <= 3) { /* show */ }
// //                   else if (pageNum === totalPages - 2 && page >= totalPages - 2) { /* show */ }
// //                   else return null;
// //                 }
// //               }
// //               return (
// //                 // <PageBtn key={`p-${pageNum}`} active={page === pageNum} onClick={() => setPage(pageNum)}>
// //                 //   {pageNum}
// //                 // </PageBtn>


// //                 <PageBtn
// //                   key={`p-${pageNum}`}
// //                   $active={page === pageNum}
// //                   onClick={() => setPage(pageNum)}
// //                 >
// //                   {pageNum}
// //                 </PageBtn>

// //               );
// //             })}

// //             <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
// //           </Pagination>
// //         </Footer>
// //       </Card>

// //       {/* Add Modal */}
// //       <AnimatePresence>
// //         {showAddModal && (
// //           <ModalOverlay
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             onClick={() => setShowAddModal(false)}
// //           >
// //             <ModalCard onClick={(e) => e.stopPropagation()}>
// //               <h3 style={{ margin: 0 }}>Add to Whitelist</h3>
// //               <form onSubmit={handleAdd} style={{ marginTop: 12 }}>
// //                 <label style={{ fontSize: 13, color: "#6b7280" }}>Email</label>
// //                 <ModalInput
// //                   type="email"
// //                   required
// //                   value={form.email}
// //                   onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
// //                   placeholder="user@example.com"
// //                 />
// //                 <label style={{ fontSize: 13, color: "#6b7280" }}>Role</label>
// //                 <Select
// //                   value={form.role}
// //                   onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
// //                   style={{ color: 'green' }}
// //                   required
// //                 >

// //                   <option value="teacher">Teacher</option>
// //                   <option value="parent">Parent</option>
// //                   <option value="admin">Admin</option>
// //                 </Select>

// //                 <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
// //                   <ModalSubmit type="submit" disabled={adding}>
// //                     {adding ? <><FaSpinner className="spin" /> Adding...</> : "Add"}
// //                   </ModalSubmit>
// //                   <ModalCancel type="button" onClick={() => setShowAddModal(false)}>Cancel</ModalCancel>
// //                 </div>
// //               </form>
// //             </ModalCard>
// //           </ModalOverlay>
// //         )}
// //       </AnimatePresence>

// //       {/* small spinner style */}
// //       <style>{`
// //         .spin { animation: spin 1s linear infinite; display:inline-block; margin-right:6px; }
// //         @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
// //       `}</style>
// //     </Page>
// //   );
// // };

// // /* --------------------------- Modal styled components --------------------------- */

// // const ModalOverlay = styled(motion.div)`
// //   position:fixed;
// //   inset:0;
// //   display:flex;
// //   align-items:center;
// //   justify-content:center;
// //   background: rgba(2,6,23,0.45);
// //   z-index:3000;
// // `;
// // //${({ theme }) => theme.card}
// // const ModalCard = styled.div`
// //   width:420px;
// //   max-width:94%;
// //   background:white;
// //   color:${({ theme }) => theme.text};
// //   padding:18px;
// //   border-radius:12px;
// //   box-shadow:0 20px 60px rgba(2,6,23,0.18);
// // `;

// // const ModalInput = styled.input`
// //   width:100%;
// //   padding:10px 12px;
// //   margin-top:6px;
// //   border-radius:8px;
// //   border:1px solid rgba(0,0,0,0.06);
// //   background:transparent;
// //   color:${({ theme }) => theme.text};
// //   box-sizing:border-box;
// // `;

// // const ModalSubmit = styled.button`
// //   flex:1;
// //   background: linear-gradient(90deg,#2563eb,#06b6d4);
// //   color:white;
// //   border:none;
// //   padding:10px 12px;
// //   font-weight:800;
// //   border-radius:10px;
// //   cursor:pointer;
// // `;

// // // const ModalCancel = styled.button`
// // //   flex:1;
// // //   background: red;
// // //   border:1px solid rgba(0,0,0,0.06);
// // //   padding:10px 12px;
// // //   border-radius:10px;
// // //   cursor:pointer;

// // // `;



// // const ModalCancel = styled.button`
// //   flex: 1;
// //   background: red;
// //   border: 1px solid rgba(0, 0, 0, 0.06);
// //   padding: 10px 12px;
// //   border-radius: 10px;
// //   cursor: pointer;
// //   transition: background 0.2s ease, transform 0.1s ease;

// //   &:hover {
// //     background: #e60000;        // darker red
// //     // or use: background: #ff1a1a; for a brighter red
// //   }

// //   &:active {
// //     transform: scale(0.98);     // optional slight press effect
// //   }
// // `;

// // export default Whitelist;






// import React, { useState, useEffect, useMemo, useContext } from "react";
// import styled, { keyframes, css } from "styled-components";
// import { motion, AnimatePresence } from "framer-motion";
// import api from "../../api/api";
// import { FaPlus, FaTrash, FaSearch, FaSpinner, FaTimes, FaUser, FaEnvelope, FaPhone, FaShieldAlt, FaCalendarAlt, FaCheckCircle, FaClock } from "react-icons/fa";
// import Swal from "sweetalert2";
// import "sweetalert2/dist/sweetalert2.min.css";
// import { AuthContext } from "../Auth/AuthContext.jsx";

// /* ─────────────────────────────────────────
//    KEYFRAMES
// ───────────────────────────────────────── */
// const spin = keyframes`to { transform: rotate(360deg); }`;
// const shimmer = keyframes`
//   0% { background-position: -200% 0; }
//   100% { background-position: 200% 0; }
// `;
// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(12px); }
//   to   { opacity: 1; transform: translateY(0); }
// `;

// /* ─────────────────────────────────────────
//    LAYOUT
// ───────────────────────────────────────── */
// const Page = styled.div`
//   padding: 24px;
//   min-height: 100vh;
//   background: ${({ theme }) => theme.bg || theme.background};
//   color: ${({ theme }) => theme.text};
//   box-sizing: border-box;

//   @media (max-width: 600px) {
//     padding: 16px 12px;
//   }
// `;

// const TopBar = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: flex-start;
//   gap: 14px;
//   flex-wrap: wrap;
//   margin-bottom: 20px;
// `;

// const TitleGroup = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 4px;
// `;

// const Title = styled.h2`
//   margin: 0;
//   font-size: 1.55rem;
//   font-weight: 800;
//   letter-spacing: -0.5px;
// `;

// const Subtitle = styled.p`
//   margin: 0;
//   font-size: 0.82rem;
//   color: ${({ theme }) => theme.muted || "#8b96a6"};
// `;

// /* ─────────────────────────────────────────
//    STAT PILLS ROW
// ───────────────────────────────────────── */
// const StatsRow = styled.div`
//   display: flex;
//   gap: 10px;
//   flex-wrap: wrap;
//   margin-bottom: 18px;
// `;

// const StatPill = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   background: ${({ theme }) => theme.card || theme.surface};
//   border-radius: 12px;
//   padding: 10px 16px;
//   box-shadow: 0 2px 12px rgba(0,0,0,0.06);
//   flex: 1;
//   min-width: 120px;
// `;

// const StatDot = styled.span`
//   width: 10px;
//   height: 10px;
//   border-radius: 50%;
//   background: ${({ color }) => color};
//   flex-shrink: 0;
// `;

// const StatLabel = styled.span`
//   font-size: 0.78rem;
//   color: ${({ theme }) => theme.muted || "#8b96a6"};
//   text-transform: capitalize;
// `;

// const StatCount = styled.span`
//   font-size: 1.05rem;
//   font-weight: 800;
//   margin-left: auto;
// `;

// /* ─────────────────────────────────────────
//    CONTROLS BAR
// ───────────────────────────────────────── */
// const ControlsBar = styled.div`
//   display: flex;
//   gap: 10px;
//   align-items: center;
//   flex-wrap: wrap;
//   margin-bottom: 16px;
// `;

// const SearchBox = styled.label`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   background: ${({ theme }) => theme.card || theme.surface};
//   padding: 8px 12px;
//   border-radius: 10px;
//   flex: 1;
//   min-width: 180px;
//   max-width: 320px;
//   box-shadow: 0 2px 8px rgba(0,0,0,0.04);
//   cursor: text;
// `;

// const SearchInput = styled.input`
//   border: none;
//   outline: none;
//   background: transparent;
//   width: 100%;
//   color: ${({ theme }) => theme.text};
//   font-size: 0.9rem;
//   &::placeholder { color: #9aa3b2; }
// `;

// const SelectBox = styled.select`
//   border: none;
//   background: ${({ theme }) => theme.card || theme.surface};
//   color: ${({ theme }) => theme.text};
//   padding: 8px 12px;
//   border-radius: 10px;
//   outline: none;
//   font-size: 0.88rem;
//   box-shadow: 0 2px 8px rgba(0,0,0,0.04);
//   cursor: pointer;
// `;

// const AddButton = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   background: linear-gradient(135deg, #2563eb 0%, #06b6d4 100%);
//   color: white;
//   border: none;
//   padding: 9px 16px;
//   border-radius: 10px;
//   cursor: pointer;
//   font-weight: 700;
//   font-size: 0.88rem;
//   white-space: nowrap;
//   box-shadow: 0 4px 16px rgba(37,99,235,0.28);
//   transition: transform 0.12s ease, box-shadow 0.12s ease;
//   margin-left: auto;

//   &:hover {
//     transform: translateY(-2px);
//     box-shadow: 0 8px 24px rgba(37,99,235,0.35);
//   }

//   @media (max-width: 600px) {
//     width: 100%;
//     justify-content: center;
//     margin-left: 0;
//   }
// `;

// /* ─────────────────────────────────────────
//    TABLE (desktop)
// ───────────────────────────────────────── */
// const TableCard = styled.div`
//   background: ${({ theme }) => theme.card || theme.surface};
//   border-radius: 16px;
//   overflow: hidden;
//   box-shadow: 0 4px 24px rgba(0,0,0,0.06);
// `;

// const TableWrap = styled.div`
//   overflow-x: auto;
//   -webkit-overflow-scrolling: touch;

//   @media (max-width: 700px) {
//     display: none;
//   }
// `;

// const Table = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   min-width: 580px;
// `;

// const Th = styled.th`
//   text-align: left;
//   padding: 13px 16px;
//   font-size: 0.78rem;
//   font-weight: 700;
//   text-transform: uppercase;
//   letter-spacing: 0.06em;
//   color: ${({ theme }) => theme.muted || "#8b96a6"};
//   border-bottom: 1px solid rgba(0,0,0,0.06);
//   white-space: nowrap;
// `;

// const Tr = styled.tr`
//   transition: background 0.15s ease;
//   &:hover { background: rgba(37,99,235,0.04); }
// `;

// const Td = styled.td`
//   padding: 13px 16px;
//   border-bottom: 1px solid rgba(0,0,0,0.04);
//   vertical-align: middle;
//   font-size: 0.92rem;

//   &:last-child { border-right: none; }
// `;

// /* ─────────────────────────────────────────
//    MOBILE CARD LIST
// ───────────────────────────────────────── */
// const MobileList = styled.div`
//   display: none;
//   flex-direction: column;
//   gap: 10px;
//   padding: 12px;

//   @media (max-width: 700px) {
//     display: flex;
//   }
// `;

// const MobileCard = styled(motion.div)`
//   background: ${({ theme }) => theme.bg || theme.background};
//   border-radius: 12px;
//   padding: 14px;
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
//   animation: ${fadeUp} 0.3s ease both;
// `;

// const MobileCardRow = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 10px;
// `;

// const MobileEmail = styled.button`
//   font-weight: 700;
//   font-size: 0.93rem;
//   color: ${({ theme }) => theme.text};
//   background: none;
//   border: none;
//   padding: 0;
//   cursor: pointer;
//   text-align: left;
//   word-break: break-all;
//   text-decoration: underline;
//   text-decoration-color: rgba(37,99,235,0.3);
//   text-underline-offset: 3px;

//   &:hover { color: #2563eb; }
// `;

// const MobileCardMeta = styled.div`
//   display: flex;
//   gap: 8px;
//   align-items: center;
//   flex-wrap: wrap;
// `;

// const MobileDateText = styled.span`
//   font-size: 0.78rem;
//   color: ${({ theme }) => theme.muted || "#8b96a6"};
//   display: flex;
//   align-items: center;
//   gap: 4px;
// `;

// const MobileActions = styled.div`
//   display: flex;
//   gap: 8px;
//   justify-content: flex-end;
// `;

// /* ─────────────────────────────────────────
//    SHARED CELL ELEMENTS
// ───────────────────────────────────────── */
// const EmailBtn = styled.button`
//   font-weight: 700;
//   color: ${({ theme }) => theme.text};
//   background: none;
//   border: none;
//   padding: 0;
//   cursor: pointer;
//   font-size: 0.92rem;
//   text-decoration: underline;
//   text-decoration-color: rgba(37,99,235,0.3);
//   text-underline-offset: 3px;
//   text-align: left;

//   &:hover { color: #2563eb; }
// `;

// const UsedTag = styled.span`
//   display: inline-flex;
//   align-items: center;
//   gap: 4px;
//   font-size: 0.72rem;
//   color: ${({ used }) => used ? "#10b981" : "#f59e0b"};
//   font-weight: 600;
//   margin-top: 3px;
// `;

// const roleColors = {
//   admin: "linear-gradient(135deg,#fb923c,#ef4444)",
//   teacher: "linear-gradient(135deg,#06b6d4,#0ea5a3)",
//   parent: "linear-gradient(135deg,#60a5fa,#7c3aed)",
//   student: "linear-gradient(135deg,#34d399,#10b981)",
// };

// const roleAccents = {
//   admin: "#ef4444",
//   teacher: "#06b6d4",
//   parent: "#7c3aed",
//   student: "#10b981",
// };

// const RoleBadge = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   padding: 5px 11px;
//   border-radius: 999px;
//   color: white;
//   font-weight: 700;
//   font-size: 0.78rem;
//   text-transform: capitalize;
//   background: ${({ role }) => roleColors[role] || roleColors.student};
//   border: none;
//   cursor: pointer;
//   transition: transform 0.1s ease, box-shadow 0.1s ease;

//   &:hover {
//     transform: scale(1.06);
//     box-shadow: 0 4px 12px rgba(0,0,0,0.18);
//   }
// `;

// const DeleteBtn = styled.button`
//   background: rgba(239,68,68,0.08);
//   border: none;
//   cursor: pointer;
//   padding: 8px 10px;
//   border-radius: 8px;
//   display: inline-flex;
//   align-items: center;
//   color: #ef4444;
//   transition: background 0.15s ease, transform 0.1s ease;

//   &:hover {
//     background: rgba(239,68,68,0.16);
//     transform: scale(1.08);
//   }
// `;

// /* ─────────────────────────────────────────
//    FOOTER / PAGINATION
// ───────────────────────────────────────── */
// const TableFooter = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   padding: 12px 16px;
//   gap: 12px;
//   flex-wrap: wrap;
// `;

// const FooterInfo = styled.div`
//   font-size: 0.83rem;
//   color: ${({ theme }) => theme.muted || "#8b96a6"};

//   strong { color: ${({ theme }) => theme.text}; }
// `;

// const Pagination = styled.div`
//   display: flex;
//   gap: 4px;
//   align-items: center;
//   flex-wrap: wrap;
// `;

// const PageBtn = styled.button`
//   min-width: 34px;
//   height: 34px;
//   padding: 0 8px;
//   border-radius: 8px;
//   border: none;
//   cursor: pointer;
//   font-weight: 700;
//   font-size: 0.85rem;
//   transition: all 0.15s ease;
//   background: ${({ $active, theme }) => $active ? (theme.primary || "#2563eb") : "transparent"};
//   color: ${({ $active }) => $active ? "white" : "inherit"};

//   &:hover:not(:disabled) {
//     background: ${({ $active, theme }) => $active ? (theme.primary || "#2563eb") : "rgba(37,99,235,0.08)"};
//   }

//   &:disabled { opacity: 0.35; cursor: not-allowed; }
// `;

// /* ─────────────────────────────────────────
//    LOADING / EMPTY
// ───────────────────────────────────────── */
// const SpinIcon = styled(FaSpinner)`
//   animation: ${spin} 0.9s linear infinite;
// `;

// const CenteredMsg = styled.div`
//   padding: 48px 24px;
//   text-align: center;
//   color: ${({ theme }) => theme.muted || "#8b96a6"};
//   font-size: 0.95rem;
// `;

// /* ─────────────────────────────────────────
//    ADD MODAL
// ───────────────────────────────────────── */
// const Overlay = styled(motion.div)`
//   position: fixed;
//   inset: 0;
//   background: rgba(2,6,23,0.55);
//   backdrop-filter: blur(4px);
//   z-index: 3000;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 16px;
// `;

// const ModalCard = styled(motion.div)`
//   width: 100%;
//   max-width: 420px;
//   background: ${({ theme }) => theme.card || theme.surface || "white"};
//   color: ${({ theme }) => theme.text};
//   padding: 28px;
//   border-radius: 20px;
//   box-shadow: 0 24px 60px rgba(2,6,23,0.22);
//   position: relative;
// `;

// const ModalTitle = styled.h3`
//   margin: 0 0 20px;
//   font-size: 1.15rem;
//   font-weight: 800;
// `;

// const ModalClose = styled.button`
//   position: absolute;
//   top: 16px;
//   right: 16px;
//   background: rgba(0,0,0,0.06);
//   border: none;
//   border-radius: 8px;
//   width: 32px;
//   height: 32px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.15s;
//   &:hover { background: rgba(0,0,0,0.12); }
// `;

// const ModalLabel = styled.label`
//   display: block;
//   font-size: 0.78rem;
//   font-weight: 600;
//   color: ${({ theme }) => theme.muted || "#8b96a6"};
//   text-transform: uppercase;
//   letter-spacing: 0.06em;
//   margin-bottom: 6px;
// `;

// const ModalInput = styled.input`
//   width: 100%;
//   padding: 11px 13px;
//   border-radius: 10px;
//   border: 1.5px solid rgba(0,0,0,0.1);
//   background: ${({ theme }) => theme.backgroundAlt || "rgba(0,0,0,0.03)"};
//   color: ${({ theme }) => theme.text};
//   font-size: 0.92rem;
//   box-sizing: border-box;
//   outline: none;
//   transition: border-color 0.15s;
//   margin-bottom: 14px;

//   &:focus { border-color: #2563eb; }
// `;

// const ModalSelect = styled.select`
//   width: 100%;
//   padding: 11px 13px;
//   border-radius: 10px;
//   border: 1.5px solid rgba(0,0,0,0.1);
//   background: ${({ theme }) => theme.backgroundAlt || "rgba(0,0,0,0.03)"};
//   color: ${({ theme }) => theme.text};
//   font-size: 0.92rem;
//   outline: none;
//   box-sizing: border-box;
//   transition: border-color 0.15s;
//   margin-bottom: 18px;
//   cursor: pointer;

//   &:focus { border-color: #2563eb; }
// `;

// const ModalBtnRow = styled.div`
//   display: flex;
//   gap: 10px;
// `;

// const ModalSubmit = styled.button`
//   flex: 1;
//   background: linear-gradient(135deg, #2563eb, #06b6d4);
//   color: white;
//   border: none;
//   padding: 11px;
//   font-weight: 700;
//   border-radius: 10px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 7px;
//   transition: opacity 0.15s;

//   &:disabled { opacity: 0.65; cursor: not-allowed; }
// `;

// const ModalCancel = styled.button`
//   flex: 1;
//   background: rgba(239,68,68,0.1);
//   color: #ef4444;
//   border: none;
//   padding: 11px;
//   font-weight: 700;
//   border-radius: 10px;
//   cursor: pointer;
//   transition: background 0.15s;

//   &:hover { background: rgba(239,68,68,0.18); }
// `;

// /* ─────────────────────────────────────────
//    USER PROFILE DRAWER
// ───────────────────────────────────────── */
// const Drawer = styled(motion.div)`
//   position: fixed;
//   top: 0;
//   right: 0;
//   height: 100%;
//   width: 360px;
//   max-width: 94vw;
//   background: ${({ theme }) => theme.card || theme.surface || "white"};
//   color: ${({ theme }) => theme.text};
//   z-index: 4000;
//   box-shadow: -8px 0 48px rgba(2,6,23,0.18);
//   display: flex;
//   flex-direction: column;
//   overflow-y: auto;
// `;

// const DrawerHeader = styled.div`
//   padding: 24px 24px 0;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
// `;

// const DrawerCloseBtn = styled.button`
//   background: rgba(0,0,0,0.06);
//   border: none;
//   border-radius: 9px;
//   width: 34px;
//   height: 34px;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: ${({ theme }) => theme.text};
//   &:hover { background: rgba(0,0,0,0.12); }
// `;

// const DrawerBanner = styled.div`
//   margin: 20px 24px 0;
//   border-radius: 14px;
//   height: 80px;
//   background: ${({ role }) => roleColors[role] || roleColors.student};
//   position: relative;
// `;

// const AvatarCircle = styled.div`
//   position: absolute;
//   bottom: -28px;
//   left: 24px;
//   width: 56px;
//   height: 56px;
//   border-radius: 50%;
//   background: ${({ role }) => roleColors[role] || roleColors.student};
//   border: 3px solid ${({ theme }) => theme.card || theme.surface || "white"};
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 1.3rem;
//   color: white;
//   font-weight: 800;
//   overflow: hidden;

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//   }
// `;

// const DrawerBody = styled.div`
//   padding: 44px 24px 24px;
//   flex: 1;
// `;

// const ProfileName = styled.h3`
//   margin: 0 0 4px;
//   font-size: 1.2rem;
//   font-weight: 800;
// `;

// const ProfileRole = styled.span`
//   display: inline-block;
//   padding: 4px 10px;
//   border-radius: 999px;
//   font-size: 0.75rem;
//   font-weight: 700;
//   color: white;
//   background: ${({ role }) => roleColors[role] || roleColors.student};
//   text-transform: capitalize;
//   margin-bottom: 20px;
// `;

// const InfoGrid = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 13px;
// `;

// const InfoRow = styled.div`
//   display: flex;
//   align-items: flex-start;
//   gap: 12px;
//   padding: 12px;
//   background: ${({ theme }) => theme.bg || theme.background};
//   border-radius: 10px;
// `;

// const InfoIcon = styled.div`
//   width: 34px;
//   height: 34px;
//   border-radius: 9px;
//   background: ${({ color }) => color}22;
//   color: ${({ color }) => color};
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-shrink: 0;
//   font-size: 0.9rem;
// `;

// const InfoContent = styled.div``;

// const InfoTitle = styled.div`
//   font-size: 0.72rem;
//   font-weight: 600;
//   text-transform: uppercase;
//   letter-spacing: 0.06em;
//   color: ${({ theme }) => theme.muted || "#8b96a6"};
//   margin-bottom: 2px;
// `;

// const InfoValue = styled.div`
//   font-size: 0.9rem;
//   font-weight: 600;
//   word-break: break-all;
// `;

// const StatusBadge = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   padding: 6px 12px;
//   border-radius: 999px;
//   font-size: 0.78rem;
//   font-weight: 700;
//   background: ${({ registered }) => registered ? "rgba(16,185,129,0.12)" : "rgba(245,158,11,0.12)"};
//   color: ${({ registered }) => registered ? "#10b981" : "#f59e0b"};
//   margin-top: 20px;
// `;

// const NotRegisteredNote = styled.div`
//   margin-top: 16px;
//   padding: 12px;
//   border-radius: 10px;
//   background: rgba(245,158,11,0.08);
//   border-left: 3px solid #f59e0b;
//   font-size: 0.82rem;
//   color: ${({ theme }) => theme.muted || "#8b96a6"};
//   line-height: 1.5;
// `;

// /* ─────────────────────────────────────────
//    COMPONENT
// ───────────────────────────────────────── */
// const rolesList = ["all", "teacher", "parent", "admin"];

// const Whitelist = () => {
//   const { token, user } = useContext(AuthContext);
//   const [whitelist, setWhitelist] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // UI state
//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState("");
//   const [roleFilter, setRoleFilter] = useState("all");
//   const [pageSize, setPageSize] = useState(8);
//   const [page, setPage] = useState(1);

//   // Add modal
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [form, setForm] = useState({ email: "", role: "teacher" });
//   const [adding, setAdding] = useState(false);

//   // User profile drawer
//   const [drawerItem, setDrawerItem] = useState(null); // whitelist item
//   const [drawerUser, setDrawerUser] = useState(null); // registered user data
//   const [drawerLoading, setDrawerLoading] = useState(false);

//   /* ── fetch whitelist ── */
//   const fetchWhitelist = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("api/admin/whitelist", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setWhitelist(res.data || []);
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Load failed",
//         text: err?.response?.data?.message || "Could not fetch whitelist",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { fetchWhitelist(); }, []); // eslint-disable-line

//   /* ── debounce search ── */
//   useEffect(() => {
//     const t = setTimeout(() => setDebouncedSearch(search.trim()), 320);
//     return () => clearTimeout(t);
//   }, [search]);

//   /* ── filtered list ── */
//   const filtered = useMemo(() => {
//     let arr = [...whitelist];
//     if (roleFilter !== "all") arr = arr.filter(i => i.role?.toLowerCase() === roleFilter);
//     if (debouncedSearch) {
//       const q = debouncedSearch.toLowerCase();
//       arr = arr.filter(i =>
//         i.email?.toLowerCase().includes(q) ||
//         i.role?.toLowerCase().includes(q)
//       );
//     }
//     return arr;
//   }, [whitelist, roleFilter, debouncedSearch]);

//   /* ── pagination ── */
//   const totalItems = filtered.length;
//   const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
//   useEffect(() => {
//     if (page > totalPages) setPage(1);
//   }, [pageSize, totalPages]); // eslint-disable-line

//   const pageItems = useMemo(() => {
//     const start = (page - 1) * pageSize;
//     return filtered.slice(start, start + pageSize);
//   }, [filtered, page, pageSize]);

//   /* ── role counts ── */
//   const roleCounts = useMemo(() => {
//     const c = { all: whitelist.length };
//     whitelist.forEach(w => {
//       const r = w.role?.toLowerCase() || "student";
//       c[r] = (c[r] || 0) + 1;
//     });
//     return c;
//   }, [whitelist]);

//   /* ── add ── */
//   const handleAdd = async (e) => {
//     e?.preventDefault();
//     setAdding(true);
//     try {
//       await api.post(
//         "api/admin/whitelist",
//         { email: form.email, role: form.role },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setForm({ email: "", role: "teacher" });
//       setShowAddModal(false);
//       await fetchWhitelist();
//       Swal.fire({ icon: "success", title: "Added", text: "Email added to whitelist." });
//     } catch (err) {
//       Swal.fire({ icon: "error", title: "Add failed", text: err?.response?.data?.message || "Could not add email." });
//     } finally {
//       setAdding(false);
//     }
//   };

//   /* ── delete ── */
//   const handleDelete = async (email) => {
//     const result = await Swal.fire({
//       title: "Remove this email?",
//       text: "This action cannot be undone.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#d33",
//       cancelButtonColor: "#3085d6",
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (!result.isConfirmed) return;
//     try {
//       await api.delete(`api/admin/whitelist/${email}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       Swal.fire("Deleted!", "Email removed from whitelist.", "success");
//       setDrawerItem(null);
//       fetchWhitelist();
//     } catch {
//       Swal.fire("Error", "Failed to delete email.", "error");
//     }
//   };

//   /* ── open profile drawer ── */
//   // const openDrawer = async (item) => {
//   //   setDrawerItem(item);
//   //   setDrawerUser(null);

//   //   if (!item.used) return; // not registered yet, nothing to fetch

//   //   setDrawerLoading(true);
//   //   try {
//   //     // Fetch the registered user by email
//   //     const res = await api.get(`api/admin/users/by-email/${encodeURIComponent(item.email)}`, {
//   //       headers: { Authorization: `Bearer ${token}` },
//   //     });
//   //     setDrawerUser(res.data?.user || res.data || null);
//   //   } catch {
//   //     setDrawerUser(null);
//   //   } finally {
//   //     setDrawerLoading(false);
//   //   }
//   // };



//   // Replace the openDrawer function and the DrawerBody JSX section

//   /* ── open profile drawer ── */
//   const openDrawer = async (item) => {
//     setDrawerItem(item);
//     setDrawerUser(null);

//     if (!item.used) return; // not registered yet, nothing to fetch

//     setDrawerLoading(true);
//     try {
//       const res = await api.get(`api/admin/users/by-email/${encodeURIComponent(item.email)}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setDrawerUser(res.data?.user || res.data || null);
//     } catch (err) {
//       console.error("Failed to fetch user profile:", err);
//       setDrawerUser(null);
//     } finally {
//       setDrawerLoading(false);
//     }
//   };

//   /* ─────────────────────────────── RENDER ─────────────────────────────── */
//   return (
//     <Page>
//       {/* TOP BAR */}
//       <TopBar>
//         <TitleGroup>
//           <Title>Whitelist Management</Title>
//           <Subtitle>{whitelist.length} authorised emails · {filtered.length} shown</Subtitle>
//         </TitleGroup>
//         <AddButton onClick={() => setShowAddModal(true)}>
//           <FaPlus /> Add Email
//         </AddButton>
//       </TopBar>

//       {/* STAT PILLS */}
//       <StatsRow>
//         {[
//           { label: "All", color: "#6366f1", count: roleCounts.all || 0 },
//           { label: "Teacher", color: "#06b6d4", count: roleCounts.teacher || 0 },
//           { label: "Parent", color: "#7c3aed", count: roleCounts.parent || 0 },
//           { label: "Admin", color: "#ef4444", count: roleCounts.admin || 0 },
//         ].map(s => (
//           <StatPill key={s.label}>
//             <StatDot color={s.color} />
//             <StatLabel>{s.label}</StatLabel>
//             <StatCount>{s.count}</StatCount>
//           </StatPill>
//         ))}
//       </StatsRow>

//       {/* CONTROLS */}
//       <ControlsBar>
//         <SearchBox>
//           <FaSearch style={{ opacity: 0.5, flexShrink: 0 }} />
//           <SearchInput
//             placeholder="Search email or role…"
//             value={search}
//             onChange={e => { setSearch(e.target.value); setPage(1); }}
//           />
//         </SearchBox>

//         <SelectBox
//           value={roleFilter}
//           onChange={e => { setRoleFilter(e.target.value); setPage(1); }}
//         >
//           {rolesList.map(r => (
//             <option key={r} value={r}>
//               {r === "all" ? `All (${whitelist.length})` : `${r} (${roleCounts[r] || 0})`}
//             </option>
//           ))}
//         </SelectBox>

//         <SelectBox
//           value={pageSize}
//           onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}
//         >
//           {[5, 8, 12, 20].map(n => <option key={n} value={n}>{n} / page</option>)}
//         </SelectBox>
//       </ControlsBar>

//       {/* TABLE CARD */}
//       <TableCard>
//         {/* ── Desktop Table ── */}
//         <TableWrap>
//           <Table>
//             <thead>
//               <tr>
//                 <Th>Email</Th>
//                 <Th>Role</Th>
//                 <Th>Date Added</Th>
//                 <Th>Status</Th>
//                 <Th style={{ textAlign: "center" }}>Action</Th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={5}>
//                     <CenteredMsg><SpinIcon /> &nbsp;Loading whitelist…</CenteredMsg>
//                   </td>
//                 </tr>
//               ) : pageItems.length === 0 ? (
//                 <tr>
//                   <td colSpan={5}>
//                     <CenteredMsg>No entries found. Try adjusting your filters.</CenteredMsg>
//                   </td>
//                 </tr>
//               ) : pageItems.map(item => {
//                 const key = `${item.email}-${item.created_at}`;
//                 const isYou = user?.email?.toLowerCase() === item.email?.toLowerCase();
//                 return (
//                   <Tr key={key}>
//                     <Td>
//                       <EmailBtn onClick={() => openDrawer(item)}>
//                         {item.email}
//                       </EmailBtn>
//                       {isYou && <UsedTag><FaUser size={9} /> You</UsedTag>}
//                     </Td>
//                     <Td>
//                       <RoleBadge role={item.role?.toLowerCase()} onClick={() => openDrawer(item)}>
//                         {item.role}
//                       </RoleBadge>
//                     </Td>
//                     <Td style={{ fontSize: "0.85rem", color: "#8b96a6" }}>
//                       {new Date(item.created_at).toLocaleDateString("en-GB", {
//                         day: "2-digit", month: "short", year: "numeric"
//                       })}
//                     </Td>
//                     <Td>
//                       <UsedTag used={item.used}>
//                         {item.used ? <><FaCheckCircle /> Registered</> : <><FaClock /> Pending</>}
//                       </UsedTag>
//                     </Td>
//                     <Td style={{ textAlign: "center" }}>
//                       <DeleteBtn onClick={() => handleDelete(item.email)} title="Remove">
//                         <FaTrash size={13} />
//                       </DeleteBtn>
//                     </Td>
//                   </Tr>
//                 );
//               })}
//             </tbody>
//           </Table>
//         </TableWrap>

//         {/* ── Mobile Card List ── */}
//         <MobileList>
//           {loading ? (
//             <CenteredMsg><SpinIcon /> &nbsp;Loading…</CenteredMsg>
//           ) : pageItems.length === 0 ? (
//             <CenteredMsg>No entries found.</CenteredMsg>
//           ) : pageItems.map(item => {
//             const key = `mob-${item.email}-${item.created_at}`;
//             return (
//               <MobileCard key={key} layout>
//                 <MobileCardRow>
//                   <MobileEmail onClick={() => openDrawer(item)}>
//                     {item.email}
//                   </MobileEmail>
//                   <DeleteBtn onClick={() => handleDelete(item.email)} title="Remove">
//                     <FaTrash size={13} />
//                   </DeleteBtn>
//                 </MobileCardRow>
//                 <MobileCardMeta>
//                   <RoleBadge role={item.role?.toLowerCase()} onClick={() => openDrawer(item)}>
//                     {item.role}
//                   </RoleBadge>
//                   <UsedTag used={item.used}>
//                     {item.used ? <><FaCheckCircle size={9} /> Registered</> : <><FaClock size={9} /> Pending</>}
//                   </UsedTag>
//                   <MobileDateText>
//                     <FaCalendarAlt size={9} />
//                     {new Date(item.created_at).toLocaleDateString("en-GB", {
//                       day: "2-digit", month: "short", year: "numeric"
//                     })}
//                   </MobileDateText>
//                 </MobileCardMeta>
//               </MobileCard>
//             );
//           })}
//         </MobileList>

//         {/* ── Footer / Pagination ── */}
//         <TableFooter>
//           <FooterInfo>
//             Showing <strong>{totalItems === 0 ? 0 : Math.min((page - 1) * pageSize + 1, totalItems)}–{Math.min(page * pageSize, totalItems)}</strong> of <strong>{totalItems}</strong>
//           </FooterInfo>
//           <Pagination>
//             <PageBtn onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</PageBtn>
//             {Array.from({ length: totalPages }, (_, i) => i + 1)
//               .filter(n => {
//                 if (totalPages <= 7) return true;
//                 return n === 1 || n === totalPages || Math.abs(n - page) <= 1;
//               })
//               .reduce((acc, n, idx, arr) => {
//                 if (idx > 0 && n - arr[idx - 1] > 1) acc.push("…");
//                 acc.push(n);
//                 return acc;
//               }, [])
//               .map((n, i) =>
//                 n === "…"
//                   ? <span key={`ellipsis-${i}`} style={{ padding: "0 4px", color: "#8b96a6" }}>…</span>
//                   : <PageBtn key={n} $active={page === n} onClick={() => setPage(n)}>{n}</PageBtn>
//               )
//             }
//             <PageBtn onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</PageBtn>
//           </Pagination>
//         </TableFooter>
//       </TableCard>

//       {/* ════════════════════════════════
//           ADD EMAIL MODAL
//       ════════════════════════════════ */}
//       <AnimatePresence>
//         {showAddModal && (
//           <Overlay
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setShowAddModal(false)}
//           >
//             <ModalCard
//               initial={{ opacity: 0, y: 24, scale: 0.97 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: 16, scale: 0.97 }}
//               transition={{ type: "spring", damping: 22, stiffness: 300 }}
//               onClick={e => e.stopPropagation()}
//             >
//               <ModalClose onClick={() => setShowAddModal(false)}><FaTimes size={13} /></ModalClose>
//               <ModalTitle>Add to Whitelist</ModalTitle>

//               <form onSubmit={handleAdd}>
//                 <ModalLabel>Email Address</ModalLabel>
//                 <ModalInput
//                   type="email"
//                   required
//                   value={form.email}
//                   onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
//                   placeholder="user@example.com"
//                 />

//                 <ModalLabel>Assign Role</ModalLabel>
//                 <ModalSelect
//                   value={form.role}
//                   onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
//                   required
//                 >
//                   <option value="teacher">Teacher</option>
//                   <option value="parent">Parent</option>
//                   <option value="admin">Admin</option>
//                 </ModalSelect>

//                 <ModalBtnRow>
//                   <ModalSubmit type="submit" disabled={adding}>
//                     {adding ? <><SpinIcon /> Adding…</> : "Add Email"}
//                   </ModalSubmit>
//                   <ModalCancel type="button" onClick={() => setShowAddModal(false)}>
//                     Cancel
//                   </ModalCancel>
//                 </ModalBtnRow>
//               </form>
//             </ModalCard>
//           </Overlay>
//         )}
//       </AnimatePresence>

//       {/* ════════════════════════════════
//           USER PROFILE DRAWER
//       ════════════════════════════════ */}
//       <AnimatePresence>
//         {drawerItem && (
//           <>
//             {/* backdrop */}
//             <motion.div
//               key="drawer-backdrop"
//               style={{ position: "fixed", inset: 0, background: "rgba(2,6,23,0.4)", zIndex: 3999 }}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setDrawerItem(null)}
//             />
//             <Drawer
//               key="drawer"
//               initial={{ x: "100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "100%" }}
//               transition={{ type: "spring", damping: 26, stiffness: 280 }}
//             >
//               <DrawerHeader>
//                 <span style={{ fontWeight: 800, fontSize: "1rem" }}>User Profile</span>
//                 <DrawerCloseBtn onClick={() => setDrawerItem(null)}><FaTimes size={13} /></DrawerCloseBtn>
//               </DrawerHeader>

//               {/* coloured banner + avatar */}
//               <DrawerBanner role={drawerItem.role?.toLowerCase()}>
//                 <AvatarCircle role={drawerItem.role?.toLowerCase()}>
//                   {drawerUser?.profile_picture_url
//                     ? <img src={drawerUser.profile_picture_url} alt="avatar" />
//                     : (drawerUser?.first_name?.[0] || drawerItem.email?.[0] || "?").toUpperCase()
//                   }
//                 </AvatarCircle>
//               </DrawerBanner>

//               <DrawerBody>
//                 {drawerLoading ? (
//                   <CenteredMsg><SpinIcon /> &nbsp;Loading profile…</CenteredMsg>
//                 ) : (
//                   <>
//                     <ProfileName>
//                       {drawerUser
//                         ? `${drawerUser.first_name ?? ""} ${drawerUser.last_name ?? ""}`.trim() || drawerItem.email
//                         : "Not yet registered"}
//                     </ProfileName>
//                     <ProfileRole role={drawerItem.role?.toLowerCase()}>
//                       {drawerItem.role}
//                     </ProfileRole>

//                     <InfoGrid>
//                       {/* Email — always shown */}
//                       <InfoRow>
//                         <InfoIcon color="#2563eb"><FaEnvelope size={13} /></InfoIcon>
//                         <InfoContent>
//                           <InfoTitle>Email</InfoTitle>
//                           <InfoValue>{drawerItem.email}</InfoValue>
//                         </InfoContent>
//                       </InfoRow>

//                       {/* Phone — shown always, "None" if missing */}
//                       <InfoRow>
//                         <InfoIcon color="#10b981"><FaPhone size={13} /></InfoIcon>
//                         <InfoContent>
//                           <InfoTitle>Phone</InfoTitle>
//                           <InfoValue>{drawerUser?.phone || "None"}</InfoValue>
//                         </InfoContent>
//                       </InfoRow>

//                       {/* Account Status — shown always, "None" if missing */}
//                       <InfoRow>
//                         <InfoIcon color="#f59e0b"><FaShieldAlt size={13} /></InfoIcon>
//                         <InfoContent>
//                           <InfoTitle>Account Status</InfoTitle>
//                           <InfoValue style={{ textTransform: "capitalize" }}>
//                             {drawerUser?.status || "None"}
//                           </InfoValue>
//                         </InfoContent>
//                       </InfoRow>

//                       {/* Whitelisted On — always shown */}
//                       <InfoRow>
//                         <InfoIcon color="#8b96a6"><FaCalendarAlt size={13} /></InfoIcon>
//                         <InfoContent>
//                           <InfoTitle>Whitelisted On</InfoTitle>
//                           <InfoValue>
//                             {new Date(drawerItem.created_at).toLocaleDateString("en-GB", {
//                               day: "2-digit", month: "long", year: "numeric"
//                             })}
//                           </InfoValue>
//                         </InfoContent>
//                       </InfoRow>

//                       {/* Registered On — shown always, "None" if not registered */}
//                       <InfoRow>
//                         <InfoIcon color="#06b6d4"><FaCheckCircle size={13} /></InfoIcon>
//                         <InfoContent>
//                           <InfoTitle>Registered On</InfoTitle>
//                           <InfoValue>
//                             {drawerUser?.created_at
//                               ? new Date(drawerUser.created_at).toLocaleDateString("en-GB", {
//                                 day: "2-digit", month: "long", year: "numeric"
//                               })
//                               : "None"}
//                           </InfoValue>
//                         </InfoContent>
//                       </InfoRow>
//                     </InfoGrid>

//                     {/* Status badge — based on actual drawerUser presence, not just item.used flag */}
//                     <StatusBadge registered={!!drawerUser}>
//                       {drawerUser
//                         ? <><FaCheckCircle /> Account created</>
//                         : <><FaClock /> Invitation pending</>
//                       }
//                     </StatusBadge>

//                     {!drawerUser && (
//                       <NotRegisteredNote>
//                         This person has been whitelisted but hasn't registered yet. Share the portal link so they can create their account.
//                       </NotRegisteredNote>
//                     )}

//                     {/* Delete button */}
//                     <DeleteBtn
//                       style={{ marginTop: 24, width: "100%", justifyContent: "center", padding: "11px" }}
//                       onClick={() => handleDelete(drawerItem.email)}
//                     >
//                       <FaTrash size={13} style={{ marginRight: 6 }} /> Remove from whitelist
//                     </DeleteBtn>
//                   </>
//                 )}
//               </DrawerBody>
//             </Drawer>
//           </>
//         )}
//       </AnimatePresence>
//     </Page>
//   );
// };

// export default Whitelist;



import React, { useState, useEffect, useMemo, useContext } from "react";
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../api/api";
import {
  FaPlus, FaTrash, FaSearch, FaSpinner, FaTimes,
  FaUser, FaEnvelope, FaPhone, FaShieldAlt,
  FaCalendarAlt, FaCheckCircle, FaClock, FaLock, FaUserSlash
} from "react-icons/fa";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import { AuthContext } from "../Auth/AuthContext.jsx";

/* ─────────────────────────────────────────
   KEYFRAMES
───────────────────────────────────────── */
const spin = keyframes`to { transform: rotate(360deg); }`;
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ─────────────────────────────────────────
   LAYOUT
───────────────────────────────────────── */
const Page = styled.div`
  padding: 24px;
  min-height: 100vh;
  background: ${({ theme }) => theme.bg || theme.background};
  color: ${({ theme }) => theme.text};
  box-sizing: border-box;
  @media (max-width: 600px) { padding: 16px 12px; }
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 20px;
`;

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1.55rem;
  font-weight: 800;
  letter-spacing: -0.5px;
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 0.82rem;
  color: ${({ theme }) => theme.muted || "#8b96a6"};
`;

/* ─────────────────────────────────────────
   STAT PILLS ROW
───────────────────────────────────────── */
const StatsRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 18px;
`;

const StatPill = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.card || theme.surface};
  border-radius: 12px;
  padding: 10px 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  flex: 1;
  min-width: 120px;
`;

const StatDot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ color }) => color};
  flex-shrink: 0;
`;

const StatLabel = styled.span`
  font-size: 0.78rem;
  color: ${({ theme }) => theme.muted || "#8b96a6"};
  text-transform: capitalize;
`;

const StatCount = styled.span`
  font-size: 1.05rem;
  font-weight: 800;
  margin-left: auto;
`;

/* ─────────────────────────────────────────
   CONTROLS BAR
───────────────────────────────────────── */
const ControlsBar = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 16px;
`;

const SearchBox = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.card || theme.surface};
  padding: 8px 12px;
  border-radius: 10px;
  flex: 1;
  min-width: 180px;
  max-width: 320px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  cursor: text;
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
  color: ${({ theme }) => theme.text};
  font-size: 0.9rem;
  &::placeholder { color: #9aa3b2; }
`;

const SelectBox = styled.select`
  border: none;
  background: ${({ theme }) => theme.card || theme.surface};
  color: ${({ theme }) => theme.text};
  padding: 8px 12px;
  border-radius: 10px;
  outline: none;
  font-size: 0.88rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  cursor: pointer;
`;

const AddButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #2563eb 0%, #06b6d4 100%);
  color: white;
  border: none;
  padding: 9px 16px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.88rem;
  white-space: nowrap;
  box-shadow: 0 4px 16px rgba(37,99,235,0.28);
  transition: transform 0.12s ease, box-shadow 0.12s ease;
  margin-left: auto;
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(37,99,235,0.35);
  }
  @media (max-width: 600px) {
    width: 100%;
    justify-content: center;
    margin-left: 0;
  }
`;

/* ─────────────────────────────────────────
   TABLE (desktop)
───────────────────────────────────────── */
const TableCard = styled.div`
  background: ${({ theme }) => theme.card || theme.surface};
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0,0,0,0.06);
`;

const TableWrap = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  @media (max-width: 700px) { display: none; }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 580px;
`;

const Th = styled.th`
  text-align: left;
  padding: 13px 16px;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.muted || "#8b96a6"};
  border-bottom: 1px solid rgba(0,0,0,0.06);
  white-space: nowrap;
`;

const Tr = styled.tr`
  transition: background 0.15s ease;
  &:hover { background: rgba(37,99,235,0.04); }
`;

const Td = styled.td`
  padding: 13px 16px;
  border-bottom: 1px solid rgba(0,0,0,0.04);
  vertical-align: middle;
  font-size: 0.92rem;
  &:last-child { border-right: none; }
`;

/* ─────────────────────────────────────────
   MOBILE CARD LIST
───────────────────────────────────────── */
const MobileList = styled.div`
  display: none;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  @media (max-width: 700px) { display: flex; }
`;

const MobileCard = styled(motion.div)`
  background: ${({ theme }) => theme.bg || theme.background};
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  animation: ${fadeUp} 0.3s ease both;
`;

const MobileCardRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const MobileEmail = styled.button`
  font-weight: 700;
  font-size: 0.93rem;
  color: ${({ theme }) => theme.text};
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  text-align: left;
  word-break: break-all;
  text-decoration: underline;
  text-decoration-color: rgba(37,99,235,0.3);
  text-underline-offset: 3px;
  &:hover { color: #2563eb; }
`;

const MobileCardMeta = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
`;

const MobileDateText = styled.span`
  font-size: 0.78rem;
  color: ${({ theme }) => theme.muted || "#8b96a6"};
  display: flex;
  align-items: center;
  gap: 4px;
`;

/* ─────────────────────────────────────────
   SHARED CELL ELEMENTS
───────────────────────────────────────── */
const EmailBtn = styled.button`
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  font-size: 0.92rem;
  text-decoration: underline;
  text-decoration-color: rgba(37,99,235,0.3);
  text-underline-offset: 3px;
  text-align: left;
  &:hover { color: #2563eb; }
`;

const UsedTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.72rem;
  color: ${({ used }) => used ? "#10b981" : "#f59e0b"};
  font-weight: 600;
  margin-top: 3px;
`;

const roleColors = {
  admin: "linear-gradient(135deg,#fb923c,#ef4444)",
  teacher: "linear-gradient(135deg,#06b6d4,#0ea5a3)",
  parent: "linear-gradient(135deg,#60a5fa,#7c3aed)",
  student: "linear-gradient(135deg,#34d399,#10b981)",
};

const RoleBadge = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 999px;
  color: white;
  font-weight: 700;
  font-size: 0.78rem;
  text-transform: capitalize;
  background: ${({ role }) => roleColors[role] || roleColors.student};
  border: none;
  cursor: pointer;
  transition: transform 0.1s ease, box-shadow 0.1s ease;
  &:hover {
    transform: scale(1.06);
    box-shadow: 0 4px 12px rgba(0,0,0,0.18);
  }
`;

const DeleteBtn = styled.button`
  background: rgba(239,68,68,0.08);
  border: none;
  cursor: pointer;
  padding: 8px 10px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  color: #ef4444;
  transition: background 0.15s ease, transform 0.1s ease;
  &:hover {
    background: rgba(239,68,68,0.16);
    transform: scale(1.08);
  }
`;

/* ─────────────────────────────────────────
   FOOTER / PAGINATION
───────────────────────────────────────── */
const TableFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  gap: 12px;
  flex-wrap: wrap;
`;

const FooterInfo = styled.div`
  font-size: 0.83rem;
  color: ${({ theme }) => theme.muted || "#8b96a6"};
  strong { color: ${({ theme }) => theme.text}; }
`;

const Pagination = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  flex-wrap: wrap;
`;

const PageBtn = styled.button`
  min-width: 34px;
  height: 34px;
  padding: 0 8px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.85rem;
  transition: all 0.15s ease;
  background: ${({ $active, theme }) => $active ? (theme.primary || "#2563eb") : "transparent"};
  color: ${({ $active }) => $active ? "white" : "inherit"};
  &:hover:not(:disabled) {
    background: ${({ $active, theme }) => $active ? (theme.primary || "#2563eb") : "rgba(37,99,235,0.08)"};
  }
  &:disabled { opacity: 0.35; cursor: not-allowed; }
`;

/* ─────────────────────────────────────────
   LOADING / EMPTY
───────────────────────────────────────── */
const SpinIcon = styled(FaSpinner)`
  animation: ${spin} 0.9s linear infinite;
`;

const CenteredMsg = styled.div`
  padding: 48px 24px;
  text-align: center;
  color: ${({ theme }) => theme.muted || "#8b96a6"};
  font-size: 0.95rem;
`;

/* ─────────────────────────────────────────
   ADD MODAL
───────────────────────────────────────── */
const Overlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(2,6,23,0.55);
  backdrop-filter: blur(4px);
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const ModalCard = styled(motion.div)`
  width: 100%;
  max-width: 420px;
  background: ${({ theme }) => theme.card || theme.surface || "white"};
  color: ${({ theme }) => theme.text};
  padding: 28px;
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(2,6,23,0.22);
  position: relative;
`;

const ModalTitle = styled.h3`
  margin: 0 0 20px;
  font-size: 1.15rem;
  font-weight: 800;
`;

const ModalClose = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(0,0,0,0.06);
  border: none;
  border-radius: 8px;
  width: 32px;
  height: 32px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.text};
  transition: background 0.15s;
  &:hover { background: rgba(0,0,0,0.12); }
`;

const ModalLabel = styled.label`
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: ${({ theme }) => theme.muted || "#8b96a6"};
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 6px;
`;

const ModalInput = styled.input`
  width: 100%;
  padding: 11px 13px;
  border-radius: 10px;
  border: 1.5px solid rgba(0,0,0,0.1);
  background: ${({ theme }) => theme.backgroundAlt || "rgba(0,0,0,0.03)"};
  color: ${({ theme }) => theme.text};
  font-size: 0.92rem;
  box-sizing: border-box;
  outline: none;
  transition: border-color 0.15s;
  margin-bottom: 14px;
  &:focus { border-color: #2563eb; }
`;

const ModalSelect = styled.select`
  width: 100%;
  padding: 11px 13px;
  border-radius: 10px;
  border: 1.5px solid rgba(0,0,0,0.1);
  background: ${({ theme }) => theme.backgroundAlt || "rgba(0,0,0,0.03)"};
  color: ${({ theme }) => theme.text};
  font-size: 0.92rem;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.15s;
  margin-bottom: 18px;
  cursor: pointer;
  &:focus { border-color: #2563eb; }
`;

const ModalBtnRow = styled.div`
  display: flex;
  gap: 10px;
`;

const ModalSubmit = styled.button`
  flex: 1;
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  color: white;
  border: none;
  padding: 11px;
  font-weight: 700;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  transition: opacity 0.15s;
  &:disabled { opacity: 0.65; cursor: not-allowed; }
`;

const ModalCancel = styled.button`
  flex: 1;
  background: rgba(239,68,68,0.1);
  color: #ef4444;
  border: none;
  padding: 11px;
  font-weight: 700;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s;
  &:hover { background: rgba(239,68,68,0.18); }
`;

/* ─────────────────────────────────────────
   USER PROFILE DRAWER
───────────────────────────────────────── */
const Drawer = styled(motion.div)`
  position: fixed;
  top: 0;
  right: 0;
  height: 100%;
  width: 360px;
  max-width: 94vw;
  background: ${({ theme }) => theme.card || theme.surface || "white"};
  color: ${({ theme }) => theme.text};
  z-index: 4000;
  box-shadow: -8px 0 48px rgba(2,6,23,0.18);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
`;

const DrawerHeader = styled.div`
  padding: 24px 24px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const DrawerCloseBtn = styled.button`
  background: rgba(0,0,0,0.06);
  border: none;
  border-radius: 9px;
  width: 34px;
  height: 34px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.text};
  &:hover { background: rgba(0,0,0,0.12); }
`;

const DrawerBanner = styled.div`
  margin: 20px 24px 0;
  border-radius: 14px;
  height: 80px;
  background: ${({ role }) => roleColors[role] || roleColors.student};
  position: relative;
`;

const AvatarCircle = styled.div`
  position: absolute;
  bottom: -28px;
  left: 24px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${({ role }) => roleColors[role] || roleColors.student};
  border: 3px solid ${({ theme }) => theme.card || theme.surface || "white"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  color: white;
  font-weight: 800;
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
`;

const DrawerBody = styled.div`
  padding: 44px 24px 24px;
  flex: 1;
`;

const ProfileName = styled.h3`
  margin: 0 0 4px;
  font-size: 1.2rem;
  font-weight: 800;
`;

const ProfileRole = styled.span`
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  color: white;
  background: ${({ role }) => roleColors[role] || roleColors.student};
  text-transform: capitalize;
  margin-bottom: 20px;
`;

const InfoGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 13px;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  background: ${({ theme }) => theme.bg || theme.background};
  border-radius: 10px;
`;

const InfoIcon = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: ${({ color }) => color}22;
  color: ${({ color }) => color};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 0.9rem;
`;

const InfoContent = styled.div``;

const InfoTitle = styled.div`
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.muted || "#8b96a6"};
  margin-bottom: 2px;
`;

const InfoValue = styled.div`
  font-size: 0.9rem;
  font-weight: 600;
  word-break: break-all;
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  background: ${({ $registered }) => $registered ? "rgba(16,185,129,0.12)" : "rgba(245,158,11,0.12)"};
  color: ${({ $registered }) => $registered ? "#10b981" : "#f59e0b"};
  margin-top: 20px;
`;

const NotRegisteredNote = styled.div`
  margin-top: 16px;
  padding: 12px;
  border-radius: 10px;
  background: rgba(245,158,11,0.08);
  border-left: 3px solid #f59e0b;
  font-size: 0.82rem;
  color: ${({ theme }) => theme.muted || "#8b96a6"};
  line-height: 1.5;
`;

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
const rolesList = ["all", "teacher", "parent", "admin"];

const Whitelist = () => {
  const { token, user } = useContext(AuthContext);
  const [whitelist, setWhitelist] = useState([]);
  const [loading, setLoading] = useState(true);

  // UI state
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [pageSize, setPageSize] = useState(8);
  const [page, setPage] = useState(1);

  // Add modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState({ email: "", role: "teacher" });
  const [adding, setAdding] = useState(false);

  // Drawer state
  // drawerItem   = the whitelist row that was clicked
  // drawerUser   = the full user record fetched from /users/by-email (null if not yet registered OR fetch failed)
  // drawerFetched = true once we've attempted the fetch (so we know null means "not found", not "not tried yet")
  const [drawerItem, setDrawerItem] = useState(null);
  const [drawerUser, setDrawerUser] = useState(null);
  const [drawerLoading, setDrawerLoading] = useState(false);
  const [drawerFetched, setDrawerFetched] = useState(false);

  /* ── fetch whitelist ── */
  const fetchWhitelist = async () => {
    setLoading(true);
    try {
      const res = await api.get("api/admin/whitelist", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWhitelist(res.data || []);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Load failed",
        text: err?.response?.data?.message || "Could not fetch whitelist",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchWhitelist(); }, []); // eslint-disable-line

  /* ── debounce search ── */
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 320);
    return () => clearTimeout(t);
  }, [search]);

  /* ── filtered list ── */
  const filtered = useMemo(() => {
    let arr = [...whitelist];
    if (roleFilter !== "all") arr = arr.filter(i => i.role?.toLowerCase() === roleFilter);
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      arr = arr.filter(i =>
        i.email?.toLowerCase().includes(q) ||
        i.role?.toLowerCase().includes(q)
      );
    }
    return arr;
  }, [whitelist, roleFilter, debouncedSearch]);

  /* ── pagination ── */
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [pageSize, totalPages]); // eslint-disable-line

  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  /* ── role counts ── */
  const roleCounts = useMemo(() => {
    const c = { all: whitelist.length };
    whitelist.forEach(w => {
      const r = w.role?.toLowerCase() || "student";
      c[r] = (c[r] || 0) + 1;
    });
    return c;
  }, [whitelist]);

  /* ── add ── */
  const handleAdd = async (e) => {
    e?.preventDefault();
    setAdding(true);
    try {
      await api.post(
        "api/admin/whitelist",
        { email: form.email, role: form.role },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setForm({ email: "", role: "teacher" });
      setShowAddModal(false);
      await fetchWhitelist();
      Swal.fire({ icon: "success", title: "Added", text: "Email added to whitelist." });
    } catch (err) {
      Swal.fire({ icon: "error", title: "Add failed", text: err?.response?.data?.message || "Could not add email." });
    } finally {
      setAdding(false);
    }
  };

  /* ── delete ── */
  const handleDelete = async (email) => {
    const result = await Swal.fire({
      title: "Remove this email?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });
    if (!result.isConfirmed) return;
    try {
      await api.delete(`api/admin/whitelist/${email}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      Swal.fire("Deleted!", "Email removed from whitelist.", "success");
      setDrawerItem(null);
      fetchWhitelist();
    } catch {
      Swal.fire("Error", "Failed to delete email.", "error");
    }
  };


  // const handleStatusChange = async (email, status) => {
  //   try {
  // await api.patch(
  //   `api/users/status/${email}`,
  //       { status },
  //       { headers: { Authorization: `Bearer ${token}` } }
  //     );

  //     Swal.fire({
  //       icon: "success",
  //       title: "Updated",
  //       text: `User set to ${status}`,
  //       timer: 1200,
  //       showConfirmButton: false,
  //     });

  //     fetchWhitelist(); // refresh table
  //   } catch (err) {
  //     Swal.fire({
  //       icon: "error",
  //       title: "Failed",
  //       text: err?.response?.data?.message || "Could not update status",
  //     });
  //   }
  // };



  const handleStatusChange = async (email, status) => {
    try {
      await api.patch(
        `api/users/status/${email}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // ✅ UPDATE UI IMMEDIATELY (important fix)
      setWhitelist(prev =>
        prev.map(user =>
          user.email === email
            ? { ...user, status }
            : user
        )
      );

      Swal.fire({
        icon: "success",
        title: "Updated",
        text: `User set to ${status}`,
        timer: 1200,
        showConfirmButton: false,
      });

    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: err?.response?.data?.message || "Could not update status",
      });
    }
  };
  /* ── open profile drawer ────────────────────────────────────────────────
   *
   *  Logic:
   *  • Always open the drawer immediately so the user sees feedback.
   *  • Only call the users API when item.used === true (whitelist flag says
   *    this email already completed registration).
   *  • Track drawerFetched so we can distinguish "fetch returned nothing"
   *    from "we haven't tried yet" — avoids false "pending" state.
   *
   ─────────────────────────────────────────────────────────────────────── */
  const openDrawer = async (item) => {
    // Reset drawer state first
    setDrawerItem(item);
    setDrawerUser(null);
    setDrawerFetched(false);

    // If whitelist says not registered yet — no need to fetch
    if (!item.used) {
      setDrawerFetched(true); // mark as "resolved" so we render immediately
      return;
    }

    // item.used === true → fetch full user profile
    setDrawerLoading(true);
    try {
      const res = await api.get(
        `api/users/by-email/${encodeURIComponent(item.email)}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Support both { user: {...} } and a flat object response
      const userData = res.data?.user ?? res.data ?? null;
      setDrawerUser(userData);
    } catch (err) {
      // Log for debugging but don't block the drawer
      console.error("Failed to fetch user profile:", err?.response?.status, err?.response?.data);
      setDrawerUser(null);
    } finally {
      setDrawerLoading(false);
      setDrawerFetched(true);
    }
  };

  /* ─────────────────────────────── RENDER ─────────────────────────────── */

  // Derived: is this person truly registered?
  // We trust item.used as the ground truth for the TABLE column.
  // For the DRAWER we trust the actual fetched user object once the fetch completes.
  const isRegistered = drawerItem?.used === true;

  return (
    <Page>
      {/* TOP BAR */}
      <TopBar>
        <TitleGroup>
          <Title>Whitelist Management</Title>
          <Subtitle>{whitelist.length} authorised emails · {filtered.length} shown</Subtitle>
        </TitleGroup>
        <AddButton onClick={() => setShowAddModal(true)}>
          <FaPlus /> Add Email
        </AddButton>
      </TopBar>

      {/* STAT PILLS */}
      <StatsRow>
        {[
          { label: "All", color: "#6366f1", count: roleCounts.all || 0 },
          { label: "Teacher", color: "#06b6d4", count: roleCounts.teacher || 0 },
          { label: "Parent", color: "#7c3aed", count: roleCounts.parent || 0 },
          { label: "Admin", color: "#ef4444", count: roleCounts.admin || 0 },
        ].map(s => (
          <StatPill key={s.label}>
            <StatDot color={s.color} />
            <StatLabel>{s.label}</StatLabel>
            <StatCount>{s.count}</StatCount>
          </StatPill>
        ))}
      </StatsRow>

      {/* CONTROLS */}
      <ControlsBar>
        <SearchBox>
          <FaSearch style={{ opacity: 0.5, flexShrink: 0 }} />
          <SearchInput
            placeholder="Search email or role…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </SearchBox>

        <SelectBox
          value={roleFilter}
          onChange={e => { setRoleFilter(e.target.value); setPage(1); }}
        >
          {rolesList.map(r => (
            <option key={r} value={r}>
              {r === "all" ? `All (${whitelist.length})` : `${r} (${roleCounts[r] || 0})`}
            </option>
          ))}
        </SelectBox>

        <SelectBox
          value={pageSize}
          onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}
        >
          {[5, 8, 12, 20].map(n => <option key={n} value={n}>{n} / page</option>)}
        </SelectBox>
      </ControlsBar>

      {/* TABLE CARD */}
      <TableCard>
        {/* ── Desktop Table ── */}
        <TableWrap>
          <Table>
            <thead>
              <tr>
                <Th>Email</Th>
                <Th>Role</Th>
                <Th>Date Added</Th>
                <Th>Status</Th>
                <Th style={{ textAlign: "center" }}>Action</Th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5}>
                    <CenteredMsg><SpinIcon /> &nbsp;Loading whitelist…</CenteredMsg>
                  </td>
                </tr>
              ) : pageItems.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <CenteredMsg>No entries found. Try adjusting your filters.</CenteredMsg>
                  </td>
                </tr>
              ) : pageItems.map(item => {
                const key = `${item.email}-${item.created_at}`;
                const isYou = user?.email?.toLowerCase() === item.email?.toLowerCase();
                return (
                  <Tr key={key}>
                    <Td>
                      <EmailBtn onClick={() => openDrawer(item)}>{item.email}</EmailBtn>
                      {isYou && <UsedTag><FaUser size={9} /> You</UsedTag>}
                    </Td>
                    <Td>
                      <RoleBadge role={item.role?.toLowerCase()} onClick={() => openDrawer(item)}>
                        {item.role}
                      </RoleBadge>
                    </Td>
                    <Td style={{ fontSize: "0.85rem", color: "#8b96a6" }}>
                      {new Date(item.created_at).toLocaleDateString("en-GB", {
                        day: "2-digit", month: "short", year: "numeric",
                      })}
                    </Td>
                    <Td>
                      <UsedTag used={item.used}>
                        {item.used
                          ? <><FaCheckCircle /> Registered</>
                          : <><FaClock /> Pending</>}
                      </UsedTag>
                    </Td>
                    {/* <Td style={{ textAlign: "center" }}>
                      <DeleteBtn onClick={() => handleDelete(item.email)} title="Remove">
                        <FaTrash size={13} />
                      </DeleteBtn>
                    </Td> */}

                    <Td style={{ textAlign: "center" }}>
                      <SelectBox
                        value={item.status || "active"}
                        onChange={(e) => handleStatusChange(item.email, e.target.value)}
                        style={{ fontSize: "0.75rem" }}
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="suspended">Suspended</option>
                      </SelectBox>

                      <DeleteBtn
                        style={{ marginLeft: 8 }}
                        onClick={() => handleDelete(item.email)}
                        title="Remove"
                      >
                        <FaTrash size={13} />
                      </DeleteBtn>
                    </Td>
                  </Tr>
                );
              })}
            </tbody>
          </Table>
        </TableWrap>

        {/* ── Mobile Card List ── */}
        <MobileList>
          {loading ? (
            <CenteredMsg><SpinIcon /> &nbsp;Loading…</CenteredMsg>
          ) : pageItems.length === 0 ? (
            <CenteredMsg>No entries found.</CenteredMsg>
          ) : pageItems.map(item => {
            const key = `mob-${item.email}-${item.created_at}`;
            return (
              <MobileCard key={key} layout>
                <MobileCardRow>
                  <MobileEmail onClick={() => openDrawer(item)}>{item.email}</MobileEmail>
                  <DeleteBtn onClick={() => handleDelete(item.email)} title="Remove">
                    <FaTrash size={13} />
                  </DeleteBtn>
                </MobileCardRow>
                <MobileCardMeta>

                  <SelectBox
                    value={item.status || "active"}
                    onChange={(e) => handleStatusChange(item.email, e.target.value)}
                    style={{ fontSize: "0.75rem", padding: "6px 10px" }}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                  </SelectBox>
                  <RoleBadge role={item.role?.toLowerCase()} onClick={() => openDrawer(item)}>
                    {item.role}
                  </RoleBadge>
                  <UsedTag used={item.used}>
                    {item.used
                      ? <><FaCheckCircle size={9} /> Registered</>
                      : <><FaClock size={9} /> Pending</>}
                  </UsedTag>

                  <UsedTag used={item.status === "active"}>
                    {item.status === "active" && <FaCheckCircle size={9} />}
                    {item.status === "inactive" && <FaLock size={9} />}
                    {item.status === "suspended" && <FaUserSlash size={9} />}

                    {item.status || "active"}
                  </UsedTag>

                  <MobileDateText>
                    <FaCalendarAlt size={9} />
                    {new Date(item.created_at).toLocaleDateString("en-GB", {
                      day: "2-digit", month: "short", year: "numeric",
                    })}
                  </MobileDateText>
                </MobileCardMeta>
              </MobileCard>
            );
          })}
        </MobileList>

        {/* ── Footer / Pagination ── */}
        <TableFooter>
          <FooterInfo>
            Showing{" "}
            <strong>
              {totalItems === 0 ? 0 : Math.min((page - 1) * pageSize + 1, totalItems)}
              –{Math.min(page * pageSize, totalItems)}
            </strong>{" "}
            of <strong>{totalItems}</strong>
          </FooterInfo>
          <Pagination>
            <PageBtn onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</PageBtn>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(n => {
                if (totalPages <= 7) return true;
                return n === 1 || n === totalPages || Math.abs(n - page) <= 1;
              })
              .reduce((acc, n, idx, arr) => {
                if (idx > 0 && n - arr[idx - 1] > 1) acc.push("…");
                acc.push(n);
                return acc;
              }, [])
              .map((n, i) =>
                n === "…"
                  ? <span key={`ellipsis-${i}`} style={{ padding: "0 4px", color: "#8b96a6" }}>…</span>
                  : <PageBtn key={n} $active={page === n} onClick={() => setPage(n)}>{n}</PageBtn>
              )
            }
            <PageBtn onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</PageBtn>
          </Pagination>
        </TableFooter>
      </TableCard>

      {/* ════════════════════════════════
          ADD EMAIL MODAL
      ════════════════════════════════ */}
      <AnimatePresence>
        {showAddModal && (
          <Overlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
          >
            <ModalCard
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: "spring", damping: 22, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
            >
              <ModalClose onClick={() => setShowAddModal(false)}><FaTimes size={13} /></ModalClose>
              <ModalTitle>Add to Whitelist</ModalTitle>

              <form onSubmit={handleAdd}>
                <ModalLabel>Email Address</ModalLabel>
                <ModalInput
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="user@example.com"
                />
                <ModalLabel>Assign Role</ModalLabel>
                <ModalSelect
                  value={form.role}
                  onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                  required
                >
                  <option value="teacher">Teacher</option>
                  <option value="parent">Parent</option>
                  <option value="admin">Admin</option>
                </ModalSelect>
                <ModalBtnRow>
                  <ModalSubmit type="submit" disabled={adding}>
                    {adding ? <><SpinIcon /> Adding…</> : "Add Email"}
                  </ModalSubmit>
                  <ModalCancel type="button" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </ModalCancel>
                </ModalBtnRow>
              </form>
            </ModalCard>
          </Overlay>
        )}
      </AnimatePresence>

      {/* ════════════════════════════════
          USER PROFILE DRAWER
      ════════════════════════════════ */}
      <AnimatePresence>
        {drawerItem && (
          <>
            {/* Backdrop */}
            <motion.div
              key="drawer-backdrop"
              style={{
                position: "fixed", inset: 0,
                background: "rgba(2,6,23,0.4)",
                zIndex: 3999,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerItem(null)}
            />

            <Drawer
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 280 }}
            >
              <DrawerHeader>
                <span style={{ fontWeight: 800, fontSize: "1rem" }}>User Profile</span>
                <DrawerCloseBtn onClick={() => setDrawerItem(null)}>
                  <FaTimes size={13} />
                </DrawerCloseBtn>
              </DrawerHeader>

              {/* Coloured banner + avatar */}
              <DrawerBanner role={drawerItem.role?.toLowerCase()}>
                <AvatarCircle role={drawerItem.role?.toLowerCase()}>
                  {drawerUser?.profile_picture_url
                    ? <img src={drawerUser.profile_picture_url} alt="avatar" />
                    : (drawerUser?.first_name?.[0] || drawerItem.email?.[0] || "?").toUpperCase()
                  }
                </AvatarCircle>
              </DrawerBanner>

              <DrawerBody>
                {/* ── Still loading the user fetch ── */}
                {drawerLoading ? (
                  <CenteredMsg><SpinIcon /> &nbsp;Loading profile…</CenteredMsg>
                ) : (
                  <>
                    {/* ── Name ──
                     *  Show full name when drawerUser exists,
                     *  fall back to email as identifier,
                     *  only say "Not yet registered" when item.used is false.
                     */}
                    <ProfileName>
                      {drawerUser
                        ? `${drawerUser.first_name ?? ""} ${drawerUser.last_name ?? ""}`.trim() || drawerItem.email
                        : isRegistered
                          ? drawerItem.email   /* fetch succeeded but returned empty — show email */
                          : "Not yet registered"
                      }
                    </ProfileName>

                    <ProfileRole role={drawerItem.role?.toLowerCase()}>
                      {drawerItem.role}
                    </ProfileRole>

                    <InfoGrid>
                      {/* Email — always shown */}
                      <InfoRow>
                        <InfoIcon color="#2563eb"><FaEnvelope size={13} /></InfoIcon>
                        <InfoContent>
                          <InfoTitle>Email</InfoTitle>
                          <InfoValue>{drawerItem.email}</InfoValue>
                        </InfoContent>
                      </InfoRow>

                      {/* Phone */}
                      <InfoRow>
                        <InfoIcon color="#10b981"><FaPhone size={13} /></InfoIcon>
                        <InfoContent>
                          <InfoTitle>Phone</InfoTitle>
                          <InfoValue>{drawerUser?.phone || "None"}</InfoValue>
                        </InfoContent>
                      </InfoRow>

                      {/* Account Status */}
                      <InfoRow>
                        <InfoIcon color="#f59e0b"><FaShieldAlt size={13} /></InfoIcon>
                        <InfoContent>
                          <InfoTitle>Account Status</InfoTitle>
                          <InfoValue style={{ textTransform: "capitalize" }}>
                            {drawerUser?.status || "None"}
                          </InfoValue>
                        </InfoContent>
                      </InfoRow>

                      {/* Whitelisted On */}
                      <InfoRow>
                        <InfoIcon color="#8b96a6"><FaCalendarAlt size={13} /></InfoIcon>
                        <InfoContent>
                          <InfoTitle>Whitelisted On</InfoTitle>
                          <InfoValue>
                            {new Date(drawerItem.created_at).toLocaleDateString("en-GB", {
                              day: "2-digit", month: "long", year: "numeric",
                            })}
                          </InfoValue>
                        </InfoContent>
                      </InfoRow>

                      {/* Registered On */}
                      <InfoRow>
                        <InfoIcon color="#06b6d4"><FaCheckCircle size={13} /></InfoIcon>
                        <InfoContent>
                          <InfoTitle>Registered On</InfoTitle>
                          <InfoValue>
                            {drawerUser?.created_at
                              ? new Date(drawerUser.created_at).toLocaleDateString("en-GB", {
                                day: "2-digit", month: "long", year: "numeric",
                              })
                              : "None"
                            }
                          </InfoValue>
                        </InfoContent>
                      </InfoRow>
                    </InfoGrid>

                    {/* ── Status badge ──
                     *  Use item.used (the ground truth from the whitelist table)
                     *  to decide Registered vs Pending.
                     *  This stays correct even if the user-profile fetch fails.
                     */}
                    <StatusBadge $registered={isRegistered}>
                      {isRegistered
                        ? <><FaCheckCircle /> Account created</>
                        : <><FaClock /> Invitation pending</>
                      }
                    </StatusBadge>

                    {!isRegistered && (
                      <NotRegisteredNote>
                        This person has been whitelisted but hasn't registered yet.
                        Share the portal link so they can create their account.
                      </NotRegisteredNote>
                    )}

                    {/* Delete */}
                    <DeleteBtn
                      style={{ marginTop: 24, width: "100%", justifyContent: "center", padding: "11px" }}
                      onClick={() => handleDelete(drawerItem.email)}
                    >
                      <FaTrash size={13} style={{ marginRight: 6 }} />
                      Remove from whitelist
                    </DeleteBtn>
                  </>
                )}
              </DrawerBody>
            </Drawer>
          </>
        )}
      </AnimatePresence>
    </Page>
  );
};

export default Whitelist;