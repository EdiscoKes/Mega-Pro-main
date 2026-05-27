// // // // src/pages/parents/ParentsPage.jsx
// // // import React, { useState, useEffect, useContext } from "react";
// // // import styled, { keyframes } from "styled-components";
// // // import { AuthContext } from "../Auth/AuthContext";
// // // import api from "../../api/api";
// // // import { FaUserFriends, FaChild, FaSearch, FaPhone, FaEnvelope, FaUsers } from "react-icons/fa";

// // // const fadeIn = keyframes`
// // //   from { opacity: 0; transform: translateY(20px); }
// // //   to { opacity: 1; transform: translateY(0); }
// // // `;

// // // const Page = styled.div`
// // //   min-height: 100vh;
// // //   padding: 2rem;
// // //   background: ${({ theme }) => theme.bg};
// // //   color: ${({ theme }) => theme.text};
// // //   animation: ${fadeIn} 0.5s ease-out;
// // // `;

// // // const Header = styled.div`
// // //   display: flex;
// // //   justify-content: space-between;
// // //   align-items: center;
// // //   margin-bottom: 2.5rem;
// // //   flex-wrap: wrap;
// // //   gap: 1rem;
// // // `;

// // // const Title = styled.h1`
// // //   font-size: 2.4rem;
// // //   font-weight: 800;
// // //   background: linear-gradient(90deg, #ec4899, #f59e0b);
// // //   -webkit-background-clip: text;
// // //   -webkit-text-fill-color: transparent;
// // // `;

// // // const SearchInput = styled.input`
// // //   padding: 0.9rem 1.2rem;
// // //   border-radius: 12px;
// // //   border: 1px solid ${({ theme }) => theme.border};
// // //   background: ${({ theme }) => theme.input || theme.bg};
// // //   color: ${({ theme }) => theme.text};
// // //   font-size: 1rem;
// // //   width: 320px;
// // //   &:focus {
// // //     outline: none;
// // //     border-color: #ec4899;
// // //     box-shadow: 0 0 0 3px #ec489933;
// // //   }
// // // `;

// // // const Grid = styled.div`
// // //   display: grid;
// // //   grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
// // //   gap: 2rem;
// // // `;

// // // const ParentCard = styled.div`
// // //   background: ${({ theme }) => theme.card || "#ffffff"};
// // //   border-radius: 20px;
// // //   padding: 2rem;
// // //   box-shadow: ${({ theme }) => theme.shadow || "0 6px 20px rgba(0,0,0,0.1)"};
// // //   border: 1px solid ${({ theme }) => theme.border};
// // //   transition: all 0.3s ease;
// // //   &:hover {
// // //     transform: translateY(-10px);
// // //     box-shadow: 0 20px 40px rgba(0,0,0,0.15);
// // //   }
// // // `;

// // // const ProfileHeader = styled.div`
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 1.5rem;
// // //   margin-bottom: 1.5rem;
// // // `;

// // // const Avatar = styled.div`
// // //   width: 80px;
// // //   height: 80px;
// // //   background: linear-gradient(135deg, #ec4899, #f59e0b);
// // //   border-radius: 50%;
// // //   display: flex;
// // //   align-items: center;
// // //   justify-content: center;
// // //   color: white;
// // //   font-size: 2rem;
// // //   font-weight: bold;
// // // `;

// // // const ParentInfo = styled.div``;

// // // const ParentName = styled.h3`
// // //   font-size: 1.5rem;
// // //   font-weight: 700;
// // //   margin: 0 0 0.5rem;
// // // `;

// // // const ContactItem = styled.div`
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 0.6rem;
// // //   font-size: 0.95rem;
// // //   color: ${({ theme }) => theme.muted};
// // //   margin: 0.4rem 0;
// // // `;

// // // const SectionTitle = styled.h4`
// // //   font-size: 1.1rem;
// // //   font-weight: 600;
// // //   margin: 1.5rem 0 0.8rem;
// // //   color: ${({ theme }) => theme.accent};
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 0.5rem;
// // // `;

// // // const List = styled.ul`
// // //   list-style: none;
// // //   padding: 0;
// // //   margin: 0;
// // // `;

// // // const ListItem = styled.li`
// // //   padding: 0.8rem 0;
// // //   font-size: 0.98rem;
// // //   border-bottom: 1px solid ${({ theme }) => theme.border}33;
// // //   &:last-child { border-bottom: none; }
// // // `;

// // // const EmptyState = styled.div`
// // //   text-align: center;
// // //   padding: 4rem 2rem;
// // //   color: ${({ theme }) => theme.muted};
// // //   grid-column: 1 / -1;
// // // `;

// // // export default function ParentsPage() {
// // //   const { user, loading } = useContext(AuthContext);
// // //   const [parents, setParents] = useState([]);
// // //   const [search, setSearch] = useState("");
// // //   const [busy, setBusy] = useState(true);

// // //   useEffect(() => {
// // //     if (user?.role === "admin") {
// // //       fetchParents();
// // //     }
// // //   }, [user]);

// // //   const fetchParents = async () => {
// // //     setBusy(true);
// // //     try {
// // //       const res = await api.get("/api/parents");
// // //       setParents(res.data || []);
// // //     } catch (err) {
// // //       console.error("Failed to load parents", err);
// // //     } finally {
// // //       setBusy(false);
// // //     }
// // //   };

// // //   const filteredParents = parents.filter(p =>
// // //     `${p.first_name || ""} ${p.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
// // //     (p.email || "").toLowerCase().includes(search.toLowerCase())
// // //   );

// // //   if (loading || busy) return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Loading parents...</div></Page>;
// // //   if (user?.role !== "admin") return <Page><div style={{ textAlign: "center", padding: "3rem" }}>Access Denied</div></Page>;

// // //   return (
// // //     <Page>
// // //       <Header>
// // //         <div>
// // //           <Title>Parents Management</Title>
// // //           <p style={{ color: "var(--muted)", margin: "0.5rem 0 0" }}>
// // //             View all parents and their linked wards
// // //           </p>
// // //         </div>
// // //         <SearchInput
// // //           type="text"
// // //           placeholder="Search parents..."
// // //           value={search}
// // //           onChange={(e) => setSearch(e.target.value)}
// // //         />
// // //       </Header>

// // //       {filteredParents.length === 0 ? (
// // //         <EmptyState>
// // //           <FaUserFriends style={{ fontSize: "4rem", opacity: 0.3, marginBottom: "1rem" }} />
// // //           <h3>No parents found</h3>
// // //           <p>Try adjusting your search</p>
// // //         </EmptyState>
// // //       ) : (
// // //         <Grid>
// // //           {filteredParents.map(parent => (
// // //             <ParentCard key={parent.id}>
// // //               <ProfileHeader>
// // //                 <Avatar>
// // //                   {(parent.first_name?.[0] || "P")}{(parent.last_name?.[0] || "")}
// // //                 </Avatar>
// // //                 <ParentInfo>
// // //                   <ParentName>{parent.first_name} {parent.last_name}</ParentName>
// // //                   <ContactItem><FaEnvelope /> {parent.email || "—"}</ContactItem>
// // //                   {parent.phone && <ContactItem><FaPhone /> {parent.phone}</ContactItem>}
// // //                 </ParentInfo>
// // //               </ProfileHeader>

// // //               <div>
// // //                 <SectionTitle><FaChild /> Wards (Children)</SectionTitle>
// // //                 {parent.wards && parent.wards.length > 0 ? (
// // //                   <List>
// // //                     {parent.wards.map(ward => (
// // //                       <ListItem key={ward.id}>
// // //                         <strong>{ward.first_name} {ward.last_name}</strong> ({ward.admission_no})<br />
// // //                         <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
// // //                           <FaUsers /> {ward.class_name} ({ward.class_code})
// // //                         </span>
// // //                       </ListItem>
// // //                     ))}
// // //                   </List>
// // //                 ) : (
// // //                   <p style={{ color: "var(--muted)", fontStyle: "italic" }}>No wards linked</p>
// // //                 )}
// // //               </div>
// // //             </ParentCard>
// // //           ))}
// // //         </Grid>
// // //       )}
// // //     </Page>
// // //   );


// // // src/pages/parents/ParentsPage.jsx
// // import React, { useState, useEffect, useContext } from "react";
// // import styled, { keyframes, useTheme } from "styled-components";
// // import { AuthContext } from "../Auth/AuthContext";
// // import api from "../../api/api";
// // import { useToast } from "../../components/Global/Toast";
// // import {
// //   FaUserFriends, FaChild, FaSearch, FaPhone,
// //   FaEnvelope, FaUsers,
// // } from "react-icons/fa";

// // const fadeUp = keyframes`
// //   from { opacity: 0; transform: translateY(16px); }
// //   to   { opacity: 1; transform: translateY(0); }
// // `;

// // /* ══════════════ STYLED COMPONENTS ══════════════ */

// // const Page = styled.div`
// //   padding: 28px 32px;
// //   min-height: 100vh;
// //   background: ${({ theme }) => theme.background};
// //   color: ${({ theme }) => theme.text};
// //   transition: background 0.35s, color 0.35s;

// //   @media (max-width: 768px) { padding: 16px; }
// // `;

// // const PageHeader = styled.div`
// //   display: flex;
// //   justify-content: space-between;
// //   align-items: flex-start;
// //   gap: 16px;
// //   margin-bottom: 28px;
// //   flex-wrap: wrap;

// //   h1 {
// //     margin: 0 0 6px;
// //     font-size: clamp(1.4rem, 4vw, 1.9rem);
// //     font-weight: 800;
// //     font-family: 'Sora', sans-serif;
// //     background: linear-gradient(90deg, #ec4899, #f59e0b);
// //     -webkit-background-clip: text;
// //     -webkit-text-fill-color: transparent;
// //   }

// //   p {
// //     margin: 0;
// //     font-size: 0.85rem;
// //     color: ${({ theme }) => theme.muted};
// //     font-family: 'JetBrains Mono', monospace;
// //     letter-spacing: 0.04em;
// //     transition: color 0.35s;
// //   }
// // `;

// // const SearchWrap = styled.div`
// //   position: relative;

// //   svg {
// //     position: absolute;
// //     left: 12px;
// //     top: 50%;
// //     transform: translateY(-50%);
// //     color: ${({ theme }) => theme.muted};
// //   }
// // `;

// // const SearchInput = styled.input`
// //   padding: 11px 14px 11px 38px;
// //   border-radius: 12px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   color: ${({ theme }) => theme.text};
// //   font-size: 13.5px;
// //   font-family: 'Sora', sans-serif;
// //   width: 280px;
// //   outline: none;
// //   transition: border-color 0.2s, background 0.35s, color 0.35s;
// //   box-sizing: border-box;

// //   &:focus { border-color: #ec4899; box-shadow: 0 0 0 3px rgba(236,72,153,0.15); }
// //   &::placeholder { color: ${({ theme }) => theme.muted}; }

// //   @media (max-width: 480px) { width: 100%; }
// // `;

// // const Grid = styled.div`
// //   display: grid;
// //   grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
// //   gap: 20px;
// //   animation: ${fadeUp} 0.4s ease both;

// //   @media (max-width: 480px) { grid-template-columns: 1fr; }
// // `;

// // const ParentCard = styled.div`
// //   background: ${({ theme }) => theme.surface};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   border-radius: 20px;
// //   padding: 22px;
// //   box-shadow: ${({ theme }) => theme.shadowCard};
// //   transition: transform 0.25s, box-shadow 0.25s, background 0.35s, border-color 0.35s;

// //   &:hover {
// //     transform: translateY(-6px);
// //     box-shadow: ${({ theme }) => theme.shadow};
// //   }
// // `;

// // const ProfileHeader = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 16px;
// //   margin-bottom: 18px;
// // `;

// // const Avatar = styled.div`
// //   width: 64px;
// //   height: 64px;
// //   border-radius: 50%;
// //   background: linear-gradient(135deg, #ec4899, #f59e0b);
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   color: #fff;
// //   font-size: 1.4rem;
// //   font-weight: 800;
// //   font-family: 'Sora', sans-serif;
// //   flex-shrink: 0;
// //   box-shadow: 0 4px 14px rgba(236,72,153,0.3);
// // `;

// // const ParentName = styled.h3`
// //   margin: 0 0 6px;
// //   font-size: 1.05rem;
// //   font-weight: 700;
// //   font-family: 'Sora', sans-serif;
// //   color: ${({ theme }) => theme.text};
// //   transition: color 0.35s;
// // `;

// // const ContactItem = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 7px;
// //   font-size: 12.5px;
// //   color: ${({ theme }) => theme.muted};
// //   margin: 3px 0;
// //   font-family: 'Sora', sans-serif;
// //   transition: color 0.35s;

// //   svg { flex-shrink: 0; }
// // `;

// // const Divider = styled.div`
// //   height: 1px;
// //   background: ${({ theme }) => theme.border};
// //   margin: 14px 0;
// //   transition: background 0.35s;
// // `;

// // const SectionLabel = styled.h4`
// //   margin: 0 0 10px;
// //   font-size: 11px;
// //   font-weight: 700;
// //   font-family: 'JetBrains Mono', monospace;
// //   text-transform: uppercase;
// //   letter-spacing: 0.07em;
// //   color: ${({ theme }) => theme.primary};
// //   display: flex;
// //   align-items: center;
// //   gap: 6px;
// //   transition: color 0.35s;
// // `;

// // const WardList = styled.ul`
// //   list-style: none;
// //   padding: 0;
// //   margin: 0;
// //   display: flex;
// //   flex-direction: column;
// //   gap: 8px;
// // `;

// // const WardItem = styled.li`
// //   padding: 10px 14px;
// //   border-radius: 12px;
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   font-family: 'Sora', sans-serif;
// //   transition: background 0.35s, border-color 0.35s;

// //   strong {
// //     display: block;
// //     font-size: 13px;
// //     color: ${({ theme }) => theme.text};
// //     margin-bottom: 3px;
// //     transition: color 0.35s;
// //   }

// //   span {
// //     font-size: 12px;
// //     color: ${({ theme }) => theme.muted};
// //     display: flex;
// //     align-items: center;
// //     gap: 5px;
// //     transition: color 0.35s;
// //   }
// // `;

// // const NoWards = styled.p`
// //   font-size: 12.5px;
// //   color: ${({ theme }) => theme.muted};
// //   font-style: italic;
// //   font-family: 'Sora', sans-serif;
// //   margin: 0;
// //   transition: color 0.35s;
// // `;

// // const EmptyState = styled.div`
// //   grid-column: 1 / -1;
// //   text-align: center;
// //   padding: 64px 20px;
// //   color: ${({ theme }) => theme.muted};
// //   font-family: 'Sora', sans-serif;
// //   transition: color 0.35s;

// //   svg { margin-bottom: 16px; opacity: 0.2; }

// //   h3 {
// //     margin: 0 0 8px;
// //     font-size: 1.1rem;
// //     font-weight: 700;
// //     color: ${({ theme }) => theme.text};
// //     transition: color 0.35s;
// //   }

// //   p { margin: 0; font-size: 13.5px; }
// // `;

// // const LoadingWrap = styled.div`
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   min-height: 40vh;
// //   color: ${({ theme }) => theme.muted};
// //   font-family: 'Sora', sans-serif;
// //   font-size: 14px;
// //   transition: color 0.35s;
// // `;

// // const CountBadge = styled.span`
// //   display: inline-flex;
// //   align-items: center;
// //   justify-content: center;
// //   min-width: 22px;
// //   height: 22px;
// //   border-radius: 999px;
// //   background: linear-gradient(135deg, #ec4899, #f59e0b);
// //   color: #fff;
// //   font-size: 10px;
// //   font-weight: 700;
// //   font-family: 'Sora', sans-serif;
// //   padding: 0 6px;
// // `;

// // /* ══════════════ COMPONENT ══════════════ */

// // export default function ParentsPage() {
// //   const { user, loading } = useContext(AuthContext);
// //   const { addToast } = useToast();
// //   const theme = useTheme();

// //   const [parents, setParents] = useState([]);
// //   const [search, setSearch] = useState("");
// //   const [busy, setBusy] = useState(true);

// //   useEffect(() => {
// //     if (user?.role === "admin") fetchParents();
// //   }, [user]);

// //   const fetchParents = async () => {
// //     setBusy(true);
// //     try {
// //       const res = await api.get("/api/parents");
// //       setParents(res.data || []);
// //     } catch (err) {
// //       console.error("Failed to load parents", err);
// //       addToast("Failed to load parents", "error");
// //     } finally {
// //       setBusy(false);
// //     }
// //   };

// //   const filteredParents = parents.filter(p =>
// //     `${p.first_name || ""} ${p.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
// //     (p.email || "").toLowerCase().includes(search.toLowerCase())
// //   );

// //   if (loading || busy) return (
// //     <Page><LoadingWrap>Loading parents…</LoadingWrap></Page>
// //   );

// //   if (user?.role !== "admin") return (
// //     <Page><LoadingWrap>Access Denied</LoadingWrap></Page>
// //   );

// //   return (
// //     <Page>
// //       <PageHeader>
// //         <div>
// //           <h1>Parents Management</h1>
// //           <p>View all parents and their linked wards · {parents.length} total</p>
// //         </div>
// //         <SearchWrap>
// //           <FaSearch size={13} />
// //           <SearchInput
// //             type="text"
// //             placeholder="Search by name or email…"
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //           />
// //         </SearchWrap>
// //       </PageHeader>

// //       {filteredParents.length === 0 ? (
// //         <Grid>
// //           <EmptyState>
// //             <FaUserFriends size={48} />
// //             <h3>No parents found</h3>
// //             <p>Try adjusting your search query</p>
// //           </EmptyState>
// //         </Grid>
// //       ) : (
// //         <Grid>
// //           {filteredParents.map(parent => (
// //             <ParentCard key={parent.id}>
// //               <ProfileHeader>
// //                 <Avatar>
// //                   {(parent.first_name?.[0] || "P").toUpperCase()}
// //                   {(parent.last_name?.[0] || "").toUpperCase()}
// //                 </Avatar>
// //                 <div>
// //                   <ParentName>{parent.first_name} {parent.last_name}</ParentName>
// //                   <ContactItem><FaEnvelope size={11} /> {parent.email || "—"}</ContactItem>
// //                   {parent.phone && <ContactItem><FaPhone size={11} /> {parent.phone}</ContactItem>}
// //                 </div>
// //               </ProfileHeader>

// //               <Divider />

// //               <SectionLabel>
// //                 <FaChild size={11} />
// //                 Wards (Children)
// //                 <CountBadge>{parent.wards?.length || 0}</CountBadge>
// //               </SectionLabel>

// //               {parent.wards && parent.wards.length > 0 ? (
// //                 <WardList>
// //                   {parent.wards.map(ward => (
// //                     <WardItem key={ward.id}>
// //                       <strong>{ward.first_name} {ward.last_name} · {ward.admission_no}</strong>
// //                       <span><FaUsers size={10} /> {ward.class_name} ({ward.class_code})</span>
// //                     </WardItem>
// //                   ))}
// //                 </WardList>
// //               ) : (
// //                 <NoWards>No wards linked to this parent.</NoWards>
// //               )}
// //             </ParentCard>
// //           ))}
// //         </Grid>
// //       )}
// //     </Page>
// //   );
// // }






// // src/pages/parents/ParentsPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import styled, { useTheme } from "styled-components";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import { useToast } from "../../components/Global/Toast";
// import {
//   FaUserFriends, FaSearch, FaEye, FaTrash,
//   FaEnvelope, FaPhone, FaChild, FaChevronLeft, FaChevronRight,
// } from "react-icons/fa";

// /* ══════════════════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════════════════ */

// const Page = styled.div`
//   padding: 28px 32px;
//   min-height: 100vh;
//   background: ${({ theme }) => theme.background};
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 20px 16px; }
//   @media (max-width: 480px) { padding: 16px 12px; }
// `;

// const PageHeader = styled.div`
//   display: flex;
//   align-items: flex-start;
//   justify-content: space-between;
//   gap: 16px;
//   margin-bottom: 24px;
//   flex-wrap: wrap;

//   h1 {
//     margin: 0 0 5px;
//     font-size: clamp(1.3rem, 4vw, 1.8rem);
//     font-weight: 800;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     display: flex;
//     align-items: center;
//     gap: 10px;
//     transition: color 0.35s;
//   }

//   p {
//     margin: 0;
//     font-size: 0.85rem;
//     color: ${({ theme }) => theme.muted};
//     font-family: 'JetBrains Mono', monospace;
//     letter-spacing: 0.04em;
//     transition: color 0.35s;
//   }
// `;

// const SearchWrap = styled.div`
//   position: relative;
//   svg {
//     position: absolute;
//     left: 12px;
//     top: 50%;
//     transform: translateY(-50%);
//     color: ${({ theme }) => theme.muted};
//     pointer-events: none;
//   }
// `;

// const SearchInput = styled.input`
//   padding: 11px 14px 11px 38px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   width: 260px;
//   outline: none;
//   transition: border-color 0.2s, background 0.35s, color 0.35s;
//   box-sizing: border-box;

//   &:focus {
//     border-color: ${({ theme }) => theme.primary};
//     box-shadow: 0 0 0 3px ${({ theme }) => theme.primary}22;
//   }
//   &::placeholder { color: ${({ theme }) => theme.muted}; }

//   @media (max-width: 480px) { width: 100%; }
// `;

// const TableCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   overflow: hidden;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s;
// `;

// const TableWrapper = styled.div`
//   overflow-x: auto;
// `;

// const Table = styled.table`
//   width: 100%;
//   min-width: 640px;
//   border-collapse: collapse;
// `;

// const Th = styled.th`
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.muted};
//   padding: 14px 16px;
//   text-align: left;
//   font-size: 10.5px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.07em;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   white-space: nowrap;
//   transition: background 0.35s, color 0.35s, border-color 0.35s;
// `;

// const Tr = styled.tr`
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   transition: background 0.18s;

//   &:last-child { border-bottom: none; }
//   &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }
// `;

// const Td = styled.td`
//   padding: 14px 16px;
//   font-size: 13.5px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   vertical-align: middle;
//   transition: color 0.35s;
// `;

// const ParentCell = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 12px;
// `;

// const Avatar = styled.div`
//   width: 40px;
//   height: 40px;
//   border-radius: 12px;
//   background: linear-gradient(135deg, #ec4899, #f59e0b);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #fff;
//   font-size: 13px;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   flex-shrink: 0;
//   box-shadow: 0 3px 10px rgba(236,72,153,0.25);
// `;

// const ParentName = styled.div`
//   font-weight: 700;
//   font-size: 14px;
//   color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
// `;

// const ContactLine = styled.div`
//   font-size: 12px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'JetBrains Mono', monospace;
//   margin-top: 2px;
//   display: flex;
//   align-items: center;
//   gap: 5px;
//   transition: color 0.35s;
// `;

// const WardsBadge = styled.span`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   padding: 5px 11px;
//   border-radius: 20px;
//   font-size: 12px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   background: ${({ theme }) => theme.primary}18;
//   color: ${({ theme }) => theme.primary};
//   border: 1px solid ${({ theme }) => theme.primary}33;
//   transition: background 0.35s, color 0.35s;
// `;

// const ActionGroup = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 7px;
// `;

// const ViewBtn = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   padding: 7px 14px;
//   border-radius: 9px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: transparent;
//   color: ${({ theme }) => theme.text};
//   font-size: 12.5px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   white-space: nowrap;
//   transition: all 0.18s;

//   &:hover {
//     background: ${({ theme }) => theme.primary}11;
//     border-color: ${({ theme }) => theme.primary}44;
//     color: ${({ theme }) => theme.primary};
//     transform: translateY(-1px);
//   }
// `;

// const DeleteBtn = styled.button`
//   width: 32px;
//   height: 32px;
//   border-radius: 9px;
//   border: 1px solid rgba(239,68,68,0.3);
//   background: rgba(239,68,68,0.08);
//   color: #ef4444;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   transition: all 0.18s;

//   &:hover {
//     background: rgba(239,68,68,0.18);
//     transform: translateY(-1px);
//   }
//   &:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
// `;

// const Pagination = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   padding: 14px 20px;
//   border-top: 1px solid ${({ theme }) => theme.border};
//   flex-wrap: wrap;
//   gap: 10px;
//   transition: border-color 0.35s;
// `;

// const PageInfo = styled.span`
//   font-size: 12.5px;
//   font-family: 'JetBrains Mono', monospace;
//   color: ${({ theme }) => theme.muted};
// `;

// const PageBtns = styled.div`
//   display: flex;
//   gap: 6px;
// `;

// const PageBtn = styled.button`
//   width: 34px;
//   height: 34px;
//   border-radius: 9px;
//   border: 1px solid ${({ $active, theme }) => $active ? 'transparent' : theme.border};
//   background: ${({ $active, theme }) => $active
//     ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})`
//     : theme.backgroundAlt};
//   color: ${({ $active }) => $active ? '#fff' : 'inherit'};
//   cursor: pointer;
//   font-size: 12.5px;
//   font-weight: 600;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   transition: all 0.18s;

//   &:hover:not(:disabled) { transform: translateY(-1px); }
//   &:disabled { opacity: 0.4; cursor: not-allowed; }
// `;

// const EmptyState = styled.div`
//   text-align: center;
//   padding: 64px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;

//   svg { opacity: 0.18; margin-bottom: 14px; }
//   p { margin: 0 0 6px; font-size: 15px; font-weight: 600; color: ${({ theme }) => theme.text}; }
//   small { font-size: 13px; }
// `;

// const LoadingState = styled.div`
//   text-align: center;
//   padding: 60px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.muted};
//   font-size: 14px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 10px;
// `;

// const Spinner = styled.div`
//   width: 18px; height: 18px;
//   border-radius: 50%;
//   border: 2.5px solid currentColor;
//   border-top-color: transparent;
//   animation: spin 0.7s linear infinite;
//   @keyframes spin { to { transform: rotate(360deg); } }
// `;

// const ConfirmOverlay = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0,0,0,0.55);
//   backdrop-filter: blur(4px);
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
//   max-width: 380px;
//   width: 100%;
//   box-shadow: 0 24px 60px rgba(0,0,0,0.25);
//   transition: background 0.35s;

//   h3 { margin: 0 0 10px; font-size: 1.1rem; font-weight: 700; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; }
//   p  { margin: 0 0 22px; font-size: 13.5px; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; line-height: 1.6; }
// `;

// const ModalActions = styled.div`
//   display: flex;
//   gap: 10px;
//   @media (max-width: 360px) { flex-direction: column; }
// `;

// const CancelBtn = styled.button`
//   flex: 1;
//   padding: 12px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: background 0.2s;
//   &:hover { background: ${({ theme }) => theme.hoverBg}; }
// `;

// const ConfirmDelBtn = styled.button`
//   flex: 1;
//   padding: 12px;
//   border-radius: 12px;
//   border: none;
//   background: linear-gradient(135deg, #ef4444, #dc2626);
//   color: #fff;
//   font-size: 13.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: opacity 0.2s;
//   &:hover { opacity: 0.88; }
//   &:disabled { opacity: 0.6; cursor: not-allowed; }
// `;

// /* ══════════════════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════════════════ */

// const PAGE_SIZE = 10;

// export default function ParentsPage() {
//   const { user, loading } = useContext(AuthContext);
//   const { addToast } = useToast();
//   const navigate = useNavigate();
//   const theme = useTheme();

//   const [parents, setParents] = useState([]);
//   const [search, setSearch] = useState("");
//   const [busy, setBusy] = useState(true);
//   const [page, setPage] = useState(1);
//   const [confirmId, setConfirmId] = useState(null);
//   const [deleting, setDeleting] = useState(false);

//   useEffect(() => {
//     if (user?.role === "admin") fetchParents();
//   }, [user]);

//   const fetchParents = async () => {
//     setBusy(true);
//     try {
//       const res = await api.get("/api/parents");
//       setParents(res.data || []);
//     } catch {
//       addToast("Failed to load parents", "error");
//     } finally {
//       setBusy(false);
//     }
//   };

//   const handleDelete = async () => {
//     if (!confirmId) return;
//     setDeleting(true);
//     try {
//       await api.delete(`/api/parents/${confirmId}`);
//       addToast("Parent deleted successfully", "success");
//       setParents(prev => prev.filter(p => p.id !== confirmId));
//       setConfirmId(null);
//     } catch {
//       addToast("Failed to delete parent", "error");
//     } finally {
//       setDeleting(false);
//     }
//   };

//   const filtered = parents.filter(p =>
//     `${p.first_name || ""} ${p.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
//     (p.email || "").toLowerCase().includes(search.toLowerCase()) ||
//     (p.phone || "").includes(search)
//   );

//   const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
//   const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

//   if (loading || busy) return (
//     <Page><LoadingState><Spinner /> Loading parents…</LoadingState></Page>
//   );

//   if (user?.role !== "admin") return (
//     <Page><LoadingState>Access Denied</LoadingState></Page>
//   );

//   return (
//     <Page>
//       <PageHeader>
//         <div>
//           <h1>
//             <FaUserFriends size={22} color={theme.primary} />
//             Parents Management
//           </h1>
//           <p>{parents.length} parents registered · {filtered.length} shown</p>
//         </div>
//         <SearchWrap>
//           <FaSearch size={13} />
//           <SearchInput
//             type="text"
//             placeholder="Search by name, email or phone…"
//             value={search}
//             onChange={(e) => { setSearch(e.target.value); setPage(1); }}
//           />
//         </SearchWrap>
//       </PageHeader>

//       <TableCard>
//         <TableWrapper>
//           <Table>
//             <thead>
//               <tr>
//                 <Th>#</Th>
//                 <Th>Parent</Th>
//                 <Th>Contact</Th>
//                 <Th>Wards</Th>
//                 <Th>Actions</Th>
//               </tr>
//             </thead>
//             <tbody>
//               {paginated.length === 0 ? (
//                 <tr>
//                   <td colSpan={5}>
//                     <EmptyState>
//                       <FaUserFriends size={40} />
//                       <p>No parents found</p>
//                       <small>{search ? "Try adjusting your search" : "No parents registered yet"}</small>
//                     </EmptyState>
//                   </td>
//                 </tr>
//               ) : (
//                 paginated.map((parent, i) => (
//                   <Tr key={parent.id}>
//                     <Td style={{ color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: '12px' }}>
//                       {(page - 1) * PAGE_SIZE + i + 1}
//                     </Td>
//                     <Td>
//                       <ParentCell>
//                         <Avatar>
//                           {(parent.first_name?.[0] || "P").toUpperCase()}
//                           {(parent.last_name?.[0] || "").toUpperCase()}
//                         </Avatar>
//                         <div>
//                           <ParentName>{parent.first_name} {parent.last_name}</ParentName>
//                           <ContactLine>
//                             <FaEnvelope size={10} />
//                             {parent.email || "—"}
//                           </ContactLine>
//                         </div>
//                       </ParentCell>
//                     </Td>
//                     <Td>
//                       {parent.phone ? (
//                         <ContactLine>
//                           <FaPhone size={10} />
//                           {parent.phone}
//                         </ContactLine>
//                       ) : (
//                         <span style={{ color: 'var(--muted)', fontSize: '12px' }}>—</span>
//                       )}
//                     </Td>
//                     <Td>
//                       <WardsBadge>
//                         <FaChild size={10} />
//                         {parent.wards?.length || 0} ward{parent.wards?.length !== 1 ? 's' : ''}
//                       </WardsBadge>
//                     </Td>
//                     <Td>
//                       <ActionGroup>
//                         <ViewBtn onClick={() => navigate(`/admin/parents/${parent.id}`)}>
//                           <FaEye size={12} /> View
//                         </ViewBtn>
//                         <DeleteBtn onClick={() => setConfirmId(parent.id)}>
//                           <FaTrash size={12} />
//                         </DeleteBtn>
//                       </ActionGroup>
//                     </Td>
//                   </Tr>
//                 ))
//               )}
//             </tbody>
//           </Table>
//         </TableWrapper>

//         {totalPages > 1 && (
//           <Pagination>
//             <PageInfo>Page {page} of {totalPages} · {filtered.length} total</PageInfo>
//             <PageBtns>
//               <PageBtn onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
//                 <FaChevronLeft size={11} />
//               </PageBtn>
//               {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
//                 const p = page <= 3 ? i + 1 : page - 2 + i;
//                 if (p < 1 || p > totalPages) return null;
//                 return <PageBtn key={p} $active={page === p} onClick={() => setPage(p)}>{p}</PageBtn>;
//               })}
//               <PageBtn onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
//                 <FaChevronRight size={11} />
//               </PageBtn>
//             </PageBtns>
//           </Pagination>
//         )}
//       </TableCard>

//       {/* Confirm Delete Modal */}
//       {confirmId && (
//         <ConfirmOverlay onClick={() => setConfirmId(null)}>
//           <ConfirmModal onClick={e => e.stopPropagation()}>
//             <h3>Delete Parent?</h3>
//             <p>This will permanently remove the parent account and unlink all their wards. This action cannot be undone.</p>
//             <ModalActions>
//               <CancelBtn onClick={() => setConfirmId(null)}>Cancel</CancelBtn>
//               <ConfirmDelBtn onClick={handleDelete} disabled={deleting}>
//                 {deleting ? "Deleting…" : "Yes, Delete"}
//               </ConfirmDelBtn>
//             </ModalActions>
//           </ConfirmModal>
//         </ConfirmOverlay>
//       )}
//     </Page>
//   );
// }





// src/pages/parents/ParentsPage.jsx
import React, { useState, useEffect, useContext, useRef } from "react";
import styled, { keyframes, useTheme } from "styled-components";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Auth/AuthContext";
import api from "../../api/api";
import { useToast } from "../../components/Global/Toast";
import {
  FaUserFriends, FaSearch, FaEye, FaTrash, FaEdit,
  FaEnvelope, FaPhone, FaChild, FaChevronLeft, FaChevronRight,
  FaUser, FaTimes, FaCheck,
} from "react-icons/fa";

/* ══════════════════════════════════════════════════════
   ANIMATIONS
══════════════════════════════════════════════════════ */

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(24px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;

/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS — table / page
══════════════════════════════════════════════════════ */

const Page = styled.div`
  padding: 28px 32px;
  min-height: 100vh;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;

const PageHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;

  h1 {
    margin: 0 0 5px;
    font-size: clamp(1.3rem, 4vw, 1.8rem);
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 10px;
    transition: color 0.35s;
  }

  p {
    margin: 0;
    font-size: 0.85rem;
    color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.04em;
    transition: color 0.35s;
  }
`;

const SearchWrap = styled.div`
  position: relative;
  svg {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.muted};
    pointer-events: none;
  }
`;

const SearchInput = styled.input`
  padding: 11px 14px 11px 38px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  width: 260px;
  outline: none;
  transition: border-color 0.2s, background 0.35s, color 0.35s;
  box-sizing: border-box;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primary}22;
  }
  &::placeholder { color: ${({ theme }) => theme.muted}; }

  @media (max-width: 480px) { width: 100%; }
`;

const TableCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
`;

const TableWrapper = styled.div`overflow-x: auto;`;

const Table = styled.table`
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
`;

const Th = styled.th`
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  padding: 14px 16px;
  text-align: left;
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  white-space: nowrap;
  transition: background 0.35s, color 0.35s, border-color 0.35s;
`;

const Tr = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.18s;
  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.backgroundAlt}55; }
`;

const Td = styled.td`
  padding: 14px 16px;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  vertical-align: middle;
  transition: color 0.35s;
`;

const ParentCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(135deg, #ec4899, #f59e0b);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  flex-shrink: 0;
  box-shadow: 0 3px 10px rgba(236,72,153,0.25);
`;

const ParentName = styled.div`
  font-weight: 700;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
`;

const ContactLine = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
  margin-top: 2px;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: color 0.35s;
`;

const WardsBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  background: ${({ theme }) => theme.primary}18;
  color: ${({ theme }) => theme.primary};
  border: 1px solid ${({ theme }) => theme.primary}33;
  transition: background 0.35s, color 0.35s;
`;

const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
`;

const ViewBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 9px;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent;
  color: ${({ theme }) => theme.text};
  font-size: 12.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.18s;

  &:hover {
    background: ${({ theme }) => theme.primary}11;
    border-color: ${({ theme }) => theme.primary}44;
    color: ${({ theme }) => theme.primary};
    transform: translateY(-1px);
  }
`;

const IconBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  border: 1px solid ${({ $variant }) =>
    $variant === "danger" ? "rgba(239,68,68,0.3)" : "rgba(99,102,241,0.3)"};
  background: ${({ $variant }) =>
    $variant === "danger" ? "rgba(239,68,68,0.08)" : "rgba(99,102,241,0.08)"};
  color: ${({ $variant }) => ($variant === "danger" ? "#ef4444" : "#6366f1")};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.18s;

  &:hover {
    background: ${({ $variant }) =>
    $variant === "danger" ? "rgba(239,68,68,0.18)" : "rgba(99,102,241,0.18)"};
    transform: translateY(-1px);
  }
  &:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
`;

const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  border-top: 1px solid ${({ theme }) => theme.border};
  flex-wrap: wrap;
  gap: 10px;
  transition: border-color 0.35s;
`;

const PageInfo = styled.span`
  font-size: 12.5px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
`;

const PageBtns = styled.div`display: flex; gap: 6px;`;

const PageBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid ${({ $active, theme }) => $active ? 'transparent' : theme.border};
  background: ${({ $active, theme }) => $active
    ? `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})`
    : theme.backgroundAlt};
  color: ${({ $active }) => $active ? '#fff' : 'inherit'};
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.18s;

  &:hover:not(:disabled) { transform: translateY(-1px); }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 64px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  svg { opacity: 0.18; margin-bottom: 14px; }
  p { margin: 0 0 6px; font-size: 15px; font-weight: 600; color: ${({ theme }) => theme.text}; }
  small { font-size: 13px; }
`;

const LoadingState = styled.div`
  text-align: center;
  padding: 60px;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.muted};
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

const Spinner = styled.div`
  width: 18px; height: 18px;
  border-radius: 50%;
  border: 2.5px solid currentColor;
  border-top-color: transparent;
  animation: spin 0.7s linear infinite;
  @keyframes spin { to { transform: rotate(360deg); } }
`;

/* ── Shared Overlay ── */
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 16px;
`;

/* ── Confirm Delete Modal ── */
const ConfirmModal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  max-width: 380px;
  width: 100%;
  box-shadow: 0 24px 60px rgba(0,0,0,0.25);
  transition: background 0.35s;

  h3 { margin: 0 0 10px; font-size: 1.1rem; font-weight: 700; font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text}; }
  p  { margin: 0 0 22px; font-size: 13.5px; color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif; line-height: 1.6; }
`;

const ModalActions = styled.div`
  display: flex;
  gap: 10px;
  @media (max-width: 360px) { flex-direction: column; }
`;

const CancelBtn = styled.button`
  flex: 1; padding: 12px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px; font-weight: 600; font-family: 'Sora', sans-serif;
  cursor: pointer; transition: background 0.2s;
  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const ConfirmDelBtn = styled.button`
  flex: 1; padding: 12px; border-radius: 12px;
  border: none; background: linear-gradient(135deg, #ef4444, #dc2626);
  color: #fff; font-size: 13.5px; font-weight: 700; font-family: 'Sora', sans-serif;
  cursor: pointer; transition: opacity 0.2s;
  &:hover { opacity: 0.88; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

/* ══════════════════════════════════════════════════════
   EDIT MODAL STYLED COMPONENTS
══════════════════════════════════════════════════════ */

const EditModal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 24px;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 24px 60px rgba(0,0,0,0.25);
  animation: ${slideIn} 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  transition: background 0.35s, border-color 0.35s;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`;

const EditHeader = styled.div`
  padding: 22px 22px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  gap: 14px;
  position: sticky;
  top: 0;
  background: ${({ theme }) => theme.surface};
  border-radius: 24px 24px 0 0;
  z-index: 1;
  transition: background 0.35s, border-color 0.35s;
`;

const EditHeaderIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: linear-gradient(135deg, #ec4899, #f59e0b);
  display: grid;
  place-items: center;
  color: #fff;
  font-size: 17px;
  flex-shrink: 0;
  box-shadow: 0 4px 14px rgba(236,72,153,0.3);
`;

const EditHeaderText = styled.div`flex: 1; min-width: 0;`;

const EditTitle = styled.h2`
  margin: 0 0 3px;
  font-size: 1.05rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.35s;
`;

const EditSub = styled.p`
  margin: 0;
  font-size: 11.5px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
  transition: color 0.35s;
`;

const CloseBtn = styled.button`
  width: 32px; height: 32px;
  border-radius: 9px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 12px;
  flex-shrink: 0;
  transition: background 0.2s, color 0.2s;
  &:hover { background: ${({ theme }) => theme.hoverBg}; color: ${({ theme }) => theme.text}; }
`;

const EditBody = styled.div`padding: 22px;`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;

const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  &.full { grid-column: 1 / -1; }
`;

const FieldLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  transition: color 0.35s;

  svg { font-size: 10px; color: #ec4899; }
  .req { color: #ef4444; margin-left: 2px; }
`;

const FieldInput = styled.input`
  padding: 11px 13px;
  border-radius: 11px;
  border: 1.5px solid ${({ $error, theme }) => $error ? "#ef4444" : theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s, box-shadow 0.2s;

  &:focus {
    border-color: ${({ $error }) => $error ? "#ef4444" : "#ec4899"};
    box-shadow: 0 0 0 3px ${({ $error }) =>
    $error ? "rgba(239,68,68,0.14)" : "rgba(236,72,153,0.14)"};
  }
  &::placeholder { color: ${({ theme }) => theme.muted}; opacity: 0.6; }
`;

const FieldError = styled.span`
  font-size: 11.5px;
  color: #ef4444;
  font-family: 'Sora', sans-serif;
`;

const EditFooter = styled.div`
  padding: 14px 22px 22px;
  display: flex;
  gap: 12px;
  justify-content: flex-end;

  @media (max-width: 400px) { flex-direction: column-reverse; }
`;

const SaveBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 22px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ec4899, #f59e0b);
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s;
  box-shadow: 0 4px 14px rgba(236,72,153,0.3);

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.55; cursor: not-allowed; transform: none; box-shadow: none; }
`;

/* ══════════════════════════════════════════════════════
   EDIT MODAL COMPONENT
══════════════════════════════════════════════════════ */

function EditParentModal({ parent, onClose, onSave }) {
  const [form, setForm] = useState({
    first_name: parent.first_name || "",
    last_name: parent.last_name || "",
    email: parent.email || "",
    phone: parent.phone || "",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const firstRef = useRef(null);

  useEffect(() => { firstRef.current?.focus(); }, []);
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const validate = () => {
    const errs = {};
    if (!form.first_name.trim()) errs.first_name = "First name is required";
    if (!form.last_name.trim()) errs.last_name = "Last name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = "Invalid email format";
    return errs;
  };

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    try {
      await onSave(parent.id, form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Overlay onClick={onClose}>
      <EditModal onClick={e => e.stopPropagation()}>

        <EditHeader>
          <EditHeaderIcon><FaEdit /></EditHeaderIcon>
          <EditHeaderText>
            <EditTitle>Edit Parent</EditTitle>
            <EditSub>{parent.first_name} {parent.last_name} · update profile</EditSub>
          </EditHeaderText>
          <CloseBtn onClick={onClose}><FaTimes /></CloseBtn>
        </EditHeader>

        <EditBody>
          <FormGrid>

            <FormField>
              <FieldLabel htmlFor="p_first_name">
                <FaUser /> First Name <span className="req">*</span>
              </FieldLabel>
              <FieldInput
                id="p_first_name"
                ref={firstRef}
                value={form.first_name}
                onChange={handleChange("first_name")}
                placeholder="e.g. Abena"
                $error={!!errors.first_name}
              />
              {errors.first_name && <FieldError>{errors.first_name}</FieldError>}
            </FormField>

            <FormField>
              <FieldLabel htmlFor="p_last_name">
                <FaUser /> Last Name <span className="req">*</span>
              </FieldLabel>
              <FieldInput
                id="p_last_name"
                value={form.last_name}
                onChange={handleChange("last_name")}
                placeholder="e.g. Boateng"
                $error={!!errors.last_name}
              />
              {errors.last_name && <FieldError>{errors.last_name}</FieldError>}
            </FormField>

            <FormField className="full">
              <FieldLabel htmlFor="p_email">
                <FaEnvelope /> Email <span className="req">*</span>
              </FieldLabel>
              <FieldInput
                id="p_email"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                placeholder="e.g. abena@email.com"
                $error={!!errors.email}
              />
              {errors.email && <FieldError>{errors.email}</FieldError>}
            </FormField>

            <FormField className="full">
              <FieldLabel htmlFor="p_phone">
                <FaPhone /> Phone
                <span style={{ color: "#6b7280", fontSize: "10px", marginLeft: 4, textTransform: "none", letterSpacing: 0 }}>(optional)</span>
              </FieldLabel>
              <FieldInput
                id="p_phone"
                type="tel"
                value={form.phone}
                onChange={handleChange("phone")}
                placeholder="e.g. +233 24 000 0000"
              />
            </FormField>

          </FormGrid>
        </EditBody>

        <EditFooter>
          <CancelBtn onClick={onClose}>Cancel</CancelBtn>
          <SaveBtn disabled={saving} onClick={handleSubmit}>
            <FaCheck /> {saving ? "Saving…" : "Save Changes"}
          </SaveBtn>
        </EditFooter>

      </EditModal>
    </Overlay>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
══════════════════════════════════════════════════════ */

const PAGE_SIZE = 10;

export default function ParentsPage() {
  const { user, loading } = useContext(AuthContext);
  const { addToast } = useToast();
  const navigate = useNavigate();
  const theme = useTheme();

  const [parents, setParents] = useState([]);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(true);
  const [page, setPage] = useState(1);
  const [confirmId, setConfirmId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [editParent, setEditParent] = useState(null); // parent object to edit

  useEffect(() => {
    if (user?.role === "admin") fetchParents();
  }, [user]);

  const fetchParents = async () => {
    setBusy(true);
    try {
      const res = await api.get("/api/parents");
      setParents(res.data || []);
    } catch {
      addToast("Failed to load parents", "error");
    } finally {
      setBusy(false);
    }
  };

  /* ── Save edited parent ── */
  const saveParent = async (id, form) => {
    try {
      const res = await api.put(`/api/parents/${id}`, form);
      const updated = res.data.parent;
      // Merge updated fields, preserve wards array
      setParents(prev =>
        prev.map(p => p.id === id ? { ...p, ...updated } : p)
      );
      addToast("Parent updated successfully", "success");
      setEditParent(null);
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to update parent", "error");
      throw err; // keep modal open
    }
  };

  /* ── Delete parent ── */
  const handleDelete = async () => {
    if (!confirmId) return;
    setDeleting(true);
    try {
      await api.delete(`/api/parents/${confirmId}`);
      addToast("Parent deleted successfully", "success");
      setParents(prev => prev.filter(p => p.id !== confirmId));
      setConfirmId(null);
    } catch {
      addToast("Failed to delete parent", "error");
    } finally {
      setDeleting(false);
    }
  };

  const filtered = parents.filter(p =>
    `${p.first_name || ""} ${p.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
    (p.email || "").toLowerCase().includes(search.toLowerCase()) ||
    (p.phone || "").includes(search)
  );

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (loading || busy) return (
    <Page><LoadingState><Spinner /> Loading parents…</LoadingState></Page>
  );
  if (user?.role !== "admin") return (
    <Page><LoadingState>Access Denied</LoadingState></Page>
  );

  return (
    <Page>
      <PageHeader>
        <div>
          <h1>
            <FaUserFriends size={22} color={theme.primary} />
            Parents Management
          </h1>
          <p>{parents.length} parents registered · {filtered.length} shown</p>
        </div>
        <SearchWrap>
          <FaSearch size={13} />
          <SearchInput
            type="text"
            placeholder="Search by name, email or phone…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </SearchWrap>
      </PageHeader>

      <TableCard>
        <TableWrapper>
          <Table>
            <thead>
              <tr>
                <Th>#</Th>
                <Th>Parent</Th>
                <Th>Contact</Th>
                <Th>Wards</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <EmptyState>
                      <FaUserFriends size={40} />
                      <p>No parents found</p>
                      <small>{search ? "Try adjusting your search" : "No parents registered yet"}</small>
                    </EmptyState>
                  </td>
                </tr>
              ) : (
                paginated.map((parent, i) => (
                  <Tr key={parent.id}>
                    <Td style={{ color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: '12px' }}>
                      {(page - 1) * PAGE_SIZE + i + 1}
                    </Td>
                    <Td>
                      <ParentCell>
                        <Avatar>
                          {(parent.first_name?.[0] || "P").toUpperCase()}
                          {(parent.last_name?.[0] || "").toUpperCase()}
                        </Avatar>
                        <div>
                          <ParentName>{parent.first_name} {parent.last_name}</ParentName>
                          <ContactLine>
                            <FaEnvelope size={10} />
                            {parent.email || "—"}
                          </ContactLine>
                        </div>
                      </ParentCell>
                    </Td>
                    <Td>
                      {parent.phone ? (
                        <ContactLine><FaPhone size={10} />{parent.phone}</ContactLine>
                      ) : (
                        <span style={{ color: 'var(--muted)', fontSize: '12px' }}>—</span>
                      )}
                    </Td>
                    <Td>
                      <WardsBadge>
                        <FaChild size={10} />
                        {parent.wards?.length || 0} ward{parent.wards?.length !== 1 ? 's' : ''}
                      </WardsBadge>
                    </Td>
                    <Td>
                      <ActionGroup>
                        <ViewBtn onClick={() => navigate(`/admin/parents/${parent.id}`)}>
                          <FaEye size={12} /> View
                        </ViewBtn>
                        <IconBtn
                          title="Edit parent"
                          $variant="edit"
                          onClick={() => setEditParent(parent)}
                        >
                          <FaEdit size={12} />
                        </IconBtn>
                        <IconBtn
                          title="Delete parent"
                          $variant="danger"
                          onClick={() => setConfirmId(parent.id)}
                        >
                          <FaTrash size={12} />
                        </IconBtn>
                      </ActionGroup>
                    </Td>
                  </Tr>
                ))
              )}
            </tbody>
          </Table>
        </TableWrapper>

        {totalPages > 1 && (
          <Pagination>
            <PageInfo>Page {page} of {totalPages} · {filtered.length} total</PageInfo>
            <PageBtns>
              <PageBtn onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
                <FaChevronLeft size={11} />
              </PageBtn>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const p = page <= 3 ? i + 1 : page - 2 + i;
                if (p < 1 || p > totalPages) return null;
                return <PageBtn key={p} $active={page === p} onClick={() => setPage(p)}>{p}</PageBtn>;
              })}
              <PageBtn onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                <FaChevronRight size={11} />
              </PageBtn>
            </PageBtns>
          </Pagination>
        )}
      </TableCard>

      {/* ── Edit Modal ── */}
      {editParent && (
        <EditParentModal
          parent={editParent}
          onClose={() => setEditParent(null)}
          onSave={saveParent}
        />
      )}

      {/* ── Confirm Delete ── */}
      {confirmId && (
        <Overlay onClick={() => setConfirmId(null)}>
          <ConfirmModal onClick={e => e.stopPropagation()}>
            <h3>Delete Parent?</h3>
            <p>This will permanently remove the parent account and unlink all their wards. This action cannot be undone.</p>
            <ModalActions>
              <CancelBtn onClick={() => setConfirmId(null)}>Cancel</CancelBtn>
              <ConfirmDelBtn onClick={handleDelete} disabled={deleting}>
                {deleting ? "Deleting…" : "Yes, Delete"}
              </ConfirmDelBtn>
            </ModalActions>
          </ConfirmModal>
        </Overlay>
      )}
    </Page>
  );
}