// import React, { useEffect, useState } from "react";
// import styled from "styled-components";
// import { useParams, useNavigate } from "react-router-dom";
// import { FaTrash } from "react-icons/fa";
// import api from "../../api/api";

// const Wrapper = styled.div`
//   max-width: 800px;
//   margin: auto;
//   padding: 40px;
// `;

// const HeadingRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
// `;

// const Card = styled.div`
//   padding: 30px;
//   border-radius: 18px;
//   background: ${({ theme }) => theme.background};
//   box-shadow: 0 10px 40px rgba(0,0,0,0.15);
//   margin-top: 25px;
// `;

// /* ───────────────────────────── */

// const AnnouncementDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [notification, setNotification] = useState(null);

//   const fetchNotification = async () => {
//     try {
//       const res = await api.get(`/api/notifications/${id}`);
//       setNotification(res.data.notification);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchNotification();
//   }, [id]);

//   const handleSoftDelete = async () => {
//     if (!window.confirm("Remove from your view?")) return;

//     await api.delete(`/api/notifications/soft/${id}`);
//     navigate("/notifications");
//   };

//   if (!notification) return <p>Loading...</p>;

//   return (
//     <Wrapper>
//       <HeadingRow>
//         <h2>{notification.title}</h2>

//         {/* Only Soft Delete */}
//         <button
//           onClick={handleSoftDelete}
//           style={{
//             padding: "10px 14px",
//             borderRadius: "8px",
//             border: "none",
//             background: "#ef4444",
//             color: "white",
//             cursor: "pointer"
//           }}
//         >
//           <FaTrash /> Hide
//         </button>
//       </HeadingRow>

//       <Card>
//         <p style={{ lineHeight: "1.7" }}>
//           {notification.message}
//         </p>

//         <p style={{ marginTop: "30px", color: "#888" }}>
//           📅 {new Date(notification.created_at).toLocaleString()}
//         </p>
//       </Card>
//     </Wrapper>
//   );
// };

// export default AnnouncementDetails;  


// src/pages/Parent/AnnouncementDetails.jsx
import React, { useEffect, useState } from "react";
import styled, { keyframes, useTheme } from "styled-components";
import { useParams, useNavigate } from "react-router-dom";
import { FaTrash, FaBell, FaArrowLeft, FaCalendarAlt } from "react-icons/fa";
import api from "../../api/api";
import { useToast } from "../../components/Global/Toast";

/* ══════════════════════════════════════════
   ANIMATIONS
══════════════════════════════════════════ */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`to { transform: rotate(360deg); }`;

/* ══════════════════════════════════════════
   STYLED COMPONENTS
══════════════════════════════════════════ */

const Page = styled.div`
  padding: 28px 32px;
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.text};
  transition: background 0.35s, color 0.35s;

  @media (max-width: 768px) { padding: 20px; }
  @media (max-width: 480px) { padding: 16px; }
`;

const BackBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  margin-bottom: 24px;
  transition: background 0.2s, transform 0.15s;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    transform: translateX(-2px);
  }
`;

const ContentCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 32px;
  box-shadow: ${({ theme }) => theme.shadowCard};
  max-width: 760px;
  animation: ${fadeUp} 0.4s ease both;
  transition: background 0.35s, border-color 0.35s;

  @media (max-width: 480px) { padding: 20px; border-radius: 14px; }
`;

const TitleRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`;

const AnnouncementTitle = styled.h1`
  margin: 0;
  font-size: clamp(1.25rem, 4vw, 1.6rem);
  font-weight: 800;
  font-family: 'Sora', sans-serif;
  color: ${({ theme }) => theme.text};
  line-height: 1.3;
  flex: 1;
  transition: color 0.35s;
`;

const DeleteButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 16px;
  border-radius: 12px;
  border: 1px solid rgba(239, 68, 68, 0.3);
  background: rgba(239, 68, 68, 0.08);
  color: #ef4444;
  font-size: 13px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
  flex-shrink: 0;

  &:hover {
    background: rgba(239, 68, 68, 0.18);
    transform: translateY(-1px);
  }
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 24px;
  color: ${({ theme }) => theme.muted};
  font-size: 12.5px;
  font-family: 'JetBrains Mono', monospace;
  transition: color 0.35s;
`;

const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.border};
  margin-bottom: 24px;
  transition: background 0.35s;
`;

const MessageBody = styled.div`
  font-size: 15px;
  line-height: 1.75;
  color: ${({ theme }) => theme.text};
  font-family: 'Sora', sans-serif;
  white-space: pre-wrap;
  transition: color 0.35s;
`;

const LoadingWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 80px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  transition: color 0.35s;
`;

const Spinner = styled.div`
  width: 32px;
  height: 32px;
  border: 3px solid ${({ theme }) => theme.border};
  border-top-color: ${({ theme }) => theme.primary};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

/* Confirm Dialog */
const ConfirmBackdrop = styled.div`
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

const ConfirmModal = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 28px;
  max-width: 380px;
  width: 100%;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  transition: background 0.35s, border-color 0.35s;

  h3 {
    margin: 0 0 10px;
    font-size: 1.05rem;
    font-weight: 700;
    font-family: 'Sora', sans-serif;
    color: ${({ theme }) => theme.text};
  }

  p {
    margin: 0 0 20px;
    font-size: 13.5px;
    color: ${({ theme }) => theme.muted};
    font-family: 'Sora', sans-serif;
    line-height: 1.5;
  }
`;

const ModalBtns = styled.div`
  display: flex;
  gap: 10px;

  @media (max-width: 360px) { flex-direction: column; }
`;

const CancelBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.backgroundAlt};
  color: ${({ theme }) => theme.text};
  font-size: 13.5px;
  font-weight: 600;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: ${({ theme }) => theme.hoverBg}; }
`;

const ConfirmBtn = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover { opacity: 0.88; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

/* ══════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════ */
const AnnouncementDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const { addToast } = useToast();

  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchNotification = async () => {
      try {
        const res = await api.get(`/api/notifications/${id}`);
        setNotification(res.data.notification);
      } catch {
        addToast("Failed to load announcement", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchNotification();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/notifications/soft/${id}`);
      addToast("Announcement removed from your view", "success");
      navigate(-1);
    } catch {
      addToast("Failed to remove announcement", "error");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return (
    <Page>
      <LoadingWrap>
        <Spinner />
        Loading announcement…
      </LoadingWrap>
    </Page>
  );

  if (!notification) return (
    <Page>
      <LoadingWrap>Announcement not found.</LoadingWrap>
    </Page>
  );

  return (
    <Page>
      <BackBtn onClick={() => navigate(-1)}>
        <FaArrowLeft size={12} /> Back
      </BackBtn>

      <ContentCard>
        <TitleRow>
          <AnnouncementTitle>{notification.title}</AnnouncementTitle>
          <DeleteButton onClick={() => setShowConfirm(true)}>
            <FaTrash size={12} /> Hide
          </DeleteButton>
        </TitleRow>

        <MetaRow>
          <FaCalendarAlt size={11} />
          {new Date(notification.created_at).toLocaleDateString('en-US', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
          })}
        </MetaRow>

        <Divider />

        <MessageBody>{notification.message}</MessageBody>
      </ContentCard>

      {showConfirm && (
        <ConfirmBackdrop onClick={() => setShowConfirm(false)}>
          <ConfirmModal onClick={e => e.stopPropagation()}>
            <h3>Remove Announcement?</h3>
            <p>This will hide it from your view. The announcement will remain accessible to others.</p>
            <ModalBtns>
              <CancelBtn onClick={() => setShowConfirm(false)}>Cancel</CancelBtn>
              <ConfirmBtn onClick={handleDelete} disabled={deleting}>
                {deleting ? 'Removing…' : 'Yes, Remove'}
              </ConfirmBtn>
            </ModalBtns>
          </ConfirmModal>
        </ConfirmBackdrop>
      )}
    </Page>
  );
};

export default AnnouncementDetails;