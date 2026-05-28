// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import styled from "styled-components";
// import api from "../../api/api";

// const Wrapper = styled.div`
//   max-width:800px;
//   margin:auto;
//   padding:40px 20px;
// `;

// const Card = styled.div`
//   padding:30px;
//   border-radius:16px;
//   background:white;
//   box-shadow:0 8px 30px rgba(0,0,0,0.08);
// `;

// const TeacherAnnouncementDetails = () => {

//   const { id } = useParams();
//   const [notification,setNotification] = useState(null);

//   const fetchDetail = async()=>{
//     try{
//       const res = await api.get(`/api/notifications/${id}`);
//       setNotification(res.data.notification);
//     }catch(err){
//       console.error(err);
//     }
//   };

//   useEffect(()=>{
//     fetchDetail();
//   },[id]);

//   if(!notification){
//     return <p style={{textAlign:"center",marginTop:"100px"}}>Loading...</p>;
//   }

//   return(
//     <Wrapper>
//       <Card>

//         <h2>{notification.title}</h2>

//         <p style={{marginTop:"20px", lineHeight:"1.7"}}>
//           {notification.message}
//         </p>

//         <small style={{display:"block", marginTop:"20px", color:"#666"}}>
//           📅 {new Date(notification.created_at).toLocaleString()}
//         </small>

//       </Card>
//     </Wrapper>
//   );
// };

// export default TeacherAnnouncementDetails;


// src/pages/Teacher/TeacherAnnouncementDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled, { useTheme } from 'styled-components';
import api from '../../api/api.js';
import {
  FaArrowLeft, FaBell, FaCalendarAlt, FaSpinner,
  FaExclamationTriangle,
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
  transition: background 0.2s, border-color 0.2s, color 0.35s;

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
  transition: background 0.35s, border-color 0.35s, box-shadow 0.35s;

  @media (max-width: 480px) {
    padding: 20px;
    border-radius: 14px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 12px;
  }
`;

const IconBadge = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  color: #fff;

  @media (max-width: 480px) {
    width: 44px;
    height: 44px;
  }
`;

const HeaderContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const Title = styled.h1`
  margin: 0 0 8px 0;
  font-size: clamp(1.3rem, 4vw, 2rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  transition: color 0.35s;
  word-break: break-word;
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 13.5px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
  letter-spacing: 0.04em;
  transition: color 0.35s;
`;

const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
  padding: 18px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  margin-bottom: 24px;
  transition: background 0.35s, border-color 0.35s;

  @media (max-width: 480px) {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding: 14px;
  }
`;

const MetaItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .label {
    font-size: 10px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.muted};
    font-weight: 700;
    transition: color 0.35s;
  }

  .value {
    font-size: 13px;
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
  margin: 24px 0;
  transition: background 0.35s;
`;

const ContentSection = styled.div`
  margin-bottom: 20px;

  .section-label {
    font-size: 10px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.muted};
    font-weight: 700;
    margin-bottom: 10px;
    transition: color 0.35s;
  }
`;

const MessageBody = styled.div`
  font-size: 14.5px;
  line-height: 1.8;
  color: ${({ theme }) => theme.text};
  font-family: 'Sora', sans-serif;
  white-space: pre-wrap;
  word-break: break-word;
  transition: color 0.35s;

  @media (max-width: 480px) {
    font-size: 13.5px;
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

  p {
    margin: 0;
    font-size: 15px;
  }
`;

const ErrorContainer = styled.div`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 14px;
  padding: 28px;
  text-align: center;
`;

const ErrorTitle = styled.h3`
  margin: 0 0 8px 0;
  color: #dc2626;
  font-family: 'Sora', sans-serif;
  font-size: 16px;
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

const Spinner = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  animation: sb-rotate 0.8s linear infinite;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  color: #fff;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
`;

const Footer = styled.div`
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.border};
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;

  .timestamp {
    font-size: 12px;
    color: ${({ theme }) => theme.muted};
    font-family: 'JetBrains Mono', monospace;
    transition: color 0.35s;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

/* ══════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════ */

const TeacherAnnouncementDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const theme = useTheme();

  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get(`/api/notifications/${id}`);
        const data = res.data.notification || res.data;
        setNotification(data);
      } catch (err) {
        console.error('Failed to load announcement:', err);
        setError('Could not load announcement details');
        addToast('Failed to load announcement', 'error');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDetail();
    }
  }, [id, addToast]);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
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
        ) : !notification ? (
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
            {/* Header with icon and title */}
            <Header>
              <IconBadge>
                <FaBell size={24} color="#fff" />
              </IconBadge>
              <HeaderContent>
                <Title>{notification.title || 'Untitled Announcement'}</Title>
                <Subtitle>School Announcement</Subtitle>
              </HeaderContent>
            </Header>

            {/* Metadata */}
            <MetaGrid>
              <MetaItem>
                <span className="label">Type</span>
                <span className="value">
                  <Badge>{notification.type || 'Announcement'}</Badge>
                </span>
              </MetaItem>

              <MetaItem>
                <span className="label">Created</span>
                <span className="value">
                  <FaCalendarAlt size={11} color={theme.primary} />
                  {new Date(notification.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: '2-digit',
                  })}
                </span>
              </MetaItem>

              {notification.is_read && (
                <MetaItem>
                  <span className="label">Status</span>
                  <span className="value" style={{ color: theme.primary }}>
                    ✓ Read
                  </span>
                </MetaItem>
              )}
            </MetaGrid>

            <Divider />

            {/* Main Content */}
            <ContentSection>
              <MessageBody>
                {notification.message || notification.description || 'No message content'}
              </MessageBody>
            </ContentSection>

            {/* Footer */}
            <Footer>
              <span className="timestamp">
                Posted {formatDate(notification.created_at)}
              </span>
            </Footer>
          </Card>
        )}
      </Container>
    </Page>
  );
};

export default TeacherAnnouncementDetail;
