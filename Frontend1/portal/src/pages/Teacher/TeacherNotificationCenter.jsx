


// // src/pages/Teacher/TeacherNotificationCenter.jsx
// import React, { useEffect, useState } from 'react';
// import styled, { keyframes } from 'styled-components';
// import { useNavigate } from 'react-router-dom';
// import {
//   FaBell, FaTrash, FaCalendarAlt, FaEnvelope,
//   FaEnvelopeOpen, FaCheckDouble, FaFilter,
//   FaExclamationCircle,
// } from 'react-icons/fa';
// import api from '../../api/api';
// import { useToast } from '../../components/Global/Toast';

// const fadeUp = keyframes`
//   from { opacity: 0; transform: translateY(14px); }
//   to   { opacity: 1; transform: translateY(0); }
// `;
// const shimmer = keyframes`
//   0%   { background-position: 100% 0; }
//   100% { background-position: -100% 0; }
// `;
// const pulse = keyframes`
//   0%, 100% { box-shadow: 0 0 0 0 rgba(59,130,246,0.4); }
//   50%       { box-shadow: 0 0 0 6px rgba(59,130,246,0); }
// `;

// const PRIORITY = {
//   urgent: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', label: '#ef4444', text: 'Urgent' },
//   high: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', label: '#f59e0b', text: 'High' },
//   normal: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', label: '#3b82f6', text: 'Normal' },
//   low: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)', label: '#10b981', text: 'Low' },
// };

// export default function TeacherNotificationCenter() {
//   const navigate = useNavigate();
//   const { addToast } = useToast();

//   const [notifications, setNotifications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [deleting, setDeleting] = useState(null);
//   const [confirmDelete, setConfirmDelete] = useState(null);
//   const [filter, setFilter] = useState('all'); // all | unread | read

//   const [deletingAll, setDeletingAll] = useState(false);

//   const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);


//   const softDeleteAll = async () => {
//     if (!notifications.length) return;

//     setDeletingAll(true);

//     try {
//       await Promise.all(
//         notifications.map((n) =>
//           api.delete(`/api/notifications/soft/${n.id}`)
//         )
//       );

//       setNotifications([]);

//       addToast(
//         "All announcements removed",
//         "success"
//       );
//     } catch {
//       addToast(
//         "Failed to remove announcements",
//         "error"
//       );
//     } finally {
//       setDeletingAll(false);
//     }
//   };

//   useEffect(() => { fetchNotifications(); }, []);

//   const fetchNotifications = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get('/api/notifications');
//       setNotifications(res.data.notifications || []);
//     } catch {
//       addToast('Failed to load announcements', 'error');
//     } finally { setLoading(false); }
//   };

//   const openNotification = async (notif) => {
//     try {
//       if (!notif.is_read) {
//         await api.patch(`/api/notifications/${notif.id}/read`);
//         setNotifications(prev =>
//           prev.map(n => n.id === notif.id ? { ...n, is_read: true } : n)
//         );
//       }
//       navigate(`/teacher/announcement/${notif.id}`);
//     } catch {
//       addToast('Failed to open announcement', 'error');
//     }
//   };

//   const deleteNotification = async (id) => {
//     setDeleting(id);
//     try {
//       await api.delete(`/api/notifications/soft/${id}`);
//       setNotifications(prev => prev.filter(n => n.id !== id));
//       addToast('Announcement removed', 'success');
//       setConfirmDelete(null);
//     } catch {
//       addToast('Failed to remove announcement', 'error');
//     } finally { setDeleting(null); }
//   };

//   const markAllRead = async () => {
//     const unread = notifications.filter(n => !n.is_read);
//     if (!unread.length) return;
//     try {
//       await Promise.all(unread.map(n => api.patch(`/api/notifications/${n.id}/read`)));
//       setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
//       addToast('All marked as read', 'success');
//     } catch {
//       addToast('Failed to mark all as read', 'error');
//     }
//   };

//   const unreadCount = notifications.filter(n => !n.is_read).length;
//   const readCount = notifications.filter(n => n.is_read).length;

//   const visible = notifications.filter(n =>
//     filter === 'all' ? true :
//       filter === 'unread' ? !n.is_read :
//         n.is_read
//   );

//   return (
//     <Page>
//       <Wrapper>

//         {/* ── Header ── */}
//         <PageHeader>
//           <HeaderLeft>
//             <PageIcon>
//               <FaBell />
//               {unreadCount > 0 && <NotifBubble>{unreadCount}</NotifBubble>}
//             </PageIcon>
//             <div>
//               <PageTitle>Announcements</PageTitle>
//               <PageSub>School updates and important notices</PageSub>
//             </div>
//           </HeaderLeft>

//           {/* {unreadCount > 0 && (
//             <MarkAllBtn onClick={markAllRead}>
//               <FaCheckDouble size={12} /> Mark all read
//             </MarkAllBtn>
//           )} */}

//           <HeaderActions>
//             {notifications.length > 0 && (
//               <DeleteAllBtn
//                 onClick={softDeleteAll}
//                 disabled={deletingAll}
//               >
//                 <FaTrash size={12} />
//                 {deletingAll
//                   ? "Removing..."
//                   : "Delete all"}
//               </DeleteAllBtn>
//             )}

//             {unreadCount > 0 && (
//               <MarkAllBtn onClick={markAllRead}>
//                 <FaCheckDouble size={12} />
//                 Mark all read
//               </MarkAllBtn>
//             )}
//           </HeaderActions>


//         </PageHeader>

//         {/* ── Stats / Filter Tabs ── */}
//         <TabRow>
//           <Tab active={filter === 'all'} onClick={() => setFilter('all')}>
//             <FaBell size={11} /> All
//             <TabCount>{notifications.length}</TabCount>
//           </Tab>
//           <Tab active={filter === 'unread'} onClick={() => setFilter('unread')} unread>
//             <FaEnvelope size={11} /> Unread
//             <TabCount unread={unreadCount > 0}>{unreadCount}</TabCount>
//           </Tab>
//           <Tab active={filter === 'read'} onClick={() => setFilter('read')}>
//             <FaEnvelopeOpen size={11} /> Read
//             <TabCount>{readCount}</TabCount>
//           </Tab>
//         </TabRow>

//         {/* ── List Card ── */}
//         <Card>
//           <CardHeader>
//             <CardLabel>
//               <FaFilter size={11} />
//               {filter === 'all' ? `All Announcements (${notifications.length})` :
//                 filter === 'unread' ? `Unread (${unreadCount})` :
//                   `Read (${readCount})`}
//             </CardLabel>
//             <FaCalendarAlt size={13} style={{ opacity: 0.3 }} />
//           </CardHeader>

//           {loading ? (
//             <SkeletonBlock>
//               {Array.from({ length: 5 }).map((_, i) => (
//                 <SkeletonRow key={i} delay={i * 0.07} />
//               ))}
//             </SkeletonBlock>
//           ) : visible.length === 0 ? (
//             <EmptyState>
//               {filter === 'unread'
//                 ? <><FaCheckDouble size={38} /><p>All caught up!</p><small>No unread announcements</small></>
//                 : <><FaBell size={38} /><p>No announcements</p><small>Check back later for updates</small></>
//               }
//             </EmptyState>
//           ) : (
//             <NList>
//               {visible.map((notif, i) => {
//                 const p = PRIORITY[notif.priority] || PRIORITY.normal;
//                 return (
//                   <NItem
//                     key={notif.id}
//                     unread={!notif.is_read}
//                     priority={notif.priority}
//                     style={{ animationDelay: `${i * 0.05}s` }}
//                     onClick={() => openNotification(notif)}
//                   >
//                     {/* unread pulse dot */}
//                     {!notif.is_read && <PulseDot />}

//                     <NLeft>
//                       <NIcon unread={!notif.is_read}>
//                         {notif.is_read
//                           ? <FaEnvelopeOpen size={14} />
//                           : <FaEnvelope size={14} />
//                         }
//                       </NIcon>
//                       <NBody>
//                         <NTitle unread={!notif.is_read}>{notif.title}</NTitle>
//                         <NTagRow>
//                           {notif.priority && notif.priority !== 'normal' && (
//                             <NPriority priority={notif.priority}>
//                               {notif.priority === 'urgent' && <FaExclamationCircle size={9} />}
//                               {p.text}
//                             </NPriority>
//                           )}
//                           <NDate>
//                             {notif.created_at
//                               ? new Date(notif.created_at).toLocaleDateString('en-GB', {
//                                 day: 'numeric', month: 'short', year: 'numeric',
//                               })
//                               : '—'}
//                           </NDate>
//                           {notif.is_read && <ReadTag><FaEnvelopeOpen size={9} /> Read</ReadTag>}
//                         </NTagRow>
//                         {notif.message && (
//                           <NPreview>
//                             {notif.message.substring(0, 110)}{notif.message.length > 110 ? '…' : ''}
//                           </NPreview>
//                         )}
//                       </NBody>
//                     </NLeft>

//                     <DelBtn
//                       onClick={e => { e.stopPropagation(); setConfirmDelete(notif.id); }}
//                       disabled={deleting === notif.id}
//                       title="Remove from my list"
//                     >
//                       <FaTrash size={11} />
//                     </DelBtn>
//                   </NItem>
//                 );
//               })}
//             </NList>
//           )}
//         </Card>
//       </Wrapper>

//       {/* ── Confirm Delete ── */}
//       {confirmDelete !== null && (
//         <Backdrop onClick={() => setConfirmDelete(null)}>
//           <Modal onClick={e => e.stopPropagation()}>
//             <ModalIcon><FaTrash /></ModalIcon>
//             <ModalTitle>Remove Announcement?</ModalTitle>
//             <ModalText>
//               This will delete the announcement from your list only. You won't see it again unless it's reposted.
//             </ModalText>
//             <ModalActions>
//               <MCancelBtn onClick={() => setConfirmDelete(null)}>Cancel</MCancelBtn>
//               <MDelBtn
//                 disabled={deleting === confirmDelete}
//                 onClick={() => deleteNotification(confirmDelete)}
//               >
//                 {deleting === confirmDelete ? 'Removing…' : 'Yes, Remove'}
//               </MDelBtn>
//             </ModalActions>
//           </Modal>
//         </Backdrop>
//       )}

//       {/* ── Confirm Delete All ── */}
//       {confirmDeleteAll && (
//         <Backdrop
//           onClick={() =>
//             setConfirmDeleteAll(false)
//           }
//         >
//           <Modal
//             onClick={(e) =>
//               e.stopPropagation()
//             }
//           >
//             <ModalIcon>
//               <FaTrash />
//             </ModalIcon>

//             <ModalTitle>
//               Delete All Announcements?
//             </ModalTitle>

//             <ModalText>
//               This will remove all announcements
//               from your list only. You can’t undo
//               this action.
//             </ModalText>

//             <ModalActions>
//               <MCancelBtn
//                 onClick={() =>
//                   setConfirmDeleteAll(false)
//                 }
//               >
//                 Cancel
//               </MCancelBtn>

//               <MDelBtn
//                 disabled={deletingAll}
//                 onClick={async () => {
//                   await softDeleteAll();
//                   setConfirmDeleteAll(false);
//                 }}
//               >
//                 {deletingAll
//                   ? "Removing…"
//                   : "Yes, Delete All"}
//               </MDelBtn>
//             </ModalActions>
//           </Modal>
//         </Backdrop>
//       )}
//     </Page>
//   );
// }

// /* ══════════════════════════════════════════ STYLES */

// const Page = styled.div`
//   min-height: 100vh; padding: 28px 32px;
//   background: ${({ theme }) => theme.background};
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s, color 0.35s;
//   @media (max-width: 768px) { padding: 20px 16px; }
//   @media (max-width: 480px) { padding: 16px 12px; }
// `;

// const Wrapper = styled.div`max-width: 820px; margin: 0 auto;`;

// const PageHeader = styled.div`
//   display: flex; justify-content: space-between; align-items: center;
//   margin-bottom: 24px; gap: 12px; flex-wrap: wrap;
// `;

// const HeaderLeft = styled.div`display: flex; align-items: center; gap: 14px;`;

// const PageIcon = styled.div`
//   position: relative;
//   width: 52px; height: 52px; border-radius: 16px; flex-shrink: 0;
//   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
//   color: #fff; display: grid; place-items: center; font-size: 22px;
//   box-shadow: 0 6px 20px ${({ theme }) => theme.primary}44;
// `;

// const NotifBubble = styled.div`
//   position: absolute; top: -5px; right: -5px;
//   min-width: 20px; height: 20px; border-radius: 999px; padding: 0 5px;
//   background: #ef4444; color: #fff; font-size: 10px; font-weight: 800;
//   font-family: 'Sora', sans-serif; display: grid; place-items: center;
//   border: 2px solid ${({ theme }) => theme.background};
//   animation: ${pulse} 2s ease infinite;
// `;

// const PageTitle = styled.h1`
//   margin: 0; font-size: clamp(1.3rem, 4vw, 1.8rem); font-weight: 800;
//   font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
//   transition: color 0.35s;
// `;

// const PageSub = styled.p`
//   margin: 2px 0 0; font-size: 13px; color: ${({ theme }) => theme.muted};
//   font-family: 'JetBrains Mono', monospace;
// `;

// const MarkAllBtn = styled.button`
//   display: flex; align-items: center; gap: 7px;
//   padding: 9px 16px; border-radius: 11px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.surface};
//   color: ${({ theme }) => theme.primary}; font-size: 13px; font-weight: 700;
//   font-family: 'Sora', sans-serif; cursor: pointer; transition: all 0.2s;
//   &:hover { background: ${({ theme }) => theme.primary}18; border-color: ${({ theme }) => theme.primary}; }
// `;

// /* Filter Tabs */
// const TabRow = styled.div`
//   display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap;
// `;

// const Tab = styled.button`
//   display: flex; align-items: center; gap: 6px;
//   padding: 9px 16px; border-radius: 12px; cursor: pointer;
//   font-size: 13px; font-weight: 700; font-family: 'Sora', sans-serif;
//   border: 1px solid ${({ active, theme }) => active ? theme.primary : theme.border};
//   background: ${({ active, theme }) => active ? `${theme.primary}18` : theme.surface};
//   color: ${({ active, theme }) => active ? theme.primary : theme.muted};
//   transition: all 0.2s;
//   &:hover { border-color: ${({ theme }) => theme.primary}; color: ${({ theme }) => theme.primary}; }
// `;

// const TabCount = styled.span`
//   display: inline-flex; align-items: center; justify-content: center;
//   min-width: 22px; height: 22px; border-radius: 999px; padding: 0 6px;
//   font-size: 11px; font-weight: 800; font-family: 'JetBrains Mono', monospace;
//   background: ${({ unread }) => unread ? 'rgba(239,68,68,0.12)' : ({ theme }) => theme.backgroundAlt};
//   color: ${({ unread }) => unread ? '#ef4444' : 'inherit'};
// `;

// /* Card */
// const Card = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 20px; overflow: hidden;
//   box-shadow: ${({ theme }) => theme.shadowCard};
//   transition: background 0.35s, border-color 0.35s;
// `;

// const CardHeader = styled.div`
//   display: flex; align-items: center; justify-content: space-between;
//   padding: 16px 20px; border-bottom: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   transition: background 0.35s;
// `;

// const CardLabel = styled.div`
//   font-size: 11.5px; font-weight: 700; font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase; letter-spacing: 0.07em;
//   color: ${({ theme }) => theme.muted}; display: flex; align-items: center; gap: 7px;
// `;

// /* Notification items */
// const NList = styled.div`display: flex; flex-direction: column;`;

// const NItem = styled.div`
//   position: relative;
//   display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
//   padding: 16px 20px; cursor: pointer;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   background: ${({ unread, theme }) => unread ? `${theme.primary}06` : 'transparent'};
//   border-left: 3px solid ${({ unread, priority, theme }) =>
//     unread ? (PRIORITY[priority]?.label || theme.primary) : 'transparent'};
//   animation: ${fadeUp} 0.35s ease both;
//   transition: background 0.2s, border-color 0.35s;

//   &:last-child { border-bottom: none; }
//   &:hover { background: ${({ theme }) => theme.hoverBg}; }

//   @media (max-width: 480px) { padding: 14px 16px; }
// `;

// const PulseDot = styled.div`
//   position: absolute; left: -2px; top: 50%; transform: translateY(-50%);
//   width: 8px; height: 8px; border-radius: 50%;
//   background: ${({ theme }) => theme.primary};
//   box-shadow: 0 0 0 2px ${({ theme }) => theme.background};
// `;

// const NLeft = styled.div`display: flex; gap: 12px; flex: 1; min-width: 0;`;

// const NIcon = styled.div`
//   width: 38px; height: 38px; border-radius: 12px; flex-shrink: 0;
//   display: grid; place-items: center; margin-top: 1px;
//   background: ${({ unread, theme }) => unread ? `${theme.primary}18` : theme.backgroundAlt};
//   color: ${({ unread, theme }) => unread ? theme.primary : theme.muted};
//   transition: background 0.35s;
// `;

// const NBody = styled.div`flex: 1; min-width: 0;`;

// const NTitle = styled.h4`
//   margin: 0 0 6px; font-size: 14.5px;
//   font-weight: ${({ unread }) => unread ? 800 : 600};
//   font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
//   white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
//   transition: color 0.35s;
// `;

// const NTagRow = styled.div`display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 5px;`;

// const NPriority = styled.span`
//   display: inline-flex; align-items: center; gap: 4px;
//   padding: 2px 8px; border-radius: 20px; font-size: 10.5px; font-weight: 700;
//   font-family: 'JetBrains Mono', monospace;
//   background: ${({ priority }) => PRIORITY[priority]?.bg || PRIORITY.normal.bg};
//   color: ${({ priority }) => PRIORITY[priority]?.label || PRIORITY.normal.label};
//   border: 1px solid ${({ priority }) => PRIORITY[priority]?.border || PRIORITY.normal.border};
// `;

// const NDate = styled.span`
//   font-size: 11.5px; color: ${({ theme }) => theme.muted};
//   font-family: 'JetBrains Mono', monospace;
// `;

// const ReadTag = styled.span`
//   display: inline-flex; align-items: center; gap: 4px;
//   font-size: 10.5px; font-weight: 600; font-family: 'JetBrains Mono', monospace;
//   color: #10b981; background: rgba(16,185,129,0.1);
//   padding: 2px 8px; border-radius: 20px; border: 1px solid rgba(16,185,129,0.2);
// `;

// const NPreview = styled.p`
//   margin: 0; font-size: 13px; line-height: 1.55;
//   color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
//   display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
// `;

// const DelBtn = styled.button`
//   width: 32px; height: 32px; border-radius: 9px; flex-shrink: 0;
//   border: 1px solid rgba(239,68,68,0.2); background: rgba(239,68,68,0.08);
//   color: #ef4444; display: grid; place-items: center; cursor: pointer;
//   transition: background 0.2s, transform 0.15s; margin-top: 2px;
//   &:hover { background: rgba(239,68,68,0.18); transform: translateY(-1px); }
//   &:disabled { opacity: 0.5; cursor: not-allowed; }
// `;

// /* Skeleton */
// const SkeletonBlock = styled.div`padding: 12px 20px; display: flex; flex-direction: column; gap: 10px;`;
// const SkeletonRow = styled.div`
//   height: 72px; border-radius: 12px;
//   background: linear-gradient(90deg,
//     ${({ theme }) => theme.backgroundAlt} 25%,
//     ${({ theme }) => theme.border} 50%,
//     ${({ theme }) => theme.backgroundAlt} 75%
//   );
//   background-size: 400% 100%;
//   animation: ${shimmer} 1.4s ease infinite;
//   animation-delay: ${({ delay }) => delay}s;
// `;

// const EmptyState = styled.div`
//   text-align: center; padding: 64px 20px;
//   color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
//   svg { opacity: 0.2; margin-bottom: 14px; }
//   p { margin: 0 0 5px; font-size: 15px; font-weight: 700; color: ${({ theme }) => theme.text}; }
//   small { font-size: 13px; }
// `;

// /* Modal */
// const Backdrop = styled.div`
//   position: fixed; inset: 0; background: rgba(0,0,0,0.55);
//   backdrop-filter: blur(7px); display: grid; place-items: center;
//   z-index: 2000; padding: 16px;
// `;

// const Modal = styled.div`
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 22px; padding: 32px 28px;
//   max-width: 390px; width: 100%; text-align: center;
//   box-shadow: ${({ theme }) => theme.shadowStrong};
//   transition: background 0.35s;
// `;

// const ModalIcon = styled.div`
//   width: 58px; height: 58px; border-radius: 18px; margin: 0 auto 18px;
//   display: grid; place-items: center; font-size: 20px;
//   background: rgba(239,68,68,0.12); color: #ef4444;
// `;

// const ModalTitle = styled.h3`
//   margin: 0 0 10px; font-size: 1.1rem; font-weight: 800;
//   font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
// `;

// const ModalText = styled.p`
//   margin: 0 0 24px; font-size: 14px; line-height: 1.7;
//   color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
// `;

// const ModalActions = styled.div`
//   display: flex; gap: 12px;
//   @media (max-width: 400px) { flex-direction: column; }
// `;

// const MCancelBtn = styled.button`
//   flex: 1; padding: 12px; border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.backgroundAlt};
//   color: ${({ theme }) => theme.text}; font-size: 14px; font-weight: 600;
//   font-family: 'Sora', sans-serif; cursor: pointer; transition: background 0.2s;
//   &:hover { background: ${({ theme }) => theme.hoverBg}; }
// `;

// const MDelBtn = styled.button`
//   flex: 1; padding: 12px; border-radius: 12px; border: none;
//   background: linear-gradient(135deg, #ef4444, #dc2626); color: #fff;
//   font-size: 14px; font-weight: 700; font-family: 'Sora', sans-serif;
//   cursor: pointer; transition: opacity 0.2s, transform 0.15s;
//   &:hover { opacity: 0.88; transform: translateY(-1px); }
//   &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
// `;


// const HeaderActions = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   margin-left: auto;
//   flex-wrap: wrap;

//   @media (max-width: 768px) {
//     width: 100%;
//     justify-content: flex-end;
//   }

//   @media (max-width: 480px) {
//     gap: 8px;
//   }
// `;

// const DeleteAllBtn = styled.button`
//   display: flex;
//   align-items: center;
//   gap: 7px;

//   padding: 9px 16px;

//   border-radius: 11px;

//   border: 1px solid rgba(239,68,68,0.25);

//   background: rgba(239,68,68,0.08);

//   color: #ef4444;

//   font-size: 13px;
//   font-weight: 700;

//   font-family: "Sora", sans-serif;

//   cursor: pointer;

//   transition: all 0.2s;

//   &:hover {
//     background: rgba(239,68,68,0.16);
//     border-color: #ef4444;
//   }

//   &:disabled {
//     opacity: 0.6;
//     cursor: not-allowed;
//   }

//   @media (max-width: 480px) {
//     flex: 1;
//     justify-content: center;
//   }
// `;



// src/pages/Teacher/TeacherNotificationCenter.jsx
import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import {
  FaBell, FaTrash, FaCalendarAlt, FaEnvelope,
  FaEnvelopeOpen, FaCheckDouble, FaFilter,
  FaExclamationCircle,
} from 'react-icons/fa';
import api from '../../api/api';
import { useToast } from '../../components/Global/Toast';

/* ══════════════════════════════════════════
   ANIMATIONS
══════════════════════════════════════════ */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(59,130,246,0.4); }
  50%       { box-shadow: 0 0 0 6px rgba(59,130,246,0); }
`;

/* ══════════════════════════════════════════
   PRIORITY STYLES
══════════════════════════════════════════ */

const PRIORITY = {
  urgent: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', label: '#ef4444', text: 'Urgent' },
  high: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', label: '#f59e0b', text: 'High' },
  normal: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', label: '#3b82f6', text: 'Normal' },
  low: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)', label: '#10b981', text: 'Low' },
};

/* ══════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════ */

export default function TeacherNotificationCenter() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);   // single-item id
  const [deletingAll, setDeletingAll] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);   // single-item id
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);
  const [filter, setFilter] = useState('all');  // all | unread | read

  useEffect(() => { fetchNotifications(); }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/notifications');
      setNotifications(res.data.notifications || []);
    } catch {
      addToast('Failed to load announcements', 'error');
    } finally {
      setLoading(false);
    }
  };

  const openNotification = async (notif) => {
    try {
      if (!notif.is_read) {
        await api.patch(`/api/notifications/${notif.id}/read`);
        setNotifications(prev =>
          prev.map(n => n.id === notif.id ? { ...n, is_read: true } : n)
        );
      }
      navigate(`/teacher/announcement/${notif.id}`);
    } catch {
      addToast('Failed to open announcement', 'error');
    }
  };

  const deleteNotification = async (id) => {
    setDeleting(id);
    try {
      await api.delete(`/api/notifications/soft/${id}`);
      setNotifications(prev => prev.filter(n => n.id !== id));
      addToast('Announcement removed', 'success');
      setConfirmDelete(null);
    } catch {
      addToast('Failed to remove announcement', 'error');
    } finally {
      setDeleting(null);
    }
  };

  /* Called only after the confirmation modal is accepted */
  const softDeleteAll = async () => {
    if (!notifications.length) return;
    setDeletingAll(true);
    try {
      await Promise.all(
        notifications.map(n => api.delete(`/api/notifications/soft/${n.id}`))
      );
      setNotifications([]);
      addToast('All announcements removed', 'success');
      setConfirmDeleteAll(false);
    } catch {
      addToast('Failed to remove announcements', 'error');
    } finally {
      setDeletingAll(false);
    }
  };

  const markAllRead = async () => {
    const unread = notifications.filter(n => !n.is_read);
    if (!unread.length) return;
    try {
      await Promise.all(unread.map(n => api.patch(`/api/notifications/${n.id}/read`)));
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      addToast('All marked as read', 'success');
    } catch {
      addToast('Failed to mark all as read', 'error');
    }
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;
  const readCount = notifications.filter(n => n.is_read).length;

  const visible = notifications.filter(n =>
    filter === 'all' ? true :
      filter === 'unread' ? !n.is_read :
        n.is_read
  );

  return (
    <Page>
      <Wrapper>

        {/* ── HEADER ── */}
        <PageHeader>
          {/* Left: icon + title */}
          <HeaderLeft>
            <PageIcon>
              <FaBell />
              {unreadCount > 0 && <NotifBubble>{unreadCount}</NotifBubble>}
            </PageIcon>

            <TitleGroup>
              <PageTitle>Announcements</PageTitle>
              <PageSub>School updates and important notices</PageSub>
            </TitleGroup>
          </HeaderLeft>

          {/* Right: action buttons — only shown when relevant */}
          <HeaderActions>
            {unreadCount > 0 && (
              <MarkAllBtn onClick={markAllRead}>
                <FaCheckDouble size={12} />
                Mark all read
              </MarkAllBtn>
            )}

            {notifications.length > 0 && (
              <DeleteAllBtn
                onClick={() => setConfirmDeleteAll(true)}
                disabled={deletingAll}
              >
                <FaTrash size={12} />
                Remove all
              </DeleteAllBtn>
            )}
          </HeaderActions>
        </PageHeader>

        {/* ── FILTER TABS ── */}
        <TabRow>
          <Tab active={filter === 'all'} onClick={() => setFilter('all')}>
            <FaBell size={11} /> All
            <TabCount>{notifications.length}</TabCount>
          </Tab>

          <Tab active={filter === 'unread'} onClick={() => setFilter('unread')}>
            <FaEnvelope size={11} /> Unread
            <TabCount unread={unreadCount > 0}>{unreadCount}</TabCount>
          </Tab>

          <Tab active={filter === 'read'} onClick={() => setFilter('read')}>
            <FaEnvelopeOpen size={11} /> Read
            <TabCount>{readCount}</TabCount>
          </Tab>
        </TabRow>

        {/* ── LIST CARD ── */}
        <Card>
          <CardHeader>
            <CardLabel>
              <FaFilter size={11} />
              {filter === 'all'
                ? `All Announcements (${notifications.length})`
                : filter === 'unread'
                  ? `Unread (${unreadCount})`
                  : `Read (${readCount})`}
            </CardLabel>
            <FaCalendarAlt size={13} style={{ opacity: 0.3 }} />
          </CardHeader>

          {loading ? (
            <SkeletonBlock>
              {Array.from({ length: 5 }).map((_, i) => (
                <SkeletonRow key={i} delay={i * 0.07} />
              ))}
            </SkeletonBlock>
          ) : visible.length === 0 ? (
            <EmptyState>
              {filter === 'unread' ? (
                <><FaCheckDouble size={38} /><p>All caught up!</p><small>No unread announcements</small></>
              ) : (
                <><FaBell size={38} /><p>No announcements</p><small>Check back later for updates</small></>
              )}
            </EmptyState>
          ) : (
            <NList>
              {visible.map((notif, i) => {
                const p = PRIORITY[notif.priority] || PRIORITY.normal;
                return (
                  <NItem
                    key={notif.id}
                    unread={!notif.is_read}
                    priority={notif.priority}
                    style={{ animationDelay: `${i * 0.05}s` }}
                    onClick={() => openNotification(notif)}
                  >
                    {!notif.is_read && <PulseDot />}

                    <NLeft>
                      <NIcon unread={!notif.is_read}>
                        {notif.is_read
                          ? <FaEnvelopeOpen size={14} />
                          : <FaEnvelope size={14} />
                        }
                      </NIcon>

                      <NBody>
                        <NTitle unread={!notif.is_read}>{notif.title}</NTitle>

                        <NTagRow>
                          {notif.priority && notif.priority !== 'normal' && (
                            <NPriority priority={notif.priority}>
                              {notif.priority === 'urgent' && <FaExclamationCircle size={9} />}
                              {p.text}
                            </NPriority>
                          )}
                          <NDate>
                            {notif.created_at
                              ? new Date(notif.created_at).toLocaleDateString('en-GB', {
                                day: 'numeric', month: 'short', year: 'numeric',
                              })
                              : '—'}
                          </NDate>
                          {notif.is_read && (
                            <ReadTag><FaEnvelopeOpen size={9} /> Read</ReadTag>
                          )}
                        </NTagRow>

                        {notif.message && (
                          <NPreview>
                            {notif.message.substring(0, 110)}
                            {notif.message.length > 110 ? '…' : ''}
                          </NPreview>
                        )}
                      </NBody>
                    </NLeft>

                    <DelBtn
                      onClick={e => { e.stopPropagation(); setConfirmDelete(notif.id); }}
                      disabled={deleting === notif.id}
                      title="Remove from my list"
                    >
                      <FaTrash size={11} />
                    </DelBtn>
                  </NItem>
                );
              })}
            </NList>
          )}
        </Card>
      </Wrapper>

      {/* ── CONFIRM DELETE SINGLE ── */}
      {confirmDelete !== null && (
        <Backdrop onClick={() => setConfirmDelete(null)}>
          <Modal onClick={e => e.stopPropagation()}>
            <ModalIcon><FaTrash /></ModalIcon>
            <ModalTitle>Remove Announcement?</ModalTitle>
            <ModalText>
              This will remove the announcement from your list only.
              You won't see it again unless it's reposted.
            </ModalText>
            <ModalActions>
              <MCancelBtn onClick={() => setConfirmDelete(null)}>Cancel</MCancelBtn>
              <MDelBtn
                disabled={deleting === confirmDelete}
                onClick={() => deleteNotification(confirmDelete)}
              >
                {deleting === confirmDelete ? 'Removing…' : 'Yes, Remove'}
              </MDelBtn>
            </ModalActions>
          </Modal>
        </Backdrop>
      )}

      {/* ── CONFIRM DELETE ALL ── */}
      {confirmDeleteAll && (
        <Backdrop onClick={() => setConfirmDeleteAll(false)}>
          <Modal onClick={e => e.stopPropagation()}>
            <ModalIconLarge>
              <FaTrash />
            </ModalIconLarge>

            <ModalTitle>Clear all announcements?</ModalTitle>

            <ModalText>
              You have <strong>{notifications.length}</strong> announcement
              {notifications.length !== 1 ? 's' : ''} in your inbox.
              Removing them clears your view only — they won't be deleted
              for anyone else. This can't be undone.
            </ModalText>

            <ModalCountRow>
              {unreadCount > 0 && (
                <ModalBadge type="unread">
                  <FaEnvelope size={10} />
                  {unreadCount} unread
                </ModalBadge>
              )}
              {readCount > 0 && (
                <ModalBadge type="read">
                  <FaEnvelopeOpen size={10} />
                  {readCount} read
                </ModalBadge>
              )}
            </ModalCountRow>

            <ModalActions>
              <MCancelBtn onClick={() => setConfirmDeleteAll(false)}>
                Keep them
              </MCancelBtn>
              <MDelBtn disabled={deletingAll} onClick={softDeleteAll}>
                {deletingAll ? 'Removing…' : 'Yes, clear all'}
              </MDelBtn>
            </ModalActions>
          </Modal>
        </Backdrop>
      )}
    </Page>
  );
}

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

const Wrapper = styled.div`
  max-width: 820px;
  margin: 0 auto;
`;

/* Header: icon+title left, buttons right.
   Below 600px collapses to two stacked rows. */
const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
`;

const PageIcon = styled.div`
  position: relative;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  flex-shrink: 0;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.primary},
    ${({ theme }) => theme.primary2}
  );
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 22px;
  box-shadow: 0 6px 20px ${({ theme }) => theme.primary}44;
`;

const NotifBubble = styled.div`
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 20px;
  height: 20px;
  border-radius: 999px;
  padding: 0 5px;
  background: #ef4444;
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  display: grid;
  place-items: center;
  border: 2px solid ${({ theme }) => theme.background};
  animation: ${pulse} 2s ease infinite;
`;

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const PageTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.3rem, 4vw, 1.8rem);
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
`;

/* Action buttons — right side of header.
   On mobile: stretch full width, buttons share space equally. */
const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;

  @media (max-width: 600px) {
    width: 100%;
    flex-direction: row;
    justify-content: stretch;

    & > * {
      flex: 1;
      justify-content: center;
    }
  }

  @media (max-width: 360px) {
    flex-direction: column;

    & > * {
      width: 100%;
    }
  }
`;

const MarkAllBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: 11px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.primary};
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;

  &:hover {
    background: ${({ theme }) => theme.primary}18;
    border-color: ${({ theme }) => theme.primary};
  }
`;

const DeleteAllBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: 11px;
  border: 1px solid rgba(239, 68, 68, 0.25);
  background: rgba(239, 68, 68, 0.08);
  color: #ef4444;
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;

  &:hover {
    background: rgba(239, 68, 68, 0.16);
    border-color: #ef4444;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

/* Filter Tabs */
const TabRow = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

const Tab = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 16px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  border: 1px solid ${({ active, theme }) => active ? theme.primary : theme.border};
  background: ${({ active, theme }) => active ? `${theme.primary}18` : theme.surface};
  color: ${({ active, theme }) => active ? theme.primary : theme.muted};
  transition: all 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
`;

const TabCount = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  border-radius: 999px;
  padding: 0 6px;
  font-size: 11px;
  font-weight: 800;
  font-family: 'JetBrains Mono', monospace;
  background: ${({ unread, theme }) =>
    unread ? 'rgba(239,68,68,0.12)' : theme.backgroundAlt};
  color: ${({ unread }) => unread ? '#ef4444' : 'inherit'};
`;

/* Card */
const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  transition: background 0.35s;
`;

const CardLabel = styled.div`
  font-size: 11.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  gap: 7px;
`;

/* Notification items */
const NList = styled.div`display: flex; flex-direction: column;`;

const NItem = styled.div`
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  cursor: pointer;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  background: ${({ unread, theme }) => unread ? `${theme.primary}06` : 'transparent'};
  border-left: 3px solid ${({ unread, priority, theme }) =>
    unread ? (PRIORITY[priority]?.label || theme.primary) : 'transparent'};
  animation: ${fadeUp} 0.35s ease both;
  transition: background 0.2s, border-color 0.35s;

  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.hoverBg}; }

  @media (max-width: 480px) { padding: 14px 16px; }
`;

const PulseDot = styled.div`
  position: absolute;
  left: -2px;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary};
  box-shadow: 0 0 0 2px ${({ theme }) => theme.background};
`;

const NLeft = styled.div`display: flex; gap: 12px; flex: 1; min-width: 0;`;

const NIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 12px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  margin-top: 1px;
  background: ${({ unread, theme }) => unread ? `${theme.primary}18` : theme.backgroundAlt};
  color: ${({ unread, theme }) => unread ? theme.primary : theme.muted};
  transition: background 0.35s;
`;

const NBody = styled.div`flex: 1; min-width: 0;`;

const NTitle = styled.h4`
  margin: 0 0 6px;
  font-size: 14.5px;
  font-weight: ${({ unread }) => unread ? 800 : 600};
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.35s;
`;

const NTagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 5px;
`;

const NPriority = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 20px;
  font-size: 10.5px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  background: ${({ priority }) => PRIORITY[priority]?.bg || PRIORITY.normal.bg};
  color: ${({ priority }) => PRIORITY[priority]?.label || PRIORITY.normal.label};
  border: 1px solid ${({ priority }) => PRIORITY[priority]?.border || PRIORITY.normal.border};
`;

const NDate = styled.span`
  font-size: 11.5px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
`;

const ReadTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  padding: 2px 8px;
  border-radius: 20px;
  border: 1px solid rgba(16, 185, 129, 0.2);
`;

const NPreview = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const DelBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  flex-shrink: 0;
  border: 1px solid rgba(239, 68, 68, 0.2);
  background: rgba(239, 68, 68, 0.08);
  color: #ef4444;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
  margin-top: 2px;

  &:hover { background: rgba(239, 68, 68, 0.18); transform: translateY(-1px); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

/* Skeleton */
const SkeletonBlock = styled.div`
  padding: 12px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const SkeletonRow = styled.div`
  height: 72px;
  border-radius: 12px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.backgroundAlt} 25%,
    ${({ theme }) => theme.border} 50%,
    ${({ theme }) => theme.backgroundAlt} 75%
  );
  background-size: 400% 100%;
  animation: ${shimmer} 1.4s ease infinite;
  animation-delay: ${({ delay }) => delay}s;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 64px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;

  svg { opacity: 0.2; margin-bottom: 14px; }
  p { margin: 0 0 5px; font-size: 15px; font-weight: 700; color: ${({ theme }) => theme.text}; }
  small { font-size: 13px; }
`;

/* Modal */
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

const Modal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 22px;
  padding: 32px 28px;
  max-width: 390px;
  width: 100%;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  transition: background 0.35s;
`;

const ModalIcon = styled.div`
  width: 58px;
  height: 58px;
  border-radius: 18px;
  margin: 0 auto 18px;
  display: grid;
  place-items: center;
  font-size: 20px;
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
`;

/* Larger icon variant used in the "delete all" modal */
const ModalIconLarge = styled(ModalIcon)`
  width: 66px;
  height: 66px;
  font-size: 24px;
  border-radius: 20px;
`;

const ModalTitle = styled.h3`
  margin: 0 0 10px;
  font-size: 1.1rem;
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
`;

const ModalText = styled.p`
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.7;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;

  strong {
    color: ${({ theme }) => theme.text};
    font-weight: 700;
  }
`;

/* Row of unread / read count badges inside the delete-all modal */
const ModalCountRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

const ModalBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;

  ${({ type }) =>
    type === 'unread'
      ? `
    background: rgba(239,68,68,0.1);
    color: #ef4444;
    border: 1px solid rgba(239,68,68,0.25);
  `
      : `
    background: rgba(16,185,129,0.1);
    color: #10b981;
    border: 1px solid rgba(16,185,129,0.25);
  `}
`;

const ModalActions = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: 400px) { flex-direction: column; }
`;

const MCancelBtn = styled.button`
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

const MDelBtn = styled.button`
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
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
`;