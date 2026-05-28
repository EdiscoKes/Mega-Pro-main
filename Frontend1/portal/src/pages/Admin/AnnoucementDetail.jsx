// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import { useParams, Link } from 'react-router-dom';
// import api from '../../api/api';

// import { FaArrowLeft } from 'react-icons/fa';

// const DetailContainer = styled.div`
//   padding: 24px;
//   max-width: 900px;
//   margin: 0 auto;
// `;

// const BackButton = styled(Link)`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   color: #1a3c34;
//   text-decoration: none;
//   font-weight: 600;
//   margin-bottom: 32px;

//   &:hover {
//     color: #0d6efd;
//   }
// `;

// const DetailCard = styled.div`
//   background: white;
//   border-radius: 16px;
//   padding: 32px;
//   box-shadow: 0 8px 30px rgba(0,0,0,0.08);
// `;

// const DetailTitle = styled.h1`
//   font-size: 2rem;
//   color: #1a3c34;
//   margin: 0 0 24px 0;
// `;

// const DetailMeta = styled.div`
//   color: #666;
//   font-size: 0.9rem;
//   display: flex;
//   gap: 16px;
//   margin-bottom: 24px;
//   flex-wrap: wrap;
// `;

// const DetailBody = styled.p`
//   font-size: 1rem;
//   line-height: 1.6;
//   color: #333;
//   white-space: pre-wrap;
// `;

// const AnnouncementDetail = () => {
//   const { id } = useParams();
//   const [announcement, setAnnouncement] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAnnouncement = async () => {
//       try {
//         const res = await api.get(`/api/notifications/${id}`);
//         setAnnouncement(res.data.notification || res.data);
//       } catch (err) {
//         console.error("Failed to load announcement:", err);
//         setError("Could not load announcement details");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAnnouncement();
//   }, [id]);

//   if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}>Loading announcement...</div>;
//   if (error) return <div style={{ color: 'red', textAlign: 'center', padding: '100px' }}>{error}</div>;
//   if (!announcement) return <div style={{ textAlign: 'center', padding: '100px' }}>Announcement not found</div>;

//   return (
//     <DetailContainer>
//       <BackButton to="/admin/notifications">
//         <FaArrowLeft /> Back to Announcements
//       </BackButton>

//       <DetailCard>
//         <DetailTitle>{announcement.title || 'Untitled'}</DetailTitle>

//         <DetailMeta>
//           <span>Type: <strong>{announcement.type || 'Announcement'}</strong></span>
//           <span>Target: <strong>
//             {announcement.target_role === 'all' ? 'All Users' :
//              announcement.target_role === 'admin' ? 'Admins Only' : '—'}
//           </strong></span>
//           <span>Posted: <strong>{announcement.created_at ? new Date(announcement.created_at).toLocaleString() : '—'}</strong></span>
//         </DetailMeta>

//         <DetailBody>{announcement.message || 'No message available'}</DetailBody>
//       </DetailCard>
//     </DetailContainer>
//   );
// };

// export default AnnouncementDetail;


// src/pages/Admin/AdminAnnouncementDetail.jsx
import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled, { useTheme } from 'styled-components';
import api from '../../api/api.js';
import {
  FaArrowLeft, FaBell, FaCalendarAlt, FaUsers,
  FaSpinner, FaExclamationTriangle,
} from 'react-icons/fa';
import { useToast } from '../../components/Global/Toast.jsx';

/* ══════════════════════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════════════════════ */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px; }
  @media (max-width: 480px) { padding: 16px; }
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 28px;
  padding: 10px 14px;
  background: ${({ theme }) => theme.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.text};
  border-radius: 10px;
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  transition: background 0.2s, border-color 0.2s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    border-color: ${({ theme }) => theme.primary};
  }

  @media (max-width: 480px) {
    font-size: 12.5px;
    padding: 8px 12px;
  }
`;

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 32px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  transition: background 0.35s, border-color 0.35s;

  @media (max-width: 480px) {
    padding: 20px;
    border-radius: 14px;
  }
`;

const Title = styled.h1`
  margin: 0 0 20px 0;
  font-size: clamp(1.5rem, 5vw, 2.2rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
  line-height: 1.2;
`;

const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin: 24px 0;
  padding: 20px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.border};
  transition: background 0.35s, border-color 0.35s;

  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    padding: 14px;
    margin: 16px 0;
  }
`;

const MetaItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  .label {
    font-size: 10.5px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    font-weight: 600;
    transition: color 0.35s;
  }

  .value {
    font-size: 14px;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
    display: flex;
    align-items: center;
    gap: 6px;
    transition: color 0.35s;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.border};
  margin: 28px 0;
  transition: background 0.35s;
`;

const ContentSection = styled.div`
  margin-bottom: 20px;

  .section-title {
    font-size: 12px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.muted};
    font-weight: 700;
    margin-bottom: 12px;
    transition: color 0.35s;
  }
`;

const MessageBody = styled.div`
  font-size: 15px;
  line-height: 1.8;
  color: ${({ theme }) => theme.text};
  font-family: 'Sora', sans-serif;
  white-space: pre-wrap;
  word-break: break-word;
  transition: color 0.35s;

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  gap: 16px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  transition: color 0.35s;
`;

const ErrorContainer = styled.div`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 14px;
  padding: 24px;
  margin: 20px 0;
  text-align: center;
`;

const ErrorTitle = styled.h3`
  margin: 0 0 8px 0;
  color: #dc2626;
  font-family: 'Sora', sans-serif;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const ErrorMessage = styled.p`
  margin: 0;
  color: #b91c1c;
  font-size: 13.5px;
  font-family: 'Sora', sans-serif;
`;

const AudienceBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: ${({ $audience, theme }) =>
    $audience === 'all'
      ? 'rgba(59, 130, 246, 0.12)'
      : $audience === 'admin'
        ? 'rgba(168, 85, 247, 0.12)'
        : 'rgba(16, 185, 129, 0.12)'};
  color: ${({ $audience }) =>
    $audience === 'all'
      ? '#1e40af'
      : $audience === 'admin'
        ? '#6b21a8'
        : '#065f46'};
  border-radius: 99px;
  font-size: 12px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
`;

const Spinner = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  animation: sb-rotate 0.8s linear infinite;
`;

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════ */

const AnnouncementDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const theme = useTheme();

  const [announcement, setAnnouncement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnnouncement = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get(`/api/notifications/${id}`);
        const data = res.data.notification || res.data;
        setAnnouncement(data);
      } catch (err) {
        console.error('Failed to load announcement:', err);
        setError('Could not load announcement details');
        addToast('Failed to load announcement', 'error');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchAnnouncement();
    }
  }, [id, addToast]);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getAudienceLabel = (role) => {
    if (!role || role === 'all') return 'All Users';
    if (role === 'admin') return 'Admins Only';
    if (role === 'teacher') return 'Teachers Only';
    if (role === 'parent') return 'Parents Only';
    return role;
  };

  return (
    <Page>
      <Container>
        <BackButton onClick={() => navigate(-1)}>
          <FaArrowLeft size={13} /> Back
        </BackButton>

        {loading ? (
          <Card>
            <LoadingContainer>
              <Spinner />
              <p>Loading announcement…</p>
            </LoadingContainer>
          </Card>
        ) : error ? (
          <Card>
            <ErrorContainer>
              <ErrorTitle>
                <FaExclamationTriangle size={16} /> Unable to Load
              </ErrorTitle>
              <ErrorMessage>{error}</ErrorMessage>
            </ErrorContainer>
          </Card>
        ) : !announcement ? (
          <Card>
            <ErrorContainer>
              <ErrorTitle>
                <FaExclamationTriangle size={16} /> Not Found
              </ErrorTitle>
              <ErrorMessage>This announcement could not be found.</ErrorMessage>
            </ErrorContainer>
          </Card>
        ) : (
          <Card>
            {/* Header */}
            <Title>{announcement.title || 'Untitled Announcement'}</Title>

            {/* Metadata Grid */}
            <MetaGrid>
              <MetaItem>
                <span className="label">Audience</span>
                <span className="value">
                  <FaUsers size={13} color={theme.primary} />
                  <AudienceBadge $audience={announcement.role || 'all'}>
                    {getAudienceLabel(announcement.role)}
                  </AudienceBadge>
                </span>
              </MetaItem>

              <MetaItem>
                <span className="label">Type</span>
                <span className="value">
                  <FaBell size={13} color={theme.primary} />
                  {announcement.type || 'Announcement'}
                </span>
              </MetaItem>

              <MetaItem>
                <span className="label">Created</span>
                <span className="value">
                  <FaCalendarAlt size={13} color={theme.primary} />
                  {formatDate(announcement.created_at)}
                </span>
              </MetaItem>

              {announcement.updated_at && (
                <MetaItem>
                  <span className="label">Updated</span>
                  <span className="value">
                    <FaCalendarAlt size={13} color={theme.primary} />
                    {formatDate(announcement.updated_at)}
                  </span>
                </MetaItem>
              )}
            </MetaGrid>

            <Divider />

            {/* Content */}
            <ContentSection>
              <div className="section-title">Message</div>
              <MessageBody>
                {announcement.message || announcement.description || 'No message content'}
              </MessageBody>
            </ContentSection>

            {/* Additional Info */}
            {announcement.additional_info && (
              <>
                <Divider />
                <ContentSection>
                  <div className="section-title">Additional Information</div>
                  <MessageBody>{announcement.additional_info}</MessageBody>
                </ContentSection>
              </>
            )}
          </Card>
        )}
      </Container>
    </Page>
  );
};

export default AnnouncementDetail;
