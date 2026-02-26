



import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import api from '../../api/api';

// Icons
import { FaBell, FaTrash, FaTrashAlt } from 'react-icons/fa';

// ────────────────────────────────────────────────
// Styled Components
// ────────────────────────────────────────────────

const PageContainer = styled.div`
  padding: 24px;
  max-width: 1100px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: 2rem;
  color: #1a3c34;
  margin: 0 0 32px 0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ListSection = styled.div`
  background: white;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.08);
`;

const AnnouncementItem = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-bottom: 1px solid #eee;
  transition: background 0.2s;

  &:hover {
    background: #f8f9fa;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const ItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`;

const ItemTitle = styled(Link)`
  font-size: 1.3rem;
  font-weight: 600;
  color: #1a3c34;
  text-decoration: none;

  &:hover {
    color: #0d6efd;
  }
`;

const ItemMeta = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-top: 8px;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.3rem;
  padding: 6px;
  transition: color 0.2s;

  &.soft-delete {
    color: #ff9800;
    &:hover { color: #f57c00; }
  }

  &.hard-delete {
    color: #d32f2f;
    &:hover { color: #b71c1c; }
  }
`;

// ────────────────────────────────────────────────
// Admin Announcements List with Soft & Hard Delete
// ────────────────────────────────────────────────

const AdminMyAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await api.get('/api/notifications');
        // console.log('RAW API RESPONSE:', res.data); // Debug

        const all = res.data.notifications || res.data || [];

        // Filter: only admin-relevant announcements
        // - No personal (target_user_id)
        // - Only 'all' or 'admin' target_role
        const filtered = all.filter(n => 
          !n.target_user_id && 
          (n.target_role === 'all' || n.target_role === 'admin')
        );

        setAnnouncements(filtered);
      } catch (err) {
        console.error("Failed to load:", err);
        setError("Could not load announcements – check console");
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  const handleSoftDelete = async (id) => {
    if (!window.confirm("Hide this announcement from your view only?")) return;

    try {
      await api.delete(`/api/notifications/soft/${id}`);
      setAnnouncements(prev => prev.filter(n => n.id !== id));
      alert("Announcement hidden from your view");
    } catch (err) {
      alert("Failed to hide: " + (err.response?.data?.message || "Unknown error"));
    }
  };

  const handleHardDelete = async (id) => {
    if (!window.confirm("Permanently delete this announcement for EVERYONE? This cannot be undone.")) return;

    try {
      await api.delete(`/api/notifications/${id}`); // hard delete
      setAnnouncements(prev => prev.filter(n => n.id !== id));
      alert("Announcement permanently deleted");
    } catch (err) {
      alert("Failed to delete permanently: " + (err.response?.data?.message || "Unknown error"));
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading announcements...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;

  return (
    <PageContainer>
      <Title>
        <FaBell /> My Announcements
      </Title>

      <ListSection>
        {announcements.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#777', padding: '40px 0' }}>
            No announcements available.
          </p>
        ) : (
          announcements.map((ann) => (
            <AnnouncementItem key={ann.id}>
              <ItemHeader>
                <ItemTitle to={`/admin/announcements/${ann.id}`}>
                  {ann.title || 'Untitled Announcement'}
                </ItemTitle>
                <Actions>
                  <ActionButton className="soft-delete" onClick={() => handleSoftDelete(ann.id)} title="Hide from my view">
                    <FaTrash />
                  </ActionButton>
                  <ActionButton className="hard-delete" onClick={() => handleHardDelete(ann.id)} title="Delete for everyone">
                    <FaTrashAlt />
                  </ActionButton>
                </Actions>
              </ItemHeader>

              <div className="meta">
                Target: <strong>{ann.target_role === 'all' ? 'All Users' : 'Admins Only'}</strong> • 
                Posted: {ann.created_at ? new Date(ann.created_at).toLocaleDateString() : '—'}
              </div>
            </AnnouncementItem>
          ))
        )}
      </ListSection>
    </PageContainer>
  );
};

export default AdminMyAnnouncements;