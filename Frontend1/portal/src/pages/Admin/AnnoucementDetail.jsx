import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/api';

import { FaArrowLeft } from 'react-icons/fa';

const DetailContainer = styled.div`
  padding: 24px;
  max-width: 900px;
  margin: 0 auto;
`;

const BackButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1a3c34;
  text-decoration: none;
  font-weight: 600;
  margin-bottom: 32px;

  &:hover {
    color: #0d6efd;
  }
`;

const DetailCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.08);
`;

const DetailTitle = styled.h1`
  font-size: 2rem;
  color: #1a3c34;
  margin: 0 0 24px 0;
`;

const DetailMeta = styled.div`
  color: #666;
  font-size: 0.9rem;
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

const DetailBody = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: #333;
  white-space: pre-wrap;
`;

const AnnouncementDetail = () => {
  const { id } = useParams();
  const [announcement, setAnnouncement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnnouncement = async () => {
      try {
        const res = await api.get(`/api/notifications/${id}`);
        setAnnouncement(res.data.notification || res.data);
      } catch (err) {
        console.error("Failed to load announcement:", err);
        setError("Could not load announcement details");
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncement();
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading announcement...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;
  if (!announcement) return <div style={{ textAlign: 'center', padding: '100px' }}>Announcement not found</div>;

  return (
    <DetailContainer>
      <BackButton to="/admin/notifications">
        <FaArrowLeft /> Back to Announcements
      </BackButton>

      <DetailCard>
        <DetailTitle>{announcement.title || 'Untitled'}</DetailTitle>

        <DetailMeta>
          <span>Type: <strong>{announcement.type || 'Announcement'}</strong></span>
          <span>Target: <strong>
            {announcement.target_role === 'all' ? 'All Users' :
             announcement.target_role === 'admin' ? 'Admins Only' : '—'}
          </strong></span>
          <span>Posted: <strong>{announcement.created_at ? new Date(announcement.created_at).toLocaleString() : '—'}</strong></span>
        </DetailMeta>

        <DetailBody>{announcement.message || 'No message available'}</DetailBody>
      </DetailCard>
    </DetailContainer>
  );
};

export default AnnouncementDetail;