


// // src/pages/Admin/TeachersPage.jsx
// import React, { useState, useEffect, useContext } from "react";
// import styled, { keyframes } from "styled-components";
// import { useToast } from "../../components/Global/Toast";
// import { AuthContext } from "../Auth/AuthContext";
// import api from "../../api/api";
// import {
//   FaUserTie, FaChalkboardTeacher, FaBook,
//   FaSearch, FaPhone, FaEnvelope, FaTrash,
//   FaGraduationCap, FaLayerGroup,
// } from "react-icons/fa";

// /* ══════════════════════════════════════════════════════
//    ANIMATIONS
// ══════════════════════════════════════════════════════ */

// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(18px); }
//   to   { opacity: 1; transform: translateY(0); }
// `;

// const shimmer = keyframes`
//   0%   { background-position: 100% 0; }
//   100% { background-position: -100% 0; }
// `;

// /* ══════════════════════════════════════════════════════
//    STYLED COMPONENTS
// ══════════════════════════════════════════════════════ */

// const Page = styled.div`
//   padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   min-height: 100vh;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;

//   @media (max-width: 768px) { padding: 20px 16px; }
//   @media (max-width: 480px) { padding: 16px 12px; }
// `;

// /* ── Page Header ── */
// const PageHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 32px;
//   flex-wrap: wrap;
//   gap: 16px;

//   @media (max-width: 600px) {
//     flex-direction: column;
//     align-items: flex-start;
//   }
// `;

// const HeaderLeft = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 14px;
// `;

// const PageIcon = styled.div`
//   width: 52px;
//   height: 52px;
//   border-radius: 16px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: #fff;
//   display: grid;
//   place-items: center;
//   font-size: 22px;
//   flex-shrink: 0;
//   box-shadow: 0 6px 20px ${({ theme }) => theme.primary}44;
// `;

// const HeaderText = styled.div``;

// const PageTitle = styled.h1`
//   margin: 0;
//   font-size: clamp(1.4rem, 4vw, 1.9rem);
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
// `;

// const PageSub = styled.p`
//   margin: 3px 0 0;
//   font-size: 13px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'JetBrains Mono', monospace;
//   letter-spacing: 0.04em;
//   transition: color 0.35s;
// `;

// const SearchWrapper = styled.div`
//   position: relative;
//   @media (max-width: 600px) { width: 100%; }
// `;

// const SearchIcon = styled.div`
//   position: absolute;
//   left: 13px;
//   top: 50%;
//   transform: translateY(-50%);
//   color: ${({ theme }) => theme.muted};
//   font-size: 13px;
//   pointer-events: none;
// `;

// const SearchInput = styled.input`
//   padding: 12px 16px 12px 38px;
//   border-radius: 14px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.surface};
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
//   font-family: 'Sora', sans-serif;
//   width: 300px;
//   outline: none;
//   transition: border-color 0.2s, background 0.35s, box-shadow 0.2s;

//   &:focus {
//     border-color: ${({ theme }) => theme.primary};
//     box-shadow: 0 0 0 3px ${({ theme }) => theme.primary}22;
//   }

//   &::placeholder { color: ${({ theme }) => theme.muted}; }

//   @media (max-width: 600px) { width: 100%; }
// `;

// /* ── Stats Bar ── */
// const StatsBar = styled.div`
//   display: flex;
//   gap: 14px;
//   margin-bottom: 28px;
//   flex-wrap: wrap;
// `;

// const StatPill = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   padding: 8px 16px;
//   border-radius: 999px;
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   font-size: 13px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, border-color 0.35s;

//   span {
//     font-family: 'JetBrains Mono', monospace;
//     font-weight: 800;
//     color: ${({ theme }) => theme.primary};
//   }
// `;

// /* ── Card Grid ── */
// const Grid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
//   gap: 22px;

//   @media (max-width: 600px) { grid-template-columns: 1fr; }
// `;

// const TeacherCard = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 22px;
//   overflow: hidden;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   animation: ${fadeUp} 0.45s ease both;
//   animation-delay: ${({ index }) => index * 0.06}s;
//   transition: transform 0.25s, box-shadow 0.25s, background 0.35s, border-color 0.35s;

//   &:hover {
//     transform: translateY(-6px);
//     box-shadow: ${({ theme }) => theme.shadow};
//   }
// `;

// /* coloured top stripe */
// const CardStripe = styled.div`
//   height: 5px;
//   background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
// `;

// const CardBody = styled.div`
//   padding: 22px 22px 0;
// `;

// /* ── Profile Row ── */
// const ProfileRow = styled.div`
//   display: flex;
//   align-items: flex-start;
//   justify-content: space-between;
//   gap: 12px;
//   margin-bottom: 18px;
// `;

// const ProfileLeft = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 14px;
//   min-width: 0;
// `;

// const Avatar = styled.div`
//   width: 62px;
//   height: 62px;
//   border-radius: 18px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: #fff;
//   font-size: 1.3rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   display: grid;
//   place-items: center;
//   flex-shrink: 0;
//   box-shadow: 0 4px 14px ${({ theme }) => theme.primary}44;
// `;

// const TeacherMeta = styled.div`min-width: 0;`;

// const TeacherName = styled.h3`
//   margin: 0 0 5px;
//   font-size: 1.1rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
//   transition: color 0.35s;
// `;

// const ContactItem = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   color: ${({ theme }) => theme.muted};
//   font-size: 12.5px;
//   font-family: 'Sora', sans-serif;
//   margin: 3px 0;
//   transition: color 0.35s;

//   svg { flex-shrink: 0; font-size: 11px; }
// `;

// const DeleteBtn = styled.button`
//   width: 36px;
//   height: 36px;
//   border-radius: 11px;
//   border: none;
//   background: rgba(239, 68, 68, 0.1);
//   color: #ef4444;
//   cursor: pointer;
//   display: grid;
//   place-items: center;
//   font-size: 13px;
//   flex-shrink: 0;
//   border: 1px solid rgba(239, 68, 68, 0.18);
//   transition: background 0.2s, transform 0.15s;

//   &:hover {
//     background: rgba(239, 68, 68, 0.2);
//     transform: translateY(-1px);
//   }

//   &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
// `;

// /* ── Card Sections ── */
// const Divider = styled.div`
//   height: 1px;
//   background: ${({ theme }) => theme.border};
//   margin: 0 -22px;
//   transition: background 0.35s;
// `;

// const CardSection = styled.div`
//   padding: 16px 0;
// `;

// const SectionLabel = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 7px;
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.08em;
//   color: ${({ theme }) => theme.primary};
//   margin-bottom: 10px;
//   transition: color 0.35s;
// `;

// const CountBadge = styled.span`
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
//   min-width: 20px;
//   height: 20px;
//   border-radius: 999px;
//   background: ${({ theme }) => theme.primary}20;
//   color: ${({ theme }) => theme.primary};
//   font-size: 10px;
//   font-weight: 800;
//   padding: 0 5px;
//   margin-left: auto;
// `;

// const ItemList = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 6px;
// `;

// const Item = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   padding: 9px 12px;
//   border-radius: 10px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border: 1px solid ${({ theme }) => theme.border};
//   transition: background 0.35s, border-color 0.35s;
// `;

// const ItemMain = styled.div`
//   font-size: 13px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
// `;

// const ItemSub = styled.div`
//   font-size: 11.5px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'JetBrains Mono', monospace;
//   transition: color 0.35s;
// `;

// const CodeTag = styled.span`
//   font-size: 10.5px;
//   font-family: 'JetBrains Mono', monospace;
//   font-weight: 700;
//   padding: 2px 7px;
//   border-radius: 6px;
//   background: ${({ theme }) => theme.primary}18;
//   color: ${({ theme }) => theme.primary};
//   flex-shrink: 0;
// `;

// const EmptyNote = styled.p`
//   font-size: 13px;
//   color: ${({ theme }) => theme.muted};
//   font-style: italic;
//   font-family: 'Sora', sans-serif;
//   margin: 0;
//   padding: 8px 0;
//   transition: color 0.35s;
// `;

// /* Card footer with subject count */
// const CardFooter = styled.div`
//   padding: 12px 22px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border-top: 1px solid ${({ theme }) => theme.border};
//   display: flex;
//   gap: 16px;
//   transition: background 0.35s, border-color 0.35s;
// `;

// const FooterStat = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   font-size: 12px;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.muted};
//   font-weight: 600;
//   transition: color 0.35s;

//   strong {
//     font-weight: 800;
//     color: ${({ theme }) => theme.text};
//     font-family: 'JetBrains Mono', monospace;
//     font-size: 13px;
//     transition: color 0.35s;
//   }
// `;

// /* ── Skeleton ── */
// const SkeletonCard = styled.div`
//   border-radius: 22px;
//   overflow: hidden;
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};

//   &::after {
//     content: '';
//     display: block;
//     height: 220px;
//     background: linear-gradient(90deg,
//       ${({ theme }) => theme.backgroundAlt} 25%,
//       ${({ theme }) => theme.border} 50%,
//       ${({ theme }) => theme.backgroundAlt} 75%
//     );
//     background-size: 400% 100%;
//     animation: ${shimmer} 1.4s ease infinite;
//     animation-delay: ${({ delay }) => delay}s;
//   }
// `;

// /* ── Empty State ── */
// const EmptyState = styled.div`
//   grid-column: 1 / -1;
//   text-align: center;
//   padding: 80px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;

//   svg { font-size: 3.5rem; opacity: 0.18; margin-bottom: 16px; }

//   h3 {
//     margin: 0 0 8px;
//     font-size: 1.15rem;
//     font-weight: 700;
//     color: ${({ theme }) => theme.text};
//     transition: color 0.35s;
//   }

//   p { margin: 0; font-size: 14px; }
// `;

// /* ── Confirm Dialog ── */
// const Backdrop = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0, 0, 0, 0.55);
//   backdrop-filter: blur(7px);
//   display: grid;
//   place-items: center;
//   z-index: 2000;
//   padding: 16px;
// `;

// const ConfirmModal = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 22px;
//   padding: 32px 28px;
//   max-width: 400px;
//   width: 100%;
//   text-align: center;
//   box-shadow: ${({ theme }) => theme.shadowStrong};
//   transition: background 0.35s, border-color 0.35s;
// `;

// const ModalIconWrap = styled.div`
//   width: 60px;
//   height: 60px;
//   border-radius: 18px;
//   margin: 0 auto 18px;
//   display: grid;
//   place-items: center;
//   font-size: 22px;
//   background: rgba(239, 68, 68, 0.12);
//   color: #ef4444;
// `;

// const ModalTitle = styled.h3`
//   margin: 0 0 10px;
//   font-size: 1.15rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
// `;

// const ModalText = styled.p`
//   margin: 0 0 26px;
//   font-size: 14px;
//   line-height: 1.7;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;
// `;

// const ModalActions = styled.div`
//   display: flex;
//   gap: 12px;

//   @media (max-width: 400px) { flex-direction: column; }
// `;

// const CancelBtn = styled.button`
//   flex: 1;
//   padding: 13px;
//   border-radius: 13px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 14px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: background 0.2s;

//   &:hover { background: ${({ theme }) => theme.hoverBg}; }
// `;

// const ConfirmBtn = styled.button`
//   flex: 1;
//   padding: 13px;
//   border-radius: 13px;
//   border: none;
//   background: linear-gradient(135deg, #ef4444, #dc2626);
//   color: #fff;
//   font-size: 14px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: opacity 0.2s, transform 0.15s;

//   &:hover { opacity: 0.88; transform: translateY(-1px); }
//   &:active { transform: scale(0.97); }
//   &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
// `;

// const Center = styled.div`
//   min-height: 60vh;
//   display: grid;
//   place-items: center;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   font-size: 14px;
// `;

// /* ══════════════════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════════════════ */

// export default function TeachersPage() {
//   const { user, loading: authLoading } = useContext(AuthContext);
//   const { addToast } = useToast();

//   const [teachers, setTeachers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [busy, setBusy] = useState(true);
//   const [deletingId, setDeletingId] = useState(null);
//   const [confirmDelete, setConfirmDelete] = useState(null);

//   useEffect(() => {
//     if (user?.role === "admin") fetchTeachers();
//   }, [user]);

//   const fetchTeachers = async () => {
//     setBusy(true);
//     try {
//       const res = await api.get("/api/teachers");
//       setTeachers(res.data || []);
//     } catch {
//       addToast("Failed to load teachers", "error");
//     } finally {
//       setBusy(false);
//     }
//   };

//   const deleteTeacher = async (id) => {
//     setDeletingId(id);
//     try {
//       await api.delete(`/api/teachers/${id}`);
//       setTeachers(prev => prev.filter(t => t.id !== id));
//       addToast("Teacher removed successfully", "success");
//       setConfirmDelete(null);
//     } catch (err) {
//       addToast(err.response?.data?.message || "Failed to delete teacher", "error");
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   const filtered = teachers.filter(t =>
//     `${t.first_name || ""} ${t.last_name || ""}`.toLowerCase().includes(search.toLowerCase()) ||
//     (t.email || "").toLowerCase().includes(search.toLowerCase())
//   );

//   const totalSubjects = teachers.reduce((s, t) => s + (t.subjects_taught?.length || 0), 0);
//   const totalClasses = teachers.reduce((s, t) => s + (t.homeroom_classes?.length || 0), 0);

//   if (authLoading) return <Page><Center>Verifying session…</Center></Page>;
//   if (user?.role !== "admin") return <Page><Center>Access Denied</Center></Page>;

//   return (
//     <Page>

//       {/* ── Header ── */}
//       <PageHeader>
//         <HeaderLeft>
//           <PageIcon><FaUserTie /></PageIcon>
//           <HeaderText>
//             <PageTitle>Teachers</PageTitle>
//             <PageSub>{teachers.length} staff member{teachers.length !== 1 ? "s" : ""} · manage assignments</PageSub>
//           </HeaderText>
//         </HeaderLeft>

//         <SearchWrapper>
//           <SearchIcon><FaSearch /></SearchIcon>
//           <SearchInput
//             type="text"
//             placeholder="Search by name or email…"
//             value={search}
//             onChange={e => setSearch(e.target.value)}
//           />
//         </SearchWrapper>
//       </PageHeader>

//       {/* ── Stats Bar ── */}
//       {!busy && teachers.length > 0 && (
//         <StatsBar>
//           <StatPill>
//             <FaUserTie size={13} />
//             <span>{teachers.length}</span> Teacher{teachers.length !== 1 ? "s" : ""}
//           </StatPill>
//           <StatPill>
//             <FaChalkboardTeacher size={13} />
//             <span>{totalClasses}</span> Homeroom Class{totalClasses !== 1 ? "es" : ""}
//           </StatPill>
//           <StatPill>
//             <FaBook size={13} />
//             <span>{totalSubjects}</span> Subject Assignment{totalSubjects !== 1 ? "s" : ""}
//           </StatPill>
//         </StatsBar>
//       )}

//       {/* ── Grid ── */}
//       {busy ? (
//         <Grid>
//           {Array.from({ length: 6 }).map((_, i) => (
//             <SkeletonCard key={i} delay={i * 0.08} />
//           ))}
//         </Grid>
//       ) : filtered.length === 0 ? (
//         <Grid>
//           <EmptyState>
//             <FaUserTie />
//             <h3>No teachers found</h3>
//             <p>{search ? "Try a different search term" : "No teacher accounts have been created yet"}</p>
//           </EmptyState>
//         </Grid>
//       ) : (
//         <Grid>
//           {filtered.map((teacher, index) => (
//             <TeacherCard key={teacher.id} index={index}>
//               <CardStripe />
//               <CardBody>

//                 {/* Profile */}
//                 <ProfileRow>
//                   <ProfileLeft>
//                     <Avatar>
//                       {(teacher.first_name?.[0] || "T").toUpperCase()}
//                       {(teacher.last_name?.[0] || "").toUpperCase()}
//                     </Avatar>
//                     <TeacherMeta>
//                       <TeacherName>
//                         {teacher.first_name} {teacher.last_name}
//                       </TeacherName>
//                       <ContactItem>
//                         <FaEnvelope /> {teacher.email || "—"}
//                       </ContactItem>
//                       {teacher.phone && (
//                         <ContactItem>
//                           <FaPhone /> {teacher.phone}
//                         </ContactItem>
//                       )}
//                     </TeacherMeta>
//                   </ProfileLeft>

//                   <DeleteBtn
//                     title="Delete teacher"
//                     disabled={deletingId === teacher.id}
//                     onClick={() => setConfirmDelete(teacher.id)}
//                   >
//                     <FaTrash />
//                   </DeleteBtn>
//                 </ProfileRow>

//                 {/* Homeroom Classes */}
//                 <Divider />
//                 <CardSection>
//                   <SectionLabel>
//                     <FaChalkboardTeacher size={11} />
//                     Homeroom Classes
//                     <CountBadge>{teacher.homeroom_classes?.length || 0}</CountBadge>
//                   </SectionLabel>

//                   {teacher.homeroom_classes?.length > 0 ? (
//                     <ItemList>
//                       {teacher.homeroom_classes.map(cls => (
//                         <Item key={cls.id}>
//                           <div>
//                             <ItemMain>{cls.name}</ItemMain>
//                             <ItemSub>{cls.grade_level}</ItemSub>
//                           </div>
//                           <CodeTag>{cls.class_code}</CodeTag>
//                         </Item>
//                       ))}
//                     </ItemList>
//                   ) : (
//                     <EmptyNote>No homeroom classes assigned</EmptyNote>
//                   )}
//                 </CardSection>

//                 {/* Subjects */}
//                 <Divider />
//                 <CardSection>
//                   <SectionLabel>
//                     <FaBook size={11} />
//                     Subjects Teaching
//                     <CountBadge>{teacher.subjects_taught?.length || 0}</CountBadge>
//                   </SectionLabel>

//                   {teacher.subjects_taught?.length > 0 ? (
//                     <ItemList>
//                       {teacher.subjects_taught.map((sub, idx) => (
//                         <Item key={idx}>
//                           <div>
//                             <ItemMain>{sub.subject_name}</ItemMain>
//                             <ItemSub>{sub.class_name}</ItemSub>
//                           </div>
//                           <CodeTag>{sub.subject_code}</CodeTag>
//                         </Item>
//                       ))}
//                     </ItemList>
//                   ) : (
//                     <EmptyNote>No subjects assigned</EmptyNote>
//                   )}
//                 </CardSection>

//               </CardBody>

//               {/* Card Footer */}
//               <CardFooter>
//                 <FooterStat>
//                   <FaLayerGroup size={11} />
//                   <strong>{teacher.homeroom_classes?.length || 0}</strong> class{teacher.homeroom_classes?.length !== 1 ? "es" : ""}
//                 </FooterStat>
//                 <FooterStat>
//                   <FaGraduationCap size={11} />
//                   <strong>{teacher.subjects_taught?.length || 0}</strong> subject{teacher.subjects_taught?.length !== 1 ? "s" : ""}
//                 </FooterStat>
//               </CardFooter>
//             </TeacherCard>
//           ))}
//         </Grid>
//       )}

//       {/* ── Confirm Delete ── */}
//       {confirmDelete !== null && (
//         <Backdrop onClick={() => setConfirmDelete(null)}>
//           <ConfirmModal onClick={e => e.stopPropagation()}>
//             <ModalIconWrap><FaTrash /></ModalIconWrap>
//             <ModalTitle>Delete Teacher?</ModalTitle>
//             <ModalText>
//               This will permanently remove the teacher account and all associated data. This action cannot be undone.
//             </ModalText>
//             <ModalActions>
//               <CancelBtn onClick={() => setConfirmDelete(null)}>Cancel</CancelBtn>
//               <ConfirmBtn
//                 disabled={deletingId === confirmDelete}
//                 onClick={() => deleteTeacher(confirmDelete)}
//               >
//                 {deletingId === confirmDelete ? "Deleting…" : "Yes, Delete"}
//               </ConfirmBtn>
//             </ModalActions>
//           </ConfirmModal>
//         </Backdrop>
//       )}

//     </Page>
//   );
// }



// src/pages/Admin/TeachersPage.jsx
import React, { useState, useEffect, useContext, useRef } from "react";
import styled, { keyframes } from "styled-components";
import { useToast } from "../../components/Global/Toast.jsx";
import { AuthContext } from "../Auth/AuthContext.jsx";
import api from "../../api/api.js";
import {
  FaUserTie, FaChalkboardTeacher, FaBook,
  FaSearch, FaPhone, FaEnvelope, FaTrash,
  FaGraduationCap, FaLayerGroup, FaEdit, FaTimes,
  FaCheck, FaUser, FaIdCard,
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

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(24px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;

/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS — existing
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

const CardStripe = styled.div`
  height: 5px;
  background: linear-gradient(90deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
`;

const CardBody = styled.div`
  padding: 22px 22px 0;
`;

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

/* Card action buttons */
const CardActions = styled.div`
  display: flex;
  gap: 8px;
  flex-shrink: 0;
`;

const IconBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 11px;
  border: 1px solid ${({ $variant }) =>
    $variant === "danger" ? "rgba(239,68,68,0.18)" : "rgba(99,102,241,0.18)"};
  background: ${({ $variant }) =>
    $variant === "danger" ? "rgba(239,68,68,0.1)" : "rgba(99,102,241,0.1)"};
  color: ${({ $variant }) => ($variant === "danger" ? "#ef4444" : "#6366f1")};
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 13px;
  transition: background 0.2s, transform 0.15s;

  &:hover {
    background: ${({ $variant }) =>
    $variant === "danger" ? "rgba(239,68,68,0.2)" : "rgba(99,102,241,0.2)"};
    transform: translateY(-1px);
  }

  &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
`;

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

/* ── Shared Backdrop ── */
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

/* ── Delete Confirm ── */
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

/* ══════════════════════════════════════════════════════
   EDIT MODAL STYLED COMPONENTS
══════════════════════════════════════════════════════ */

const EditModal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 24px;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  animation: ${slideIn} 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  transition: background 0.35s, border-color 0.35s;

  /* hide scrollbar but keep scroll */
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`;

const EditModalHeader = styled.div`
  padding: 24px 24px 20px;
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

const EditModalIcon = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 18px;
  flex-shrink: 0;
  box-shadow: 0 4px 14px ${({ theme }) => theme.primary}44;
`;

const EditModalTitleGroup = styled.div`flex: 1; min-width: 0;`;

const EditModalTitle = styled.h2`
  margin: 0 0 3px;
  font-size: 1.1rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.35s;
`;

const EditModalSub = styled.p`
  margin: 0;
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
  transition: color 0.35s;
`;

const CloseBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 13px;
  flex-shrink: 0;
  transition: background 0.2s, color 0.2s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    color: ${({ theme }) => theme.text};
  }
`;

const EditModalBody = styled.div`
  padding: 24px;
`;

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
  font-size: 11.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  transition: color 0.35s;

  svg { font-size: 10px; color: ${({ theme }) => theme.primary}; }

  .req {
    color: #ef4444;
    margin-left: 2px;
  }
`;

const FieldInput = styled.input`
  padding: 12px 14px;
  border-radius: 12px;
  border: 1.5px solid ${({ $error, theme }) => $error ? "#ef4444" : theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  outline: none;
  transition: border-color 0.2s, background 0.35s, box-shadow 0.2s;

  &:focus {
    border-color: ${({ $error }) => $error ? "#ef4444" : "var(--primary, #6366f1)"};
    box-shadow: 0 0 0 3px ${({ $error }) =>
    $error ? "rgba(239,68,68,0.15)" : "rgba(99,102,241,0.15)"};
  }

  &::placeholder { color: ${({ theme }) => theme.muted}; opacity: 0.6; }
`;

const FieldTextarea = styled.textarea`
  padding: 12px 14px;
  border-radius: 12px;
  border: 1.5px solid ${({ $error, theme }) => $error ? "#ef4444" : theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-family: 'Sora', sans-serif;
  outline: none;
  resize: vertical;
  min-height: 90px;
  line-height: 1.6;
  transition: border-color 0.2s, background 0.35s, box-shadow 0.2s;

  &:focus {
    border-color: ${({ $error }) => $error ? "#ef4444" : "var(--primary, #6366f1)"};
    box-shadow: 0 0 0 3px ${({ $error }) =>
    $error ? "rgba(239,68,68,0.15)" : "rgba(99,102,241,0.15)"};
  }

  &::placeholder { color: ${({ theme }) => theme.muted}; opacity: 0.6; }
`;

const FieldError = styled.span`
  font-size: 11.5px;
  color: #ef4444;
  font-family: 'Sora', sans-serif;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const EditModalFooter = styled.div`
  padding: 16px 24px 24px;
  display: flex;
  gap: 12px;
  justify-content: flex-end;

  @media (max-width: 400px) { flex-direction: column-reverse; }
`;

const SaveBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 13px;
  border: none;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
  box-shadow: 0 4px 14px ${({ theme }) => theme.primary}44;

  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:active { transform: scale(0.97); }
  &:disabled { opacity: 0.55; cursor: not-allowed; transform: none; box-shadow: none; }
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
   EDIT MODAL COMPONENT
══════════════════════════════════════════════════════ */

const EMPTY_FORM = { first_name: "", last_name: "", email: "", phone: "", qualifications: "" };

function EditTeacherModal({ teacher, onClose, onSave }) {
  const [form, setForm] = useState({
    first_name: teacher.first_name || "",
    last_name: teacher.last_name || "",
    email: teacher.email || "",
    phone: teacher.phone || "",
    qualifications: teacher.qualifications || "",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const firstRef = useRef(null);

  // Focus first field on open
  useEffect(() => { firstRef.current?.focus(); }, []);

  // Close on Escape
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
      await onSave(teacher.id, form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Backdrop onClick={onClose}>
      <EditModal onClick={e => e.stopPropagation()}>

        {/* Header */}
        <EditModalHeader>
          <EditModalIcon><FaEdit /></EditModalIcon>
          <EditModalTitleGroup>
            <EditModalTitle>Edit Teacher</EditModalTitle>
            <EditModalSub>{teacher.first_name} {teacher.last_name} · update profile</EditModalSub>
          </EditModalTitleGroup>
          <CloseBtn onClick={onClose} title="Close"><FaTimes /></CloseBtn>
        </EditModalHeader>

        {/* Body */}
        <EditModalBody>
          <FormGrid>

            {/* First Name */}
            <FormField>
              <FieldLabel htmlFor="edit_first_name">
                <FaUser /> First Name <span className="req">*</span>
              </FieldLabel>
              <FieldInput
                id="edit_first_name"
                ref={firstRef}
                value={form.first_name}
                onChange={handleChange("first_name")}
                placeholder="e.g. Kwame"
                $error={!!errors.first_name}
              />
              {errors.first_name && <FieldError>{errors.first_name}</FieldError>}
            </FormField>

            {/* Last Name */}
            <FormField>
              <FieldLabel htmlFor="edit_last_name">
                <FaUser /> Last Name <span className="req">*</span>
              </FieldLabel>
              <FieldInput
                id="edit_last_name"
                value={form.last_name}
                onChange={handleChange("last_name")}
                placeholder="e.g. Mensah"
                $error={!!errors.last_name}
              />
              {errors.last_name && <FieldError>{errors.last_name}</FieldError>}
            </FormField>

            {/* Email */}
            <FormField className="full">
              <FieldLabel htmlFor="edit_email">
                <FaEnvelope /> Email <span className="req">*</span>
              </FieldLabel>
              <FieldInput
                id="edit_email"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                placeholder="e.g. kwame@school.edu.gh"
                $error={!!errors.email}
              />
              {errors.email && <FieldError>{errors.email}</FieldError>}
            </FormField>

            {/* Phone */}
            <FormField className="full">
              <FieldLabel htmlFor="edit_phone">
                <FaPhone /> Phone <span style={{ color: "#6b7280", fontSize: "10px", marginLeft: 4 }}>(optional)</span>
              </FieldLabel>
              <FieldInput
                id="edit_phone"
                type="tel"
                value={form.phone}
                onChange={handleChange("phone")}
                placeholder="e.g. +233 24 000 0000"
              />
            </FormField>

            {/* Qualifications */}
            <FormField className="full">
              <FieldLabel htmlFor="edit_qualifications">
                <FaIdCard /> Qualifications <span style={{ color: "#6b7280", fontSize: "10px", marginLeft: 4 }}>(optional)</span>
              </FieldLabel>
              <FieldTextarea
                id="edit_qualifications"
                value={form.qualifications}
                onChange={handleChange("qualifications")}
                placeholder="e.g. B.Ed Mathematics, University of Ghana, 2015"
              />
            </FormField>

          </FormGrid>
        </EditModalBody>

        {/* Footer */}
        <EditModalFooter>
          <CancelBtn onClick={onClose}>Cancel</CancelBtn>
          <SaveBtn disabled={saving} onClick={handleSubmit}>
            {saving ? (
              <><FaCheck style={{ opacity: 0.6 }} /> Saving…</>
            ) : (
              <><FaCheck /> Save Changes</>
            )}
          </SaveBtn>
        </EditModalFooter>

      </EditModal>
    </Backdrop>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
══════════════════════════════════════════════════════ */

export default function TeachersPage() {
  const { user, loading: authLoading } = useContext(AuthContext);
  const { addToast } = useToast();

  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null); // teacher id
  const [editTeacher, setEditTeacher] = useState(null); // teacher object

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

  /* ── Save edited teacher ── */
  const saveTeacher = async (id, form) => {
    try {
      const res = await api.put(`/api/teachers/${id}`, form);
      const updated = res.data.teacher;

      // Merge updated fields back into local state (preserve classes/subjects)
      setTeachers(prev =>
        prev.map(t =>
          t.id === id
            ? { ...t, ...updated }
            : t
        )
      );

      addToast("Teacher updated successfully", "success");
      setEditTeacher(null);
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to update teacher", "error");
      throw err; // keep modal open on error
    }
  };

  /* ── Delete teacher ── */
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

                  {/* Edit + Delete buttons */}
                  <CardActions>
                    <IconBtn
                      title="Edit teacher"
                      $variant="edit"
                      onClick={() => setEditTeacher(teacher)}
                    >
                      <FaEdit />
                    </IconBtn>
                    <IconBtn
                      title="Delete teacher"
                      $variant="danger"
                      disabled={deletingId === teacher.id}
                      onClick={() => setConfirmDelete(teacher.id)}
                    >
                      <FaTrash />
                    </IconBtn>
                  </CardActions>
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


              {/* Qualifications */}
              <Divider />
              <CardSection>
                <SectionLabel>
                  <FaIdCard size={11} />
                  Qualifications
                </SectionLabel>

                {teacher.qualifications ? (
                  <ItemList>
                    <Item>
                      <div style={{ width: "100%" }}>
                        <ItemMain>Professional Qualification</ItemMain>
                        <ItemSub
                          style={{
                            marginTop: "6px",
                            lineHeight: "1.6",
                            whiteSpace: "pre-wrap",
                            wordBreak: "break-word",
                          }}
                        >
                          {teacher.qualifications}
                        </ItemSub>
                      </div>
                    </Item>
                  </ItemList>
                ) : (
                  <EmptyNote>No qualifications added</EmptyNote>
                )}
              </CardSection>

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

      {/* ── Edit Modal ── */}
      {editTeacher && (
        <EditTeacherModal
          teacher={editTeacher}
          onClose={() => setEditTeacher(null)}
          onSave={saveTeacher}
        />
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