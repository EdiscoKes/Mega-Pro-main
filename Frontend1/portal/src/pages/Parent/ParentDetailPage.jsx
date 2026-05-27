// // src/pages/parents/ParentDetailPage.jsx
// // NEW FILE — linked from ParentsPage "View" button
// // Route: /admin/parents/:parentId

// import React, { useEffect, useState } from "react";
// import styled, { useTheme } from "styled-components";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../../api/api";
// import { useToast } from "../../components/Global/Toast";
// import {
//   FaArrowLeft, FaUserFriends, FaEnvelope, FaPhone,
//   FaChild, FaUsers, FaIdCard, FaGraduationCap,
//   FaTrash,
// } from "react-icons/fa";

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

// const TopBar = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 14px;
//   margin-bottom: 28px;
//   flex-wrap: wrap;
// `;

// const BackBtn = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   padding: 10px 18px;
//   border-radius: 50px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.surface};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px;
//   font-weight: 600;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   transition: all 0.2s;
//   box-shadow: ${({ theme }) => theme.shadowCard};

//   &:hover { background: ${({ theme }) => theme.backgroundAlt}; transform: translateY(-1px); }
// `;

// const MainGrid = styled.div`
//   display: grid;
//   grid-template-columns: 340px 1fr;
//   gap: 20px;
//   align-items: start;

//   @media (max-width: 900px) { grid-template-columns: 1fr; }
// `;

// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px;
//   overflow: hidden;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s;
// `;

// const ProfileBanner = styled.div`
//   background: linear-gradient(135deg, #ec4899, #f59e0b);
//   padding: 32px 24px 24px;
//   text-align: center;
// `;

// const BigAvatar = styled.div`
//   width: 80px;
//   height: 80px;
//   border-radius: 50%;
//   background: rgba(255,255,255,0.25);
//   border: 3px solid rgba(255,255,255,0.5);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #fff;
//   font-size: 1.8rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   margin: 0 auto 14px;
// `;

// const ProfileName = styled.h2`
//   margin: 0 0 4px;
//   font-size: 1.25rem;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   color: #fff;
// `;

// const ProfileRole = styled.p`
//   margin: 0;
//   font-size: 12px;
//   font-family: 'JetBrains Mono', monospace;
//   color: rgba(255,255,255,0.8);
//   text-transform: uppercase;
//   letter-spacing: 0.06em;
// `;

// const InfoBody = styled.div`
//   padding: 20px;
// `;

// const InfoRow = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   padding: 12px 0;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   transition: border-color 0.35s;

//   &:last-child { border-bottom: none; }

//   .icon {
//     width: 32px;
//     height: 32px;
//     border-radius: 9px;
//     background: ${({ $c }) => $c || '#6366f1'}18;
//     color: ${({ $c }) => $c || '#6366f1'};
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     flex-shrink: 0;
//   }

//   .label {
//     font-size: 10.5px;
//     font-family: 'JetBrains Mono', monospace;
//     text-transform: uppercase;
//     letter-spacing: 0.06em;
//     color: ${({ theme }) => theme.muted};
//     margin-bottom: 2px;
//     transition: color 0.35s;
//   }

//   .value {
//     font-size: 13.5px;
//     font-weight: 600;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     word-break: break-word;
//     transition: color 0.35s;
//   }
// `;

// const DeleteParentBtn = styled.button`
//   width: calc(100% - 40px);
//   margin: 0 20px 20px;
//   padding: 12px;
//   border-radius: 12px;
//   border: 1px solid rgba(239,68,68,0.35);
//   background: rgba(239,68,68,0.07);
//   color: #ef4444;
//   font-size: 13.5px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;
//   transition: all 0.2s;

//   &:hover { background: rgba(239,68,68,0.15); transform: translateY(-1px); }
// `;

// const SectionHead = styled.div`
//   padding: 18px 20px 14px;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   transition: border-color 0.35s;

//   h3 {
//     margin: 0;
//     font-size: 0.95rem;
//     font-weight: 700;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     display: flex;
//     align-items: center;
//     gap: 8px;
//     transition: color 0.35s;
//   }
// `;

// const CountBadge = styled.span`
//   padding: 3px 10px;
//   border-radius: 20px;
//   background: ${({ theme }) => theme.primary}18;
//   color: ${({ theme }) => theme.primary};
//   font-size: 11px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   margin-left: auto;
// `;

// const WardsBody = styled.div`
//   padding: 16px 20px;
//   display: flex;
//   flex-direction: column;
//   gap: 12px;
// `;

// const WardCard = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 14px;
//   padding: 14px 16px;
//   border-radius: 14px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   transition: all 0.2s;

//   &:hover {
//     border-color: ${({ theme }) => theme.primary}44;
//     transform: translateX(3px);
//   }
// `;

// const WardAvatar = styled.div`
//   width: 44px;
//   height: 44px;
//   border-radius: 12px;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   color: #fff;
//   font-size: 13px;
//   font-weight: 800;
//   font-family: 'Sora', sans-serif;
//   flex-shrink: 0;
// `;

// const WardInfo = styled.div`
//   flex: 1;

//   .name {
//     font-weight: 700;
//     font-size: 14px;
//     font-family: 'Sora', sans-serif;
//     color: ${({ theme }) => theme.text};
//     transition: color 0.35s;
//   }

//   .meta {
//     font-size: 12px;
//     font-family: 'JetBrains Mono', monospace;
//     color: ${({ theme }) => theme.muted};
//     margin-top: 3px;
//     display: flex;
//     align-items: center;
//     gap: 8px;
//     flex-wrap: wrap;
//     transition: color 0.35s;
//   }
// `;

// const AdmBadge = styled.span`
//   padding: 2px 8px;
//   border-radius: 6px;
//   background: ${({ theme }) => theme.primary}18;
//   color: ${({ theme }) => theme.primary};
//   font-size: 10.5px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
// `;

// const ClassBadge = styled.span`
//   padding: 2px 8px;
//   border-radius: 6px;
//   background: #10b98118;
//   color: #10b981;
//   font-size: 10.5px;
//   font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
// `;

// const EmptyWards = styled.div`
//   text-align: center;
//   padding: 40px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   transition: color 0.35s;

//   svg { opacity: 0.2; margin-bottom: 10px; }
//   p { margin: 0; font-size: 14px; font-weight: 600; }
//   small { font-size: 12px; }
// `;

// const LoadingState = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   min-height: 60vh;
//   gap: 12px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   font-size: 14px;
// `;

// const Spinner = styled.div`
//   width: 36px; height: 36px;
//   border-radius: 50%;
//   border: 3px solid ${({ theme }) => theme.border};
//   border-top-color: ${({ theme }) => theme.primary};
//   animation: spin 0.8s linear infinite;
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
//   display: flex; gap: 10px;
//   @media (max-width: 360px) { flex-direction: column; }
// `;

// const CancelBtn = styled.button`
//   flex: 1; padding: 12px; border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text};
//   font-size: 13.5px; font-weight: 600; font-family: 'Sora', sans-serif;
//   cursor: pointer; transition: background 0.2s;
//   &:hover { background: ${({ theme }) => theme.hoverBg}; }
// `;

// const ConfirmDelBtn = styled.button`
//   flex: 1; padding: 12px; border-radius: 12px;
//   border: none; background: linear-gradient(135deg, #ef4444, #dc2626);
//   color: #fff; font-size: 13.5px; font-weight: 700; font-family: 'Sora', sans-serif;
//   cursor: pointer; transition: opacity 0.2s;
//   &:hover { opacity: 0.88; }
//   &:disabled { opacity: 0.6; cursor: not-allowed; }
// `;

// /* ══════════════════════════════════════════════════════
//    COMPONENT
// ══════════════════════════════════════════════════════ */

// export default function ParentDetailPage() {
//   const { parentId } = useParams();
//   const navigate = useNavigate();
//   const { addToast } = useToast();
//   const theme = useTheme();

//   const [parent, setParent] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [showConfirm, setShowConfirm] = useState(false);
//   const [deleting, setDeleting] = useState(false);

//   useEffect(() => {
//     const fetchParent = async () => {
//       try {
//         const res = await api.get(`/api/parents/${parentId}`);
//         setParent(res.data);
//       } catch {
//         addToast("Failed to load parent details", "error");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchParent();
//   }, [parentId]);

//   const handleDelete = async () => {
//     setDeleting(true);
//     try {
//       await api.delete(`/api/parents/${parentId}`);
//       addToast("Parent deleted successfully", "success");
//       navigate("/admin/parents");
//     } catch {
//       addToast("Failed to delete parent", "error");
//     } finally {
//       setDeleting(false);
//     }
//   };

//   if (loading) return (
//     <Page><LoadingState><Spinner /> Loading parent details…</LoadingState></Page>
//   );

//   if (!parent) return (
//     <Page><LoadingState>Parent not found.</LoadingState></Page>
//   );

//   const initials = `${parent.first_name?.[0] || 'P'}${parent.last_name?.[0] || ''}`.toUpperCase();

//   return (
//     <Page>
//       <TopBar>
//         <BackBtn onClick={() => navigate("/admin/parents")}>
//           <FaArrowLeft size={12} /> Back to Parents
//         </BackBtn>
//       </TopBar>

//       <MainGrid>
//         {/* Left: Profile Card */}
//         <div>
//           <Card>
//             <ProfileBanner>
//               <BigAvatar>{initials}</BigAvatar>
//               <ProfileName>{parent.first_name} {parent.last_name}</ProfileName>
//               <ProfileRole>Parent / Guardian</ProfileRole>
//             </ProfileBanner>

//             <InfoBody>
//               <InfoRow $c="#ec4899">
//                 <div className="icon"><FaEnvelope size={14} /></div>
//                 <div>
//                   <div className="label">Email</div>
//                   <div className="value">{parent.email || "—"}</div>
//                 </div>
//               </InfoRow>

//               <InfoRow $c="#f59e0b">
//                 <div className="icon"><FaPhone size={14} /></div>
//                 <div>
//                   <div className="label">Phone</div>
//                   <div className="value">{parent.phone || "—"}</div>
//                 </div>
//               </InfoRow>

//               <InfoRow $c="#3b82f6">
//                 <div className="icon"><FaChild size={14} /></div>
//                 <div>
//                   <div className="label">Wards Linked</div>
//                   <div className="value">{parent.wards?.length || 0} child{parent.wards?.length !== 1 ? 'ren' : ''}</div>
//                 </div>
//               </InfoRow>

//               {/* <InfoRow $c="#10b981">
//                 <div className="icon"><FaIdCard size={14} /></div>
//                 <div>
//                   <div className="label">Account ID</div>
//                   <div className="value">#{parent.id}</div>
//                 </div>
//               </InfoRow> */}
//             </InfoBody>

//             <DeleteParentBtn onClick={() => setShowConfirm(true)}>
//               <FaTrash size={13} /> Delete Parent Account
//             </DeleteParentBtn>
//           </Card>
//         </div>

//         {/* Right: Wards */}
//         <Card>
//           <SectionHead>
//             <h3>
//               <FaChild size={14} color={theme.primary} />
//               Linked Wards (Children)
//               <CountBadge>{parent.wards?.length || 0}</CountBadge>
//             </h3>
//           </SectionHead>

//           {!parent.wards || parent.wards.length === 0 ? (
//             <WardsBody>
//               <EmptyWards>
//                 <FaChild size={36} />
//                 <p>No wards linked</p>
//                 <small>This parent has no students linked to their account</small>
//               </EmptyWards>
//             </WardsBody>
//           ) : (
//             <WardsBody>
//               {parent.wards.map((ward, i) => (
//                 <WardCard key={ward.id}>
//                   <WardAvatar>
//                     {ward.first_name?.[0]}{ward.last_name?.[0]}
//                   </WardAvatar>
//                   <WardInfo>
//                     <div className="name">{ward.first_name} {ward.last_name}</div>
//                     <div className="meta">
//                       <AdmBadge>#{ward.admission_no}</AdmBadge>
//                       {ward.class_name && <ClassBadge><FaGraduationCap size={9} style={{ marginRight: 3 }} />{ward.class_name}</ClassBadge>}
//                       {ward.class_code && <span style={{ fontSize: '11px' }}>({ward.class_code})</span>}
//                     </div>
//                   </WardInfo>
//                 </WardCard>
//               ))}
//             </WardsBody>
//           )}
//         </Card>
//       </MainGrid>

//       {/* Confirm Delete */}
//       {showConfirm && (
//         <ConfirmOverlay onClick={() => setShowConfirm(false)}>
//           <ConfirmModal onClick={e => e.stopPropagation()}>
//             <h3>Delete Parent Account?</h3>
//             <p>
//               This will permanently remove <strong>{parent.first_name} {parent.last_name}</strong> and unlink all their wards.
//               This action cannot be undone.
//             </p>
//             <ModalActions>
//               <CancelBtn onClick={() => setShowConfirm(false)}>Cancel</CancelBtn>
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


// src/pages/parents/ParentDetailPage.jsx
// Route: /admin/parents/:parentId

import React, { useEffect, useState, useRef } from "react";
import styled, { keyframes, useTheme } from "styled-components";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/api";
import { useToast } from "../../components/Global/Toast";
import {
  FaArrowLeft, FaEnvelope, FaPhone,
  FaChild, FaGraduationCap, FaTrash,
  FaEdit, FaTimes, FaCheck, FaUser,
} from "react-icons/fa";

/* ══════════════════════════════════════════════════════
   ANIMATIONS
══════════════════════════════════════════════════════ */

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(24px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;

/* ══════════════════════════════════════════════════════
   STYLED COMPONENTS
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

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
  flex-wrap: wrap;
`;

const BackBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: ${({ theme }) => theme.shadowCard};
  &:hover { background: ${({ theme }) => theme.backgroundAlt}; transform: translateY(-1px); }
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 20px;
  align-items: start;

  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
`;

const ProfileBanner = styled.div`
  background: linear-gradient(135deg, #ec4899, #f59e0b);
  padding: 32px 24px 24px;
  text-align: center;
`;

const BigAvatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(255,255,255,0.25);
  border: 3px solid rgba(255,255,255,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.8rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  margin: 0 auto 14px;
`;

const ProfileName = styled.h2`
  margin: 0 0 4px;
  font-size: 1.25rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: #fff;
`;

const ProfileRole = styled.p`
  margin: 0;
  font-size: 12px;
  font-family: 'JetBrains Mono', monospace;
  color: rgba(255,255,255,0.8);
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

const InfoBody = styled.div`padding: 20px;`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;
  &:last-child { border-bottom: none; }

  .icon {
    width: 32px;
    height: 32px;
    border-radius: 9px;
    background: ${({ $c }) => $c || '#6366f1'}18;
    color: ${({ $c }) => $c || '#6366f1'};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .label {
    font-size: 10.5px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    margin-bottom: 2px;
    transition: color 0.35s;
  }

  .value {
    font-size: 13.5px;
    font-weight: 600;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    word-break: break-word;
    transition: color 0.35s;
  }
`;

/* Card bottom action buttons */
const CardActions = styled.div`
  padding: 0 20px 20px;
  display: flex;
  gap: 10px;
`;

const EditParentBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(99,102,241,0.35);
  background: rgba(99,102,241,0.07);
  color: #6366f1;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;
  &:hover { background: rgba(99,102,241,0.15); transform: translateY(-1px); }
`;

const DeleteParentBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(239,68,68,0.35);
  background: rgba(239,68,68,0.07);
  color: #ef4444;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;
  &:hover { background: rgba(239,68,68,0.15); transform: translateY(-1px); }
`;

const SectionHead = styled.div`
  padding: 18px 20px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: border-color 0.35s;

  h3 {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 8px;
    transition: color 0.35s;
  }
`;

const CountBadge = styled.span`
  padding: 3px 10px;
  border-radius: 20px;
  background: ${({ theme }) => theme.primary}18;
  color: ${({ theme }) => theme.primary};
  font-size: 11px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  margin-left: auto;
`;

const WardsBody = styled.div`
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const WardCard = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  transition: all 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.primary}44;
    transform: translateX(3px);
  }
`;

const WardAvatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  flex-shrink: 0;
`;

const WardInfo = styled.div`
  flex: 1;

  .name {
    font-weight: 700;
    font-size: 14px;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    transition: color 0.35s;
  }

  .meta {
    font-size: 12px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ theme }) => theme.muted};
    margin-top: 3px;
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    transition: color 0.35s;
  }
`;

const AdmBadge = styled.span`
  padding: 2px 8px;
  border-radius: 6px;
  background: ${({ theme }) => theme.primary}18;
  color: ${({ theme }) => theme.primary};
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
`;

const ClassBadge = styled.span`
  padding: 2px 8px;
  border-radius: 6px;
  background: #10b98118;
  color: #10b981;
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
`;

const EmptyWards = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;

  svg { opacity: 0.2; margin-bottom: 10px; }
  p { margin: 0; font-size: 14px; font-weight: 600; }
  small { font-size: 12px; }
`;

const LoadingState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 12px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
`;

const Spinner = styled.div`
  width: 36px; height: 36px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  animation: spin 0.8s linear infinite;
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

/* ── Confirm Delete ── */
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
  display: flex; gap: 10px;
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
  width: 44px; height: 44px;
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
   EDIT MODAL SUB-COMPONENT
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
      await onSave(form);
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
              <FieldLabel htmlFor="dp_first_name">
                <FaUser /> First Name <span className="req">*</span>
              </FieldLabel>
              <FieldInput
                id="dp_first_name"
                ref={firstRef}
                value={form.first_name}
                onChange={handleChange("first_name")}
                placeholder="e.g. Abena"
                $error={!!errors.first_name}
              />
              {errors.first_name && <FieldError>{errors.first_name}</FieldError>}
            </FormField>

            <FormField>
              <FieldLabel htmlFor="dp_last_name">
                <FaUser /> Last Name <span className="req">*</span>
              </FieldLabel>
              <FieldInput
                id="dp_last_name"
                value={form.last_name}
                onChange={handleChange("last_name")}
                placeholder="e.g. Boateng"
                $error={!!errors.last_name}
              />
              {errors.last_name && <FieldError>{errors.last_name}</FieldError>}
            </FormField>

            <FormField className="full">
              <FieldLabel htmlFor="dp_email">
                <FaEnvelope /> Email <span className="req">*</span>
              </FieldLabel>
              <FieldInput
                id="dp_email"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                placeholder="e.g. abena@email.com"
                $error={!!errors.email}
              />
              {errors.email && <FieldError>{errors.email}</FieldError>}
            </FormField>

            <FormField className="full">
              <FieldLabel htmlFor="dp_phone">
                <FaPhone /> Phone
                <span style={{ color: "#6b7280", fontSize: "10px", marginLeft: 4, textTransform: "none", letterSpacing: 0 }}>(optional)</span>
              </FieldLabel>
              <FieldInput
                id="dp_phone"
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

export default function ParentDetailPage() {
  const { parentId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const theme = useTheme();

  const [parent, setParent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    const fetchParent = async () => {
      try {
        const res = await api.get(`/api/parents/${parentId}`);
        setParent(res.data);
      } catch {
        addToast("Failed to load parent details", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchParent();
  }, [parentId]);

  /* ── Save edit ── */
  const saveParent = async (form) => {
    try {
      const res = await api.put(`/api/parents/${parentId}`, form);
      const updated = res.data.parent;
      // Merge while preserving wards
      setParent(prev => ({ ...prev, ...updated }));
      addToast("Parent updated successfully", "success");
      setShowEdit(false);
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to update parent", "error");
      throw err; // keep modal open
    }
  };

  /* ── Delete ── */
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/parents/${parentId}`);
      addToast("Parent deleted successfully", "success");
      navigate("/admin/parents");
    } catch {
      addToast("Failed to delete parent", "error");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return (
    <Page><LoadingState><Spinner /> Loading parent details…</LoadingState></Page>
  );
  if (!parent) return (
    <Page><LoadingState>Parent not found.</LoadingState></Page>
  );

  const initials = `${parent.first_name?.[0] || 'P'}${parent.last_name?.[0] || ''}`.toUpperCase();

  return (
    <Page>
      <TopBar>
        <BackBtn onClick={() => navigate("/admin/parents")}>
          <FaArrowLeft size={12} /> Back to Parents
        </BackBtn>
      </TopBar>

      <MainGrid>
        {/* Left: Profile Card */}
        <div>
          <Card>
            <ProfileBanner>
              <BigAvatar>{initials}</BigAvatar>
              <ProfileName>{parent.first_name} {parent.last_name}</ProfileName>
              <ProfileRole>Parent / Guardian</ProfileRole>
            </ProfileBanner>

            <InfoBody>
              <InfoRow $c="#ec4899">
                <div className="icon"><FaEnvelope size={14} /></div>
                <div>
                  <div className="label">Email</div>
                  <div className="value">{parent.email || "—"}</div>
                </div>
              </InfoRow>

              <InfoRow $c="#f59e0b">
                <div className="icon"><FaPhone size={14} /></div>
                <div>
                  <div className="label">Phone</div>
                  <div className="value">{parent.phone || "—"}</div>
                </div>
              </InfoRow>

              <InfoRow $c="#3b82f6">
                <div className="icon"><FaChild size={14} /></div>
                <div>
                  <div className="label">Wards Linked</div>
                  <div className="value">{parent.wards?.length || 0} child{parent.wards?.length !== 1 ? 'ren' : ''}</div>
                </div>
              </InfoRow>
            </InfoBody>

            <CardActions>
              <EditParentBtn onClick={() => setShowEdit(true)}>
                <FaEdit size={13} /> Edit Profile
              </EditParentBtn>
              <DeleteParentBtn onClick={() => setShowConfirm(true)}>
                <FaTrash size={13} /> Delete
              </DeleteParentBtn>
            </CardActions>
          </Card>
        </div>

        {/* Right: Wards */}
        <Card>
          <SectionHead>
            <h3>
              <FaChild size={14} color={theme.primary} />
              Linked Wards (Children)
              <CountBadge>{parent.wards?.length || 0}</CountBadge>
            </h3>
          </SectionHead>

          {!parent.wards || parent.wards.length === 0 ? (
            <WardsBody>
              <EmptyWards>
                <FaChild size={36} />
                <p>No wards linked</p>
                <small>This parent has no students linked to their account</small>
              </EmptyWards>
            </WardsBody>
          ) : (
            <WardsBody>
              {parent.wards.map((ward) => (
                <WardCard key={ward.id}>
                  <WardAvatar>
                    {ward.first_name?.[0]}{ward.last_name?.[0]}
                  </WardAvatar>
                  <WardInfo>
                    <div className="name">{ward.first_name} {ward.last_name}</div>
                    <div className="meta">
                      <AdmBadge>#{ward.admission_no}</AdmBadge>
                      {ward.class_name && (
                        <ClassBadge>
                          <FaGraduationCap size={9} style={{ marginRight: 3 }} />
                          {ward.class_name}
                        </ClassBadge>
                      )}
                      {ward.class_code && <span style={{ fontSize: '11px' }}>({ward.class_code})</span>}
                    </div>
                  </WardInfo>
                </WardCard>
              ))}
            </WardsBody>
          )}
        </Card>
      </MainGrid>

      {/* ── Edit Modal ── */}
      {showEdit && (
        <EditParentModal
          parent={parent}
          onClose={() => setShowEdit(false)}
          onSave={saveParent}
        />
      )}

      {/* ── Confirm Delete ── */}
      {showConfirm && (
        <Overlay onClick={() => setShowConfirm(false)}>
          <ConfirmModal onClick={e => e.stopPropagation()}>
            <h3>Delete Parent Account?</h3>
            <p>
              This will permanently remove <strong>{parent.first_name} {parent.last_name}</strong> and unlink all their wards.
              This action cannot be undone.
            </p>
            <ModalActions>
              <CancelBtn onClick={() => setShowConfirm(false)}>Cancel</CancelBtn>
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