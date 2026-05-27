



// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import { Link } from 'react-router-dom';
// import api from '../../api/api';

// // Icons
// import { FaBell, FaTrash, FaTrashAlt } from 'react-icons/fa';

// // ────────────────────────────────────────────────
// // Styled Components
// // ────────────────────────────────────────────────

// const PageContainer = styled.div`
//   padding: 24px;
//   max-width: 1100px;
//   margin: 0 auto;
// `;

// const Title = styled.h1`
//   font-size: 2rem;
//   color: #1a3c34;
//   margin: 0 0 32px 0;
//   display: flex;
//   align-items: center;
//   gap: 12px;
// `;

// const ListSection = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 28px;
//   box-shadow: 0 8px 30px rgba(0,0,0,0.08);
// `;

// const AnnouncementItem = styled.div`
//   display: flex;
//   flex-direction: column;
//   padding: 20px;
//   border-bottom: 1px solid #eee;
//   transition: background 0.2s;

//   &:hover {
//     background: #f8f9fa;
//   }

//   &:last-child {
//     border-bottom: none;
//   }
// `;

// const ItemHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   flex-wrap: wrap;
//   gap: 12px;
// `;

// const ItemTitle = styled(Link)`
//   font-size: 1.3rem;
//   font-weight: 600;
//   color: #1a3c34;
//   text-decoration: none;

//   &:hover {
//     color: #0d6efd;
//   }
// `;

// const ItemMeta = styled.div`
//   color: #666;
//   font-size: 0.9rem;
//   margin-top: 8px;
// `;

// const Actions = styled.div`
//   display: flex;
//   gap: 12px;
// `;

// const ActionButton = styled.button`
//   background: none;
//   border: none;
//   cursor: pointer;
//   font-size: 1.3rem;
//   padding: 6px;
//   transition: color 0.2s;

//   &.soft-delete {
//     color: #ff9800;
//     &:hover { color: #f57c00; }
//   }

//   &.hard-delete {
//     color: #d32f2f;
//     &:hover { color: #b71c1c; }
//   }
// `;

// // ────────────────────────────────────────────────
// // Admin Announcements List with Soft & Hard Delete
// // ────────────────────────────────────────────────

// const AdminMyAnnouncements = () => {
//   const [announcements, setAnnouncements] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAnnouncements = async () => {
//       try {
//         const res = await api.get('/api/notifications');
//         // console.log('RAW API RESPONSE:', res.data); // Debug

//         const all = res.data.notifications || res.data || [];

//         // Filter: only admin-relevant announcements
//         // - No personal (target_user_id)
//         // - Only 'all' or 'admin' target_role
//         const filtered = all.filter(n => 
//           !n.target_user_id && 
//           (n.target_role === 'all' || n.target_role === 'admin')
//         );

//         setAnnouncements(filtered);
//       } catch (err) {
//         console.error("Failed to load:", err);
//         setError("Could not load announcements – check console");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAnnouncements();
//   }, []);

//   const handleSoftDelete = async (id) => {
//     if (!window.confirm("Hide this announcement from your view only?")) return;

//     try {
//       await api.delete(`/api/notifications/soft/${id}`);
//       setAnnouncements(prev => prev.filter(n => n.id !== id));
//       alert("Announcement hidden from your view");
//     } catch (err) {
//       alert("Failed to hide: " + (err.response?.data?.message || "Unknown error"));
//     }
//   };

//   const handleHardDelete = async (id) => {
//     if (!window.confirm("Permanently delete this announcement for EVERYONE? This cannot be undone.")) return;

//     try {
//       await api.delete(`/api/notifications/${id}`); // hard delete
//       setAnnouncements(prev => prev.filter(n => n.id !== id));
//       alert("Announcement permanently deleted");
//     } catch (err) {
//       alert("Failed to delete permanently: " + (err.response?.data?.message || "Unknown error"));
//     }
//   };

//   if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading announcements...</div>;
//   if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;

//   return (
//     <PageContainer>
//       <Title>
//         <FaBell /> My Announcements
//       </Title>

//       <ListSection>
//         {announcements.length === 0 ? (
//           <p style={{ textAlign: 'center', color: '#777', padding: '40px 0' }}>
//             No announcements available.
//           </p>
//         ) : (
//           announcements.map((ann) => (
//             <AnnouncementItem key={ann.id}>
//               <ItemHeader>
//                 <ItemTitle to={`/admin/announcements/${ann.id}`}>
//                   {ann.title || 'Untitled Announcement'}
//                 </ItemTitle>
//                 <Actions>
//                   <ActionButton className="soft-delete" onClick={() => handleSoftDelete(ann.id)} title="Hide from my view">
//                     <FaTrash />
//                   </ActionButton>
//                   <ActionButton className="hard-delete" onClick={() => handleHardDelete(ann.id)} title="Delete for everyone">
//                     <FaTrashAlt />
//                   </ActionButton>
//                 </Actions>
//               </ItemHeader>

//               <div className="meta">
//                 Target: <strong>{ann.target_role === 'all' ? 'All Users' : 'Admins Only'}</strong> • 
//                 Posted: {ann.created_at ? new Date(ann.created_at).toLocaleDateString() : '—'}
//               </div>
//             </AnnouncementItem>
//           ))
//         )}
//       </ListSection>
//     </PageContainer>
//   );
// };

// export default AdminMyAnnouncements;



// src/pages/Admin/AdminMyAnnouncements.jsx
import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';
import api from '../../api/api';
import { useToast } from '../../components/Global/Toast';
import {
  FaBell, FaTrash, FaTrashAlt, FaEnvelopeOpen,
  FaEnvelope, FaCheckDouble, FaFilter,
} from 'react-icons/fa';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const shimmer = keyframes`
  0%   { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`;

/* priority colour map */
const PRIORITY = {
  urgent: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.35)', label: '#ef4444', text: 'Urgent' },
  high: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.35)', label: '#f59e0b', text: 'High' },
  normal: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.25)', label: '#3b82f6', text: 'Normal' },
  low: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', label: '#10b981', text: 'Low' },
};



const ActionGroup = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: stretch;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    width: 100%;
  }
`;

const BulkBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;

  padding: 10px 14px;
  min-height: 42px;

  border-radius: 12px;
  font-size: 12.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;

  cursor: pointer;
  border: 1px solid
    ${({ soft, danger }) =>
    danger
      ? 'rgba(239,68,68,0.3)'
      : soft
        ? 'rgba(245,158,11,0.3)'
        : 'transparent'};

  background: ${({ soft, danger }) =>
    danger
      ? 'rgba(239,68,68,0.08)'
      : soft
        ? 'rgba(245,158,11,0.08)'
        : '#eee'};

  color: ${({ soft, danger }) =>
    danger
      ? '#ef4444'
      : soft
        ? '#f59e0b'
        : '#333'};

  transition: all 0.2s ease;

  white-space: nowrap;

  &:hover {
    transform: translateY(-1px);

    background: ${({ soft, danger }) =>
    danger
      ? 'rgba(239,68,68,0.15)'
      : soft
        ? 'rgba(245,158,11,0.15)'
        : '#ddd'};
  }

  &:active {
    transform: scale(0.98);
  }

  svg {
    flex-shrink: 0;
    font-size: 13px;
  }

  /* Tablet */
  @media (max-width: 768px) {
    flex: 1;
    min-width: 170px;
  }

  /* Mobile */
  @media (max-width: 480px) {
    width: 100%;
    min-width: 100%;
    padding: 12px 14px;
    font-size: 13px;
  }
`;

export default function AdminMyAnnouncements() {
  const { addToast } = useToast();

  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');   // all | unread | read
  const [confirmSoft, setConfirmSoft] = useState(null);
  const [confirmHard, setConfirmHard] = useState(null);
  const [deleting, setDeleting] = useState(null);


  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);
  const [confirmSoftAll, setConfirmSoftAll] = useState(false);

  const handleSoftDeleteAll = async () => {
    setDeleting('all-soft');
    try {
      await api.delete('/api/notifications/all/soft'); // backend route
      setAnnouncements([]);
      addToast('All announcements hidden from view', 'success');
      setConfirmSoftAll(false);
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to soft delete all', 'error');
    } finally {
      setDeleting(null);
    }
  };

  const handleDeleteAll = async () => {
    setDeleting('all-hard');
    try {
      await api.delete('/api/notifications/all'); // backend route
      setAnnouncements([]);
      addToast('All announcements permanently deleted', 'success');
      setConfirmDeleteAll(false);
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to delete all', 'error');
    } finally {
      setDeleting(null);
    }
  };


  useEffect(() => { fetchAnnouncements(); }, []);

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/notifications');
      const all = res.data.notifications || res.data || [];
      const filtered = all.filter(n =>
        !n.target_user_id &&
        (n.target_role === 'all' || n.target_role === 'admin')
      );
      setAnnouncements(filtered);
    } catch (err) {
      addToast('Could not load announcements', 'error');
    } finally {
      setLoading(false);
    }
  };

  /* mark read locally when link is clicked */
  const markRead = async (id) => {
    try {
      await api.patch(`/api/notifications/${id}/read`);
      setAnnouncements(prev =>
        prev.map(n => n.id === id ? { ...n, is_read: true } : n)
      );
    } catch { /* silent */ }
  };

  const handleSoftDelete = async (id) => {
    setDeleting(id);
    try {
      await api.delete(`/api/notifications/soft/${id}`);
      setAnnouncements(prev => prev.filter(n => n.id !== id));
      addToast('Announcement hidden from your view', 'success');
      setConfirmSoft(null);
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to hide announcement', 'error');
    } finally { setDeleting(null); }
  };

  const handleHardDelete = async (id) => {
    setDeleting(id);
    try {
      await api.delete(`/api/notifications/${id}`);
      setAnnouncements(prev => prev.filter(n => n.id !== id));
      addToast('Announcement permanently deleted', 'success');
      setConfirmHard(null);
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to delete announcement', 'error');
    } finally { setDeleting(null); }
  };

  const unreadCount = announcements.filter(n => !n.is_read).length;
  const readCount = announcements.filter(n => n.is_read).length;

  const visible = announcements.filter(n =>
    filter === 'all' ? true :
      filter === 'unread' ? !n.is_read :
        n.is_read
  );

  return (
    <Page>
      <Wrapper>

        {/* ── Header ── */}
        <PageHeader>
          <HeaderLeft>
            <PageIcon><FaBell /></PageIcon>
            <div>
              <PageTitle>My Announcements</PageTitle>
              <PageSub>School-wide &amp; admin notices</PageSub>
            </div>
          </HeaderLeft>

          {/* Stats pills */}
          <StatRow>
            <StatPill onClick={() => setFilter('all')} active={filter === 'all'}>
              <FaBell size={11} /> All <Num>{announcements.length}</Num>
            </StatPill>
            <StatPill onClick={() => setFilter('unread')} active={filter === 'unread'} accent="unread">
              <FaEnvelope size={11} /> Unread <Num unread>{unreadCount}</Num>
            </StatPill>
            <StatPill onClick={() => setFilter('read')} active={filter === 'read'} accent="read">
              <FaEnvelopeOpen size={11} /> Read <Num>{readCount}</Num>
            </StatPill>
          </StatRow>
        </PageHeader>

        {/* ── Content ── */}
        <Card>
          <CardHeader>
            <CardTitle>
              <FaFilter size={13} />
              {filter === 'all' ? `All Announcements (${announcements.length})` :
                filter === 'unread' ? `Unread (${unreadCount})` :
                  `Read (${readCount})`}
            </CardTitle>
            {unreadCount > 0 && (
              <UnreadBadge>{unreadCount} unread</UnreadBadge>
            )}
            <ActionGroup>
              <BulkBtn danger onClick={() => setConfirmDeleteAll(true)}>
                <FaTrashAlt /> Delete All
              </BulkBtn>

              {/* <BulkBtn soft onClick={() => setConfirmSoftAll(true)}>
                <FaTrash /> Soft Delete All
              </BulkBtn> */}

            </ActionGroup>
          </CardHeader>



          {confirmSoftAll && (
            <Backdrop onClick={() => setConfirmSoftAll(false)}>
              <Modal onClick={e => e.stopPropagation()}>
                <ModalIcon soft><FaTrash /></ModalIcon>
                <ModalTitle>Hide All Announcements?</ModalTitle>
                <ModalText>
                  This will hide all announcements from your view only. Other users will still see them.
                </ModalText>

                <ModalActions>
                  <MCancel onClick={() => setConfirmSoftAll(false)}>Cancel</MCancel>
                  <MSoft
                    disabled={deleting === 'all-soft'}
                    onClick={handleSoftDeleteAll}
                  >
                    {deleting === 'all-soft' ? 'Hiding…' : 'Hide All'}
                  </MSoft>
                </ModalActions>
              </Modal>
            </Backdrop>
          )}




          {confirmDeleteAll && (
            <Backdrop onClick={() => setConfirmDeleteAll(false)}>
              <Modal onClick={e => e.stopPropagation()}>
                <ModalIcon><FaTrashAlt /></ModalIcon>
                <ModalTitle>Delete ALL Announcements?</ModalTitle>
                <ModalText>
                  This will permanently delete ALL announcements for everyone. This action cannot be undone.
                </ModalText>

                <ModalActions>
                  <MCancel onClick={() => setConfirmDeleteAll(false)}>Cancel</MCancel>
                  <MHard
                    disabled={deleting === 'all-hard'}
                    onClick={handleDeleteAll}
                  >
                    {deleting === 'all-hard' ? 'Deleting…' : 'Yes, Delete All'}
                  </MHard>
                </ModalActions>
              </Modal>
            </Backdrop>
          )}





          {loading ? (
            <SkeletonList>
              {Array.from({ length: 4 }).map((_, i) => <SkeletonItem key={i} delay={i * 0.08} />)}
            </SkeletonList>
          ) : visible.length === 0 ? (
            <EmptyState>
              <FaBell size={40} />
              <p>{filter === 'unread' ? 'All caught up! No unread announcements.' : 'No announcements here.'}</p>
            </EmptyState>
          ) : (
            <List>
              {visible.map((ann, i) => {
                const p = PRIORITY[ann.priority] || PRIORITY.normal;
                return (
                  <Item key={ann.id} unread={!ann.is_read} style={{ animationDelay: `${i * 0.05}s` }}>

                    {/* unread dot */}
                    {!ann.is_read && <UnreadDot />}

                    <ItemTop>
                      <ItemLeft>
                        <ReadIcon unread={!ann.is_read}>
                          {ann.is_read ? <FaEnvelopeOpen size={15} /> : <FaEnvelope size={15} />}
                        </ReadIcon>
                        <ItemMeta>
                          <ItemTitleLink
                            to={`/admin/announcements/${ann.id}`}
                            onClick={() => !ann.is_read && markRead(ann.id)}
                          >
                            {ann.title || 'Untitled Announcement'}
                          </ItemTitleLink>
                          <MetaRow>
                            <MetaTag>
                              {ann.target_role === 'all' ? 'All Users' : 'Admins Only'}
                            </MetaTag>
                            <PriorityTag priority={ann.priority}>
                              {p.text}
                            </PriorityTag>
                            <MetaDate>
                              {ann.created_at
                                ? new Date(ann.created_at).toLocaleDateString('en-GB', {
                                  day: 'numeric', month: 'short', year: 'numeric'
                                })
                                : '—'}
                            </MetaDate>
                          </MetaRow>
                          {ann.message && (
                            <ItemPreview>
                              {ann.message.substring(0, 100)}{ann.message.length > 100 ? '…' : ''}
                            </ItemPreview>
                          )}
                        </ItemMeta>
                      </ItemLeft>

                      <BtnGroup>
                        <DelBtn soft title="Hide from my view" onClick={() => setConfirmSoft(ann.id)}>
                          <FaTrash size={12} />
                        </DelBtn>
                        <DelBtn title="Delete for everyone" onClick={() => setConfirmHard(ann.id)}>
                          <FaTrashAlt size={12} />
                        </DelBtn>
                      </BtnGroup>
                    </ItemTop>

                  </Item>
                );
              })}
            </List>
          )}
        </Card>
      </Wrapper>

      {/* ── Soft Delete Confirm ── */}
      {confirmSoft && (
        <Backdrop onClick={() => setConfirmSoft(null)}>
          <Modal onClick={e => e.stopPropagation()}>
            <ModalIcon soft><FaTrash /></ModalIcon>
            <ModalTitle>Hide Announcement?</ModalTitle>
            <ModalText>This will hide the announcement from your view only. Other users won't be affected.</ModalText>
            <ModalActions>
              <MCancel onClick={() => setConfirmSoft(null)}>Cancel</MCancel>
              <MSoft disabled={deleting === confirmSoft} onClick={() => handleSoftDelete(confirmSoft)}>
                {deleting === confirmSoft ? 'Hiding…' : 'Hide from My View'}
              </MSoft>
            </ModalActions>
          </Modal>
        </Backdrop>
      )}

      {/* ── Hard Delete Confirm ── */}
      {confirmHard && (
        <Backdrop onClick={() => setConfirmHard(null)}>
          <Modal onClick={e => e.stopPropagation()}>
            <ModalIcon><FaTrashAlt /></ModalIcon>
            <ModalTitle>Delete for Everyone?</ModalTitle>
            <ModalText>This will permanently delete this announcement for all users. This action cannot be undone.</ModalText>
            <ModalActions>
              <MCancel onClick={() => setConfirmHard(null)}>Cancel</MCancel>
              <MHard disabled={deleting === confirmHard} onClick={() => handleHardDelete(confirmHard)}>
                {deleting === confirmHard ? 'Deleting…' : 'Yes, Delete Permanently'}
              </MHard>
            </ModalActions>
          </Modal>
        </Backdrop>
      )}
    </Page>
  );
}

/* ══════════════════════════════════════════ STYLES */

const Page = styled.div`
  min-height: 100vh;
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;
  @media (max-width: 768px) { padding: 20px 16px; }
  @media (max-width: 480px) { padding: 16px 12px; }
`;

const Wrapper = styled.div`max-width: 900px; margin: 0 auto;`;

const PageHeader = styled.div`
  display: flex; justify-content: space-between; align-items: flex-start;
  margin-bottom: 28px; gap: 16px; flex-wrap: wrap;
  @media (max-width: 600px) { flex-direction: column; }
`;

const HeaderLeft = styled.div`display: flex; align-items: center; gap: 14px;`;

const PageIcon = styled.div`
  width: 50px; height: 50px; border-radius: 15px; flex-shrink: 0;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff; display: grid; place-items: center; font-size: 20px;
  box-shadow: 0 6px 20px ${({ theme }) => theme.primary}44;
`;

const PageTitle = styled.h1`
  margin: 0; font-size: clamp(1.3rem, 4vw, 1.8rem); font-weight: 800;
  font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
  transition: color 0.35s;
`;

const PageSub = styled.p`
  margin: 2px 0 0; font-size: 13px; color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
`;

const StatRow = styled.div`display: flex; gap: 8px; flex-wrap: wrap;`;

const StatPill = styled.button`
  display: flex; align-items: center; gap: 6px;
  padding: 8px 14px; border-radius: 999px; cursor: pointer;
  font-size: 12.5px; font-weight: 700; font-family: 'Sora', sans-serif;
  border: 1px solid ${({ active, theme }) => active ? theme.primary : theme.border};
  background: ${({ active, theme }) => active ? `${theme.primary}18` : theme.surface};
  color: ${({ active, theme }) => active ? theme.primary : theme.muted};
  transition: all 0.2s;
  &:hover { border-color: ${({ theme }) => theme.primary}; color: ${({ theme }) => theme.primary}; }
`;

const Num = styled.span`
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 20px; height: 20px; border-radius: 999px; padding: 0 5px;
  font-size: 10px; font-weight: 800;
  background: ${({ unread }) => unread ? 'rgba(239,68,68,0.15)' : ({ theme }) => theme.backgroundAlt};
  color: ${({ unread }) => unread ? '#ef4444' : 'inherit'};
`;

/* Card */
const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px; overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;
`;

const CardHeader = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 22px; border-bottom: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  transition: background 0.35s, border-color 0.35s;
`;

const CardTitle = styled.h2`
  margin: 0; font-size: 13px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace; text-transform: uppercase;
  letter-spacing: 0.07em; color: ${({ theme }) => theme.muted};
  display: flex; align-items: center; gap: 8px;
`;

const UnreadBadge = styled.span`
  padding: 3px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 800;
  background: rgba(239,68,68,0.12); color: #ef4444;
  font-family: 'Sora', sans-serif;
`;

/* List */
const List = styled.div`display: flex; flex-direction: column;`;

const Item = styled.div`
  position: relative;
  padding: 18px 22px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  background: ${({ unread, theme }) => unread ? `${theme.primary}07` : 'transparent'};
  animation: ${fadeUp} 0.35s ease both;
  transition: background 0.2s;

  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const UnreadDot = styled.div`
  position: absolute; left: 8px; top: 50%; transform: translateY(-50%);
  width: 7px; height: 7px; border-radius: 50%;
  background: ${({ theme }) => theme.primary};
  box-shadow: 0 0 6px ${({ theme }) => theme.primary}88;
`;

const ItemTop = styled.div`
  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
`;

const ItemLeft = styled.div`display: flex; gap: 12px; flex: 1; min-width: 0;`;

const ReadIcon = styled.div`
  width: 36px; height: 36px; border-radius: 11px; flex-shrink: 0;
  display: grid; place-items: center;
  background: ${({ unread, theme }) => unread ? `${theme.primary}18` : theme.backgroundAlt};
  color: ${({ unread, theme }) => unread ? theme.primary : theme.muted};
  margin-top: 2px; transition: background 0.35s;
`;

const ItemMeta = styled.div`flex: 1; min-width: 0;`;

const ItemTitleLink = styled(Link)`
  display: block; font-size: 15px; font-weight: 700;
  font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
  text-decoration: none; margin-bottom: 6px; transition: color 0.2s;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  &:hover { color: ${({ theme }) => theme.primary}; }
`;

const MetaRow = styled.div`display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px;`;

const MetaTag = styled.span`
  padding: 2px 9px; border-radius: 20px; font-size: 11px; font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.muted};
  border: 1px solid ${({ theme }) => theme.border};
`;

const PriorityTag = styled.span`
  padding: 2px 9px; border-radius: 20px; font-size: 11px; font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  background: ${({ priority }) => PRIORITY[priority]?.bg || PRIORITY.normal.bg};
  color: ${({ priority }) => PRIORITY[priority]?.label || PRIORITY.normal.label};
  border: 1px solid ${({ priority }) => PRIORITY[priority]?.border || PRIORITY.normal.border};
`;

const MetaDate = styled.span`
  font-size: 11.5px; color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace; margin-left: auto;
`;

const ItemPreview = styled.p`
  margin: 0; font-size: 13px; line-height: 1.55;
  color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
`;

const BtnGroup = styled.div`display: flex; gap: 6px; flex-shrink: 0;`;

const DelBtn = styled.button`
  width: 32px; height: 32px; border-radius: 9px; border: none;
  cursor: pointer; display: grid; place-items: center;
  background: ${({ soft }) => soft ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)'};
  color: ${({ soft }) => soft ? '#f59e0b' : '#ef4444'};
  border: 1px solid ${({ soft }) => soft ? 'rgba(245,158,11,0.2)' : 'rgba(239,68,68,0.2)'};
  transition: background 0.2s, transform 0.15s;
  &:hover {
    background: ${({ soft }) => soft ? 'rgba(245,158,11,0.2)' : 'rgba(239,68,68,0.2)'};
    transform: translateY(-1px);
  }
`;

/* Skeleton */
const SkeletonList = styled.div`padding: 12px 22px; display: flex; flex-direction: column; gap: 10px;`;
const SkeletonItem = styled.div`
  height: 72px; border-radius: 12px;
  background: linear-gradient(90deg,
    ${({ theme }) => theme.backgroundAlt} 25%,
    ${({ theme }) => theme.border} 50%,
    ${({ theme }) => theme.backgroundAlt} 75%
  );
  background-size: 400% 100%;
  animation: ${shimmer} 1.4s ease infinite;
  animation-delay: ${({ delay }) => delay}s;
`;

const EmptyState = styled.div`
  text-align: center; padding: 64px 20px;
  color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
  svg { opacity: 0.18; margin-bottom: 14px; }
  p { margin: 0; font-size: 14px; font-weight: 600; }
`;

/* Modals */
const Backdrop = styled.div`
  position: fixed; inset: 0; background: rgba(0,0,0,0.55);
  backdrop-filter: blur(7px); display: grid; place-items: center;
  z-index: 2000; padding: 16px;
`;

const Modal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 22px; padding: 32px 28px;
  max-width: 400px; width: 100%; text-align: center;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  transition: background 0.35s;
`;

const ModalIcon = styled.div`
  width: 58px; height: 58px; border-radius: 18px; margin: 0 auto 18px;
  display: grid; place-items: center; font-size: 20px;
  background: ${({ soft }) => soft ? 'rgba(245,158,11,0.12)' : 'rgba(239,68,68,0.12)'};
  color: ${({ soft }) => soft ? '#f59e0b' : '#ef4444'};
`;

const ModalTitle = styled.h3`
  margin: 0 0 10px; font-size: 1.1rem; font-weight: 800;
  font-family: 'Sora', sans-serif; color: ${({ theme }) => theme.text};
`;

const ModalText = styled.p`
  margin: 0 0 24px; font-size: 14px; line-height: 1.7;
  color: ${({ theme }) => theme.muted}; font-family: 'Sora', sans-serif;
`;

const ModalActions = styled.div`
  display: flex; gap: 12px;
  @media (max-width: 400px) { flex-direction: column; }
`;

const MCancel = styled.button`
  flex: 1; padding: 12px; border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text}; font-size: 14px; font-weight: 600;
  font-family: 'Sora', sans-serif; cursor: pointer; transition: background 0.2s;
  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const MSoft = styled.button`
  flex: 1; padding: 12px; border-radius: 12px; border: none;
  background: linear-gradient(135deg, #f59e0b, #d97706); color: #fff;
  font-size: 14px; font-weight: 700; font-family: 'Sora', sans-serif;
  cursor: pointer; transition: opacity 0.2s, transform 0.15s;
  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
`;

const MHard = styled.button`
  flex: 1; padding: 12px; border-radius: 12px; border: none;
  background: linear-gradient(135deg, #ef4444, #dc2626); color: #fff;
  font-size: 14px; font-weight: 700; font-family: 'Sora', sans-serif;
  cursor: pointer; transition: opacity 0.2s, transform 0.15s;
  &:hover { opacity: 0.88; transform: translateY(-1px); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
`;