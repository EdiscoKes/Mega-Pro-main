





// import React, { useEffect, useState } from 'react';
// import styled from 'styled-components';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   FaBell,
//   FaUserCircle,
//   FaSignOutAlt,
//   FaTimes,
//   FaTrash
// } from 'react-icons/fa';
// import { useNavigate } from 'react-router-dom';
// import ThemeToggleButton from '../Global/ThemeToggleButton';
// import api from '../../api/api';

// /* ───────────────────────────────────────────── */
// /* Styled Components */
// /* ───────────────────────────────────────────── */

// const TopbarContainer = styled.header`
//   position: sticky;
//   top: 0;
//   width: 100%;
//   height: 70px;
//   background: ${({ theme }) => theme.background};
//   color: ${({ theme }) => theme.text};
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   display: flex;
//   justify-content: flex-end;
//   align-items: center;
//   padding: 0 24px;
//   z-index: 1000;
// `;

// const RightSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 18px;
// `;

// const IconButton = styled(motion.button)`
//   position: relative;
//   background: none;
//   border: none;
//   color: #2563eb;
//   cursor: pointer;
//   padding: 16px;
//   border-radius: 12px;

//   &:hover {
//     background: rgba(37,99,235,0.12);
//     transform: scale(1.05);
//   }
// `;

// const Badge = styled.span`
//   position: absolute;
//   top: 2px;
//   right: 2px;
//   background: #ef4444;
//   color: white;
//   font-size: 10px;
//   font-weight: 700;
//   min-width: 18px;
//   height: 18px;
//   border-radius: 50%;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// `;

// const UserMenu = styled.div`
//   position: relative;
// `;

// const DropdownMenu = styled(motion.div)`
//   position: absolute;
//   top: 50px;
//   right: 0;
//   width: 180px;
//   background: ${({ theme }) => theme.background};
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   box-shadow: 0 10px 25px rgba(0,0,0,0.2);
//   overflow: hidden;
// `;

// const DropdownItem = styled.button`
//   width: 100%;
//   padding: 12px 16px;
//   border: none;
//   background: none;
//   text-align: left;
//   display: flex;
//   gap: 10px;
//   align-items: center;
//   cursor: pointer;
//   color: ${({ theme }) => theme.text};

//   &:hover {
//     background: ${({ theme }) => theme.hoverBg};
//   }
// `;

// const BlurOverlay = styled(motion.div)`
//   position: fixed;
//   inset: 0;
//   backdrop-filter: blur(6px);
//   background: rgba(0,0,0,0.35);
//   z-index: 1100;
// `;

// const NotificationPanel = styled(motion.div)`
//   position: fixed;
//   top: 0;
//   right: 0;
//   width: 380px;
//   height: 100vh;
//   background: ${({ theme }) => theme.background};
//   box-shadow: -8px 0 30px rgba(0,0,0,0.3);
//   z-index: 1200;
//   padding: 24px;
//   overflow-y: auto;

//   @media(max-width:480px){
//     width: 100%;
//   }
// `;

// const PanelHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 20px;
// `;

// const NotificationListItem = styled.div`
//   padding: 14px 16px;
//   margin-bottom: 12px;
//   border-radius: 12px;
//   border: 1px solid rgba(0,0,0,0.1);
//   cursor: pointer;
//   transition: 0.25s;

//   background: ${({ unread, viewed }) =>
//     unread && !viewed
//       ? 'rgba(239,68,68,0.25)'
//       : viewed
//       ? 'rgba(234,179,8,0.30)'
//       : 'transparent'};

//   &:hover {
//     background: rgba(156,163,175,0.15);
//     transform: translateY(-2px);
//   }

//   .header{
//     display:flex;
//     justify-content:space-between;
//     align-items:center;
//   }

//   .title{
//     font-weight:700;
//   }

//   .actions{
//     display:flex;
//     gap:8px;
//   }

//   .time{
//     font-size:0.8rem;
//     font-weight:700;
//     background:rgba(0,0,0,0.65);
//     color:white;
//     padding:4px 8px;
//     border-radius:8px;
//     margin-top:6px;
//     display:inline-block;
//   }

//   .unread-dot{
//     width:8px;
//     height:8px;
//     background:white;
//     border-radius:50%;
//     margin-left:6px;
//     display:inline-block;
//   }
// `;

// /* ───────────────────────────────────────────── */

// const Topbar = ({ userRole }) => {

//   const [showNotifications, setShowNotifications] = useState(false);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [notifications, setNotifications] = useState([]);
//   const [unreadCount, setUnreadCount] = useState(0);
//   const [viewedIds, setViewedIds] = useState(new Set());

//   const navigate = useNavigate();

//   const isAdmin = userRole === "admin";
//   const isParent = userRole === "parent";

//   /* Fetch unread count */
//   const fetchUnreadCount = async () => {
//     try {
//       const res = await api.get('/api/notifications/unread-count');
//       setUnreadCount(res.data.unread || 0);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchUnreadCount();
//   }, []);

//   useEffect(() => {
//     if(showNotifications){
//       api.get('/api/notifications').then(res=>{
//         setNotifications(res.data.notifications || []);
//       });
//     }
//   }, [showNotifications]);

//   /* Role-based navigation */
//   const handleNotificationClick = async (notif) => {

//     setViewedIds(prev => new Set(prev).add(notif.id));

//     setShowNotifications(false);

//     await api.patch(`/api/notifications/${notif.id}/read`);

//     if(isAdmin){
//       navigate(`/admin/announcements/${notif.id}`);
//     }

//     if(isParent){
//       navigate(`/parent/announcement/${notif.id}`);
//     }

//     fetchUnreadCount();
//   };

//   const handleSoftDelete = async (e,id)=>{
//     e.stopPropagation();

//     if(!window.confirm("Hide this announcement from your view?")) return;

//     await api.delete(`/api/notifications/soft/${id}`);

//     setNotifications(prev => prev.filter(n=>n.id!==id));

//     fetchUnreadCount();
//   };

//   const handleLogout = ()=>{
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   return (
//     <>
//       <TopbarContainer>
//         <RightSection>

//           <ThemeToggleButton/>

//           <IconButton onClick={()=>setShowNotifications(true)}>
//             <FaBell size={20}/>
//             {unreadCount>0 && <Badge>{unreadCount}</Badge>}
//           </IconButton>

//           <UserMenu>
//             <IconButton onClick={()=>setShowDropdown(!showDropdown)}>
//               <FaUserCircle size={24}/>
//             </IconButton>

//             <AnimatePresence>
//               {showDropdown && (
//                 <DropdownMenu
//                   initial={{opacity:0,y:-10}}
//                   animate={{opacity:1,y:0}}
//                   exit={{opacity:0,y:-10}}
//                 >
//                   <DropdownItem onClick={handleLogout}>
//                     <FaSignOutAlt/> Logout
//                   </DropdownItem>
//                 </DropdownMenu>
//               )}
//             </AnimatePresence>
//           </UserMenu>

//         </RightSection>
//       </TopbarContainer>

//       {/* Notification Panel */}
//       <AnimatePresence>
//         {showNotifications && (
//           <>
//             <BlurOverlay
//               initial={{opacity:0}}
//               animate={{opacity:1}}
//               exit={{opacity:0}}
//               onClick={()=>setShowNotifications(false)}
//             />

//             <NotificationPanel
//               initial={{x:400}}
//               animate={{x:0}}
//               exit={{x:400}}
//             >
//               <PanelHeader>
//                 <h3>Notifications</h3>

//                 <IconButton onClick={()=>setShowNotifications(false)}>
//                   <FaTimes/>
//                 </IconButton>
//               </PanelHeader>

//               {notifications.length===0 ? (
//                 <p>No notifications</p>
//               ) : (
//                 notifications.map(notif=>(
//                   <NotificationListItem
//                     key={notif.id}
//                     unread={!notif.is_read}
//                     viewed={viewedIds.has(notif.id)}
//                     onClick={()=>handleNotificationClick(notif)}
//                   >
//                     <div className="header">
//                       <div className="title">
//                         {notif.title}
//                         {!notif.is_read && <span className="unread-dot"/>}
//                       </div>

//                       <div className="actions">
//                         <IconButton
//                           onClick={(e)=>handleSoftDelete(e,notif.id)}
//                         >
//                           <FaTrash size={14} color="#f59e0b"/>
//                         </IconButton>
//                       </div>
//                     </div>

//                     <div className="time">
//                       {new Date(notif.created_at).toLocaleString()}
//                     </div>
//                   </NotificationListItem>
//                 ))
//               )}

//             </NotificationPanel>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Topbar;




import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
  FaTimes,
  FaTrash
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import ThemeToggleButton from "../Global/ThemeToggleButton";
import api from "../../api/api";

/* ───────────────────────────────────────────── */

const TopbarContainer = styled.header`
  position: sticky;
  top: 0;
  width: 100%;
  height: 70px;
  background: ${({ theme }) => theme.background};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 24px;
  z-index: 1000;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
`;

const IconButton = styled(motion.button)`
  position: relative;
  background: none;
  border: none;
  color: #2563eb;
  cursor: pointer;
  padding: 16px;
  border-radius: 12px;

  &:hover{
    background: rgba(37,99,235,0.12);
  }
`;

const Badge = styled.span`
  position:absolute;
  top:2px;
  right:2px;
  background:#ef4444;
  color:white;
  font-size:10px;
  font-weight:700;
  min-width:18px;
  height:18px;
  border-radius:50%;
  display:flex;
  justify-content:center;
  align-items:center;
`;

const UserMenu = styled.div`
  position: relative;
`;

const DropdownMenu = styled(motion.div)`
  position:absolute;
  top:50px;
  right:0;
  width:180px;
  background:${({theme})=>theme.background};
  border-radius:12px;
  border:1px solid ${({theme})=>theme.border};
  box-shadow:0 10px 25px rgba(0,0,0,0.2);
  overflow:hidden;
`;

const DropdownItem = styled.button`
  width:100%;
  padding:12px 16px;
  border:none;
  background:none;
  display:flex;
  gap:10px;
  cursor:pointer;
  color:${({theme})=>theme.text};

  &:hover{
    background:${({theme})=>theme.hoverBg};
  }
`;

const BlurOverlay = styled(motion.div)`
  position: fixed;
  inset:0;
  backdrop-filter: blur(6px);
  background: rgba(0,0,0,0.35);
  z-index:1100;
`;

const NotificationPanel = styled(motion.div)`
  position: fixed;
  top:0;
  right:0;
  width:380px;
  height:100vh;
  background:${({theme})=>theme.background};
  box-shadow:-8px 0 30px rgba(0,0,0,0.3);
  z-index:1200;
  padding:24px;
  overflow-y:auto;

  @media(max-width:480px){
    width:100%;
  }
`;

const PanelHeader = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:20px;
`;

const NotificationListItem = styled.div`
  padding:14px;
  border-radius:12px;
  margin-bottom:12px;
  cursor:pointer;

  background:${({unread,viewed})=>
    unread && !viewed
      ? "rgba(239,68,68,0.25)"
      : viewed
      ? "rgba(234,179,8,0.3)"
      : "transparent"
  };

  border:1px solid rgba(0,0,0,0.1);

  .title{
    font-weight:700;
  }

  .time{
    font-size:0.8rem;
    background:rgba(0,0,0,0.6);
    color:white;
    padding:4px 8px;
    border-radius:6px;
    display:inline-block;
    margin-top:6px;
  }
`;

/* ───────────────────────────────────────────── */

const Topbar = ({ userRole }) => {

  const [showNotifications,setShowNotifications] = useState(false);
  const [showDropdown,setShowDropdown] = useState(false);
  const [notifications,setNotifications] = useState([]);
  const [unreadCount,setUnreadCount] = useState(0);
  const [viewedIds,setViewedIds] = useState(new Set());

  const navigate = useNavigate();

  const isAdmin = userRole === "admin";
  const isParent = userRole === "parent";
  const isTeacher = userRole === "teacher";

  /* Unread Count */
  const fetchUnreadCount = async()=>{
    try{
      const res = await api.get("/api/notifications/unread-count");
      setUnreadCount(res.data.unread || 0);
    }catch(err){
      console.error(err);
    }
  };

  useEffect(()=>{
    fetchUnreadCount();
  },[]);

  useEffect(()=>{
    if(showNotifications){
      api.get("/api/notifications").then(res=>{
        setNotifications(res.data.notifications || []);
      });
    }
  },[showNotifications]);

  /* Role Routing */
  const handleNotificationClick = async(notif)=>{

    setViewedIds(prev=>new Set(prev).add(notif.id));
    setShowNotifications(false);

    await api.patch(`/api/notifications/${notif.id}/read`);

    if(isAdmin){
      navigate(`/admin/announcements/${notif.id}`);
    }
    else if(isParent){
      navigate(`/parent/announcement/${notif.id}`);
    }
    else if(isTeacher){
      navigate(`/teacher/announcement/${notif.id}`);
    }

    fetchUnreadCount();
  };

  const handleSoftDelete = async(e,id)=>{
    e.stopPropagation();

    if(!window.confirm("Hide this announcement?")) return;

    await api.delete(`/api/notifications/soft/${id}`);

    setNotifications(prev=>prev.filter(n=>n.id!==id));

    fetchUnreadCount();
  };

  const handleLogout = ()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return(
    <>
      <TopbarContainer>
        <RightSection>

          <ThemeToggleButton/>

          <IconButton onClick={()=>setShowNotifications(true)}>
            <FaBell size={20}/>
            {unreadCount>0 && <Badge>{unreadCount}</Badge>}
          </IconButton>

          <UserMenu>
            <IconButton onClick={()=>setShowDropdown(!showDropdown)}>
              <FaUserCircle size={24}/>
            </IconButton>

            <AnimatePresence>
              {showDropdown && (
                <DropdownMenu
                  initial={{opacity:0,y:-10}}
                  animate={{opacity:1,y:0}}
                  exit={{opacity:0,y:-10}}
                >
                  <DropdownItem onClick={handleLogout}>
                    <FaSignOutAlt/> Logout
                  </DropdownItem>
                </DropdownMenu>
              )}
            </AnimatePresence>
          </UserMenu>

        </RightSection>
      </TopbarContainer>

      {/* Notification Panel */}
      <AnimatePresence>
        {showNotifications && (
          <>
            <BlurOverlay
              initial={{opacity:0}}
              animate={{opacity:1}}
              exit={{opacity:0}}
              onClick={()=>setShowNotifications(false)}
            />

            <NotificationPanel
              initial={{x:400}}
              animate={{x:0}}
              exit={{x:400}}
            >
              <PanelHeader>
                <h3>Notifications</h3>

                <IconButton onClick={()=>setShowNotifications(false)}>
                  <FaTimes/>
                </IconButton>
              </PanelHeader>

              {notifications.map(notif=>(
                <NotificationListItem
                  key={notif.id}
                  unread={!notif.is_read}
                  viewed={viewedIds.has(notif.id)}
                  onClick={()=>handleNotificationClick(notif)}
                >
                  <div className="title">
                    {notif.title}
                  </div>

                  <div className="time">
                    {new Date(notif.created_at).toLocaleString()}
                  </div>

                  <IconButton
                    onClick={(e)=>handleSoftDelete(e,notif.id)}
                  >
                    <FaTrash size={14} color="#f59e0b"/>
                  </IconButton>

                </NotificationListItem>
              ))}

            </NotificationPanel>
          </>
        )}
      </AnimatePresence>

    </>
  );
};

export default Topbar;