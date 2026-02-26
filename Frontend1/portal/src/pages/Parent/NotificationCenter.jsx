// import React, { useEffect, useState } from "react";
// import styled from "styled-components";
// import { motion, AnimatePresence } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import api from "../../api/api";

// /* ───────────────────────────────────────────── */
// /* Styled Components */
// /* ───────────────────────────────────────────── */

// const PageWrapper = styled.div`
//   max-width: 900px;
//   margin: auto;
//   padding: 40px 20px;
// `;

// const PageTitle = styled.h1`
//   font-size: 2rem;
//   margin-bottom: 30px;
//   color: ${({ theme }) => theme.text};
// `;

// const NotificationCard = styled(motion.div)`
//   padding: 18px;
//   border-radius: 14px;
//   margin-bottom: 12px;
//   cursor: pointer;
//   transition: all 0.25s ease;

//   background: ${({ unread, viewed }) =>
//     unread && !viewed
//       ? "rgba(239,68,68,0.2)"      /* Red = Unread */
//       : viewed
//       ? "rgba(234,179,8,0.25)"     /* Yellow = Read */
//       : "transparent"};

//   border: 1px solid rgba(0,0,0,0.08);

//   &:hover {
//     transform: translateY(-3px);
//   }

//   .header {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//   }

//   .title {
//     font-weight: 600;
//     font-size: 16px;
//   }

//   .meta {
//     font-size: 13px;
//     color: #ddd;
//     margin-top: 6px;
//     display: inline-block;
//     padding: 4px 10px;
//     background: rgba(0,0,0,0.6);
//     border-radius: 8px;
//   }

//   .priority {
//     padding: 4px 10px;
//     border-radius: 8px;
//     font-size: 12px;
//     font-weight: 600;
//   }
// `;

// const MessageModal = styled(motion.div)`
//   position: fixed;
//   inset: 0;
//   background: rgba(0,0,0,0.6);
//   backdrop-filter: blur(6px);
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   z-index: 1300;
// `;

// const MessageBox = styled(motion.div)`
//   width: 600px;
//   max-width: 95%;
//   background: ${({ theme }) => theme.background};
//   padding: 30px;
//   border-radius: 18px;
//   box-shadow: 0 20px 40px rgba(0,0,0,0.3);
// `;

// /* ───────────────────────────────────────────── */

// const NotificationCenter = () => {
//   const [notifications, setNotifications] = useState([]);
//   const [selectedNotification, setSelectedNotification] = useState(null);
//   const [viewedIds, setViewedIds] = useState(new Set());

//   const navigate = useNavigate();

//   /* Fetch notifications */
//   useEffect(() => {
//     fetchNotifications();
//   }, []);

//   const fetchNotifications = async () => {
//     try {
//       const res = await api.get("/api/notifications");
//       setNotifications(res.data.notifications || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   /* Open full message */
//   const openNotification = async (notif) => {
//     setSelectedNotification(notif);

//     try {
//       await api.patch(`/api/notifications/${notif.id}/read`);

//       setViewedIds(prev => new Set(prev).add(notif.id));
//       fetchNotifications();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <PageWrapper>
//       <PageTitle>Notifications</PageTitle>

//       {notifications.map((notif) => (
//         <NotificationCard
//           key={notif.id}
//           unread={!notif.is_read}
//           viewed={viewedIds.has(notif.id)}
//           onClick={() => openNotification(notif)}
//         >
//           <div className="header">
//             <div className="title">
//               {notif.title}
//             </div>

//             <div
//               className="priority"
//               style={{
//                 background:
//                   notif.priority === "high"
//                     ? "#ef4444"
//                     : notif.priority === "normal"
//                     ? "#eab308"
//                     : "#22c55e",
//                 color: "white"
//               }}
//             >
//               {notif.priority}
//             </div>
//           </div>

//           <div className="meta">
//             📅 {new Date(notif.created_at).toLocaleString()}
//           </div>
//         </NotificationCard>
//       ))}

//       {/* Message Modal */}
//       <AnimatePresence>
//         {selectedNotification && (
//           <MessageModal
//             onClick={() => setSelectedNotification(null)}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <MessageBox
//               onClick={(e) => e.stopPropagation()}
//               initial={{ scale: 0.8 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.8 }}
//             >
//               <h2>{selectedNotification.title}</h2>

//               <p style={{ marginTop: "20px", lineHeight: "1.6" }}>
//                 {selectedNotification.message}
//               </p>

//               <p style={{ marginTop: "20px", color: "#888" }}>
//                 📅 {new Date(selectedNotification.created_at).toLocaleString()}
//               </p>
//             </MessageBox>
//           </MessageModal>
//         )}
//       </AnimatePresence>
//     </PageWrapper>
//   );
// };

// export default NotificationCenter;








import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import api from "../../api/api";

/* ───────────────────────────── */

const PageWrapper = styled.div`
  max-width: 900px;
  margin: auto;
  padding: 40px 20px;
`;

const HeaderRow = styled.div`
  margin-bottom: 30px;
`;

const NotificationCard = styled.div`
  padding: 18px;
  border-radius: 14px;
  margin-bottom: 14px;
  cursor: pointer;
  transition: 0.25s;
  position: relative;

  background: ${({ unread }) =>
    unread
      ? "rgba(239,68,68,0.2)"      /* 🔴 Unread = Red */
      : "rgba(234,179,8,0.25)"};   /* 🟡 Read = Yellow */

  &:hover {
    transform: translateY(-3px);
  }
`;

const SoftDeleteButton = styled.button`
  position: absolute;
  right: 14px;
  top: 14px;

  padding: 8px 10px;
  border-radius: 8px;
  border: none;
  background: #ef4444;
  color: white;
  cursor: pointer;

  &:hover {
    background: #dc2626;
  }
`;

/* ───────────────────────────── */

const NotificationCenter = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/api/notifications");
      setNotifications(res.data.notifications || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  /* Open Notification → Mark Read + Navigate */
  const openNotification = async (notif) => {
    try {
      await api.patch(`/api/notifications/${notif.id}/read`);
      navigate(`/parent/announcement/${notif.id}`);
    } catch (err) {
      console.error(err);
    }
  };

  /* Soft delete individual notification */
  const handleSoftDelete = async (e, id) => {
    e.stopPropagation(); // prevent opening notification

    if (!window.confirm("Delete this announcement from your view?")) return;

    try {
      await api.delete(`/api/notifications/soft/${id}`);

      setNotifications(prev =>
        prev.filter(n => n.id !== id)
      );
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <PageWrapper>
      <HeaderRow>
        <h2>Announcements</h2>
      </HeaderRow>

      {notifications.length === 0 ? (
        <p>No announcements available</p>
      ) : (
        notifications.map((notif) => (
          <NotificationCard
            key={notif.id}
            unread={!notif.is_read}
            onClick={() => openNotification(notif)}
          >
            <h4>{notif.title}</h4>

            <small>
              📅 {new Date(notif.created_at).toLocaleString()}
            </small>

            {/* Individual Soft Delete Button */}
            <SoftDeleteButton
              onClick={(e) => handleSoftDelete(e, notif.id)}
            >
              <FaTrash size={14} />
            </SoftDeleteButton>
          </NotificationCard>
        ))
      )}
    </PageWrapper>
  );
};

export default NotificationCenter;