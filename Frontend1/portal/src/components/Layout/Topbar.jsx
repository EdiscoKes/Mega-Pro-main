
// // // import React, { useEffect, useState, useContext } from "react";
// // // import styled from "styled-components";
// // // import { motion, AnimatePresence } from "framer-motion";
// // // import {
// // //   FaBell,
// // //   FaUserCircle,
// // //   FaSignOutAlt,
// // //   FaTimes,
// // //   FaTrash,
// // //   FaQuestionCircle,
// // //   FaUser
// // // } from "react-icons/fa";
// // // import { useNavigate } from "react-router-dom";
// // // import ThemeToggleButton from "../Global/ThemeToggleButton";
// // // import api from "../../api/api";
// // // import { AuthContext } from "../../pages/Auth/AuthContext";

// // // /* ───────────────────────────────────────────── */
// // // const TopbarContainer = styled.header`
// // //   position: sticky;
// // //   top: 0;
// // //   width: 100%;
// // //   height: 70px;
// // //   background: ${({ theme }) => theme.background};
// // //   border-bottom: 1px solid ${({ theme }) => theme.border};
// // //   display: flex;
// // //   justify-content: flex-end;
// // //   align-items: center;
// // //   padding: 0 24px;
// // //   z-index: 1000;
// // // `;

// // // const RightSection = styled.div`
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 18px;
// // // `;

// // // const IconButton = styled(motion.button)`
// // //   position: relative;
// // //   background: none;
// // //   border: none;
// // //   color: #2563eb;
// // //   cursor: pointer;
// // //   padding: 16px;
// // //   border-radius: 12px;
// // //   &:hover {
// // //     background: rgba(37, 99, 235, 0.12);
// // //   }
// // // `;

// // // const Badge = styled.span`
// // //   position: absolute;
// // //   top: 2px;
// // //   right: 2px;
// // //   background: #ef4444;
// // //   color: white;
// // //   font-size: 10px;
// // //   font-weight: 700;
// // //   min-width: 18px;
// // //   height: 18px;
// // //   border-radius: 50%;
// // //   display: flex;
// // //   justify-content: center;
// // //   align-items: center;
// // // `;

// // // const UserMenu = styled.div`
// // //   position: relative;
// // // `;

// // // const DropdownMenu = styled(motion.div)`
// // //   position: absolute;
// // //   top: 55px;
// // //   right: 0;
// // //   width: 260px;
// // //   background: ${({ theme }) => theme.background};
// // //   border-radius: 16px;
// // //   border: 1px solid ${({ theme }) => theme.border};
// // //   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
// // //   overflow: hidden;
// // //   z-index: 1100;
// // // `;

// // // const UserInfo = styled.div`
// // //   padding: 16px 20px;
// // //   background: ${({ theme }) => theme.hoverBg};
// // //   border-bottom: 1px solid ${({ theme }) => theme.border};
// // // `;

// // // const UserName = styled.div`
// // //   font-weight: 600;
// // //   font-size: 1.1rem;
// // //   color: ${({ theme }) => theme.text};
// // // `;

// // // const UserEmail = styled.div`
// // //   font-size: 0.9rem;
// // //   color: #64748b;
// // //   margin-top: 2px;
// // // `;

// // // const UserRole = styled.div`
// // //   display: inline-block;
// // //   margin-top: 8px;
// // //   padding: 4px 12px;
// // //   background: #3b82f6;
// // //   color: white;
// // //   font-size: 0.8rem;
// // //   font-weight: 500;
// // //   border-radius: 20px;
// // // `;

// // // const DropdownItem = styled.button`
// // //   width: 100%;
// // //   padding: 14px 20px;
// // //   border: none;
// // //   background: none;
// // //   display: flex;
// // //   align-items: center;
// // //   gap: 12px;
// // //   cursor: pointer;
// // //   color: ${({ theme }) => theme.text};
// // //   font-size: 1rem;
// // //   &:hover {
// // //     background: ${({ theme }) => theme.hoverBg};
// // //   }
// // // `;

// // // const BlurOverlay = styled(motion.div)`
// // //   position: fixed;
// // //   inset: 0;
// // //   backdrop-filter: blur(6px);
// // //   background: rgba(0, 0, 0, 0.35);
// // //   z-index: 1050;
// // // `;


// // // const NotificationPanel = styled(motion.div)`
// // //   position: fixed;
// // //   top:0;
// // //   right:0;
// // //   width:380px;
// // //   height:100vh;
// // //   background:${({theme})=>theme.background};
// // //   box-shadow:-8px 0 30px rgba(0,0,0,0.3);
// // //   z-index:1200;
// // //   padding:24px;
// // //   overflow-y:auto;

// // //   @media(max-width:480px){
// // //     width:100%;
// // //   }
// // // `;


// // // const PanelHeader = styled.div`
// // //   display: flex;
// // //   justify-content: space-between;
// // //   align-items: center;
// // //   margin-bottom: 20px;
// // // `;

// // // const NotificationListItem = styled.div`
// // //   padding: 14px 16px;
// // //   margin-bottom: 12px;
// // //   border-radius: 12px;
// // //   border: 1px solid rgba(0,0,0,0.1);
// // //   cursor: pointer;
// // //   transition: 0.25s;

// // //   background: ${({ unread, viewed }) =>
// // //     unread && !viewed
// // //       ? 'rgba(239,68,68,0.25)'
// // //       : viewed
// // //       ? 'rgba(234,179,8,0.30)'
// // //       : 'transparent'};

// // //   &:hover {
// // //     background: rgba(156,163,175,0.15);
// // //     transform: translateY(-2px);
// // //   }

// // //   .header{
// // //     display:flex;
// // //     justify-content:space-between;
// // //     align-items:center;
// // //   }

// // //   .title{
// // //     font-weight:700;
// // //   }

// // //   .actions{
// // //     display:flex;
// // //     gap:8px;
// // //   }

// // //   .time{
// // //     font-size:0.8rem;
// // //     font-weight:700;
// // //     background:rgba(0,0,0,0.65);
// // //     color:white;
// // //     padding:4px 8px;
// // //     border-radius:8px;
// // //     margin-top:6px;
// // //     display:inline-block;
// // //   }

// // //   .unread-dot{
// // //     width:8px;
// // //     height:8px;
// // //     background:white;
// // //     border-radius:50%;
// // //     margin-left:6px;
// // //     display:inline-block;
// // //   }
// // // `;


// // // /* ───────────────────────────────────────────── */
// // // const Topbar = ({ userRole }) => {
//   // const { user } = useContext(AuthContext);


// // //   const [showNotifications,setShowNotifications] = useState(false);
// // //   const [showDropdown,setShowDropdown] = useState(false);
// // //   const [notifications,setNotifications] = useState([]);
// // //   const [unreadCount,setUnreadCount] = useState(0);
// // //   const [viewedIds,setViewedIds] = useState(new Set());


// // //   const navigate = useNavigate();


// // //   const handleHelpCenterClick = () => {
// // //     setShowDropdown(false);

// // //     const role = user?.role?.toLowerCase();

// // //     if (role === 'admin') {
// // //       navigate('/admin/help-center');
// // //     } else {
// // //       // Teachers, Parents, Students go to general Help Center
// // //       navigate('/help-center');
// // //     }
// // //   };


// // //   const isAdmin = userRole === "admin";
// // //   const isParent = userRole === "parent";
// // //   const isTeacher = userRole === "teacher";

// // //   /* Unread Count */
// // //   const fetchUnreadCount = async()=>{
// // //     try{
// // //       const res = await api.get("/api/notifications/unread-count");
// // //       setUnreadCount(res.data.unread || 0);
// // //     }catch(err){
// // //       console.error(err);
// // //     }
// // //   };

// // //   useEffect(()=>{
// // //     fetchUnreadCount();
// // //   },[]);

// // //   useEffect(()=>{
// // //     if(showNotifications){
// // //       api.get("/api/notifications").then(res=>{
// // //         setNotifications(res.data.notifications || []);
// // //       });
// // //     }
// // //   },[showNotifications]);

// // //   /* Role Routing */
// // //   const handleNotificationClick = async(notif)=>{

// // //     setViewedIds(prev=>new Set(prev).add(notif.id));
// // //     setShowNotifications(false);

// // //     await api.patch(`/api/notifications/${notif.id}/read`);

// // //     if(isAdmin){
// // //       navigate(`/admin/announcements/${notif.id}`);
// // //     }
// // //     else if(isParent){
// // //       navigate(`/parent/announcement/${notif.id}`);
// // //     }
// // //     else if(isTeacher){
// // //       navigate(`/teacher/announcement/${notif.id}`);
// // //     }

// // //     fetchUnreadCount();
// // //   };

// // //   const handleSoftDelete = async(e,id)=>{
// // //     e.stopPropagation();

// // //     if(!window.confirm("Hide this announcement?")) return;

// // //     await api.delete(`/api/notifications/soft/${id}`);

// // //     setNotifications(prev=>prev.filter(n=>n.id!==id));

// // //     fetchUnreadCount();
// // //   };

// // //   const handleLogout = ()=>{
// // //     localStorage.removeItem("token");
// // //     localStorage.removeItem("user");
// // //     navigate("/login");
// // //   };



// // //   const handleHelpCenter = () => {
// // //     setShowDropdown(false);
// // //     navigate("/help-center");   // Change this route as needed
// // //   };

// // //   return (
// // //     <>
// // //       <TopbarContainer>
// // //         <RightSection>
// // //           <ThemeToggleButton />

// // //           <IconButton onClick={() => setShowNotifications(true)}>
// // //             <FaBell size={20} />
// // //             {/* Add badge if needed */}

// // //              {unreadCount>0 && <Badge>{unreadCount}</Badge>}
// // //           </IconButton>

// // //           <UserMenu>
// // //             <IconButton onClick={() => setShowDropdown(!showDropdown)}>
// // //               <FaUserCircle size={26} />
// // //             </IconButton>

// // //             <AnimatePresence>
// // //               {showDropdown && (
// // //                 <>
// // //                   <BlurOverlay
// // //                     initial={{ opacity: 0 }}
// // //                     animate={{ opacity: 1 }}
// // //                     exit={{ opacity: 0 }}
// // //                     onClick={() => setShowDropdown(false)}
// // //                   />
// // //                   <DropdownMenu
// // //                     initial={{ opacity: 0, y: -10 }}
// // //                     animate={{ opacity: 1, y: 0 }}
// // //                     exit={{ opacity: 0, y: -10 }}
// // //                   >
// // //                     <UserInfo>
// // //                       <UserName>
// // //                         {user?.first_name} {user?.last_name}
// // //                       </UserName>
// // //                       <UserEmail>{user?.email}</UserEmail>
// // //                       <UserRole>{user?.role?.toUpperCase()}</UserRole>
// // //                     </UserInfo>


// // // {/* <UserInfo>
// // //                   <strong>{user?.first_name} {user?.last_name}</strong>
// // //                   <p>{user?.email}</p>
// // //                   <RoleBadge>{user?.role}</RoleBadge> */}
// // //                 {/* </UserInfo> */}
// // //                     {/* <DropdownItem onClick={handleHelpCenter}>
// // //                       <FaQuestionCircle /> Help Center
// // //                     </DropdownItem> */}

// // //                     <DropdownItem onClick={handleHelpCenterClick}>
// // //                   <FaQuestionCircle /> Help Center
// // //                 </DropdownItem>

// // //                     <DropdownItem onClick={handleLogout}>
// // //                       <FaSignOutAlt /> Logout
// // //                     </DropdownItem>
// // //                   </DropdownMenu>
// // //                 </>
// // //               )}
// // //             </AnimatePresence>
// // //           </UserMenu>
// // //         </RightSection>
// // //       </TopbarContainer>

// // //       {/* Your existing Notification Panel remains unchanged */}



// // //       {/* Notification Panel */}
// // //       <AnimatePresence>
// // //         {showNotifications && (
// // //           <>
// // //             <BlurOverlay
// // //               initial={{opacity:0}}
// // //               animate={{opacity:1}}
// // //               exit={{opacity:0}}
// // //               onClick={()=>setShowNotifications(false)}
// // //             />

// // //             <NotificationPanel
// // //               initial={{x:400}}
// // //               animate={{x:0}}
// // //               exit={{x:400}}
// // //             >
// // //               <PanelHeader>
// // //                 <h3>Notifications</h3>

// // //                 <IconButton onClick={()=>setShowNotifications(false)}>
// // //                   <FaTimes/>
// // //                 </IconButton>
// // //               </PanelHeader>

// // //               {notifications.map(notif=>(
// // //                 <NotificationListItem
// // //                   key={notif.id}
// // //                   unread={!notif.is_read}
// // //                   viewed={viewedIds.has(notif.id)}
// // //                   onClick={()=>handleNotificationClick(notif)}
// // //                 >
// // //                   <div className="title">
// // //                     {notif.title}
// // //                   </div>

// // //                   <div className="time">
// // //                     {new Date(notif.created_at).toLocaleString()}
// // //                   </div>

// // //                   <IconButton
// // //                     onClick={(e)=>handleSoftDelete(e,notif.id)}
// // //                   >
// // //                     <FaTrash size={14} color="#f59e0b"/>
// // //                   </IconButton>

// // //                 </NotificationListItem>
// // //               ))}

// // //             </NotificationPanel>
// // //           </>
// // //         )}
// // //       </AnimatePresence>


// // //     </>
// // //   );
// // // };

// // // export default Topbar;




// // // src/components/Layout/Topbar.jsx
// // import React, { useEffect, useState, useContext, useRef } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import {
// //   FaBell, FaUserCircle, FaSignOutAlt, FaTimes,
// //   FaTrash, FaQuestionCircle, FaSearch, FaChevronDown,
// //   FaCheckDouble, FaCircle,
// // } from 'react-icons/fa';
// // import { useNavigate } from 'react-router-dom';
// // import styled, { useTheme } from 'styled-components';
// // import ThemeToggleButton from '../Global/ThemeToggleButton';
// // import api from '../../api/api';
// // import { AuthContext } from '../../pages/Auth/AuthContext';

// // /* ─── Styled Components (theme-aware) ─── */

// // const Bar = styled.header`
// //   position: sticky;
// //   top: 0;
// //   width: 100%;
// //   height: 64px;
// //   background: ${({ theme }) => theme.topbarBg};
// //   border-bottom: 1px solid ${({ theme }) => theme.topbarBorder};
// //   backdrop-filter: blur(16px);
// //   -webkit-backdrop-filter: blur(16px);
// //   display: flex;
// //   align-items: center;
// //   justify-content: space-between;
// //   padding: 0 20px 0 24px;
// //   z-index: 900;
// //   transition: background 0.35s, border-color 0.35s;

// //   @media (max-width: 600px) {
// //     padding: 0 12px;
// //     height: 58px;
// //   }
// // `;

// // const LeftSection = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   flex: 1;
// //   min-width: 0;
// // `;

// // const PageTitle = styled.div`
// //   font-family: 'Sora', sans-serif;
// //   font-weight: 700;
// //   font-size: 16px;
// //   color: ${({ theme }) => theme.text};
// //   white-space: nowrap;
// //   overflow: hidden;
// //   text-overflow: ellipsis;
// //   transition: color 0.3s;

// //   @media (max-width: 480px) { font-size: 14px; }
// // `;

// // const PageSubtitle = styled.div`
// //   font-size: 11px;
// //   color: ${({ theme }) => theme.muted};
// //   font-family: 'JetBrains Mono', monospace;
// //   text-transform: uppercase;
// //   letter-spacing: 0.07em;
// //   margin-top: 1px;
// //   transition: color 0.3s;

// //   @media (max-width: 480px) { display: none; }
// // `;

// // const RightSection = styled.div`
// //   display: flex;
// //   align-items: center;
// //   gap: 6px;
// //   flex-shrink: 0;
// // `;

// // const IconBtn = styled(motion.button)`
// //   position: relative;
// //   width: 40px;
// //   height: 40px;
// //   border-radius: 12px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.surface};
// //   color: ${({ theme }) => theme.textSecondary};
// //   cursor: pointer;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   transition: background 0.2s, border-color 0.2s, color 0.2s;
// //   outline: none;

// //   &:hover {
// //     background: ${({ theme }) => theme.hoverBg};
// //     color: ${({ theme }) => theme.primary};
// //     border-color: ${({ theme }) => theme.primary};
// //   }

// //   @media (max-width: 360px) { width: 36px; height: 36px; border-radius: 10px; }
// // `;

// // const Badge = styled(motion.span)`
// //   position: absolute;
// //   top: -3px;
// //   right: -3px;
// //   background: linear-gradient(135deg, #ff5f7e, #ff3d5a);
// //   color: #fff;
// //   font-size: 9px;
// //   font-weight: 700;
// //   font-family: 'Sora', sans-serif;
// //   min-width: 17px;
// //   height: 17px;
// //   border-radius: 99px;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   padding: 0 3px;
// //   border: 2px solid ${({ theme }) => theme.topbarBg};
// //   box-shadow: 0 2px 6px rgba(255,61,90,0.4);
// //   transition: border-color 0.35s;
// // `;

// // /* ── User avatar pill ── */
// // const AvatarPill = styled(motion.button)`
// //   display: flex;
// //   align-items: center;
// //   gap: 9px;
// //   padding: 5px 12px 5px 5px;
// //   border-radius: 40px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   background: ${({ theme }) => theme.surface};
// //   cursor: pointer;
// //   outline: none;
// //   transition: background 0.2s, border-color 0.2s;

// //   &:hover {
// //     background: ${({ theme }) => theme.hoverBg};
// //     border-color: ${({ theme }) => theme.primary};
// //   }

// //   @media (max-width: 480px) {
// //     padding: 5px;
// //     border-radius: 50%;
// //     gap: 0;
// //   }
// // `;

// // const AvatarCircle = styled.div`
// //   width: 30px;
// //   height: 30px;
// //   border-radius: 50%;
// //   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   font-family: 'Sora', sans-serif;
// //   font-weight: 700;
// //   font-size: 12px;
// //   color: ${({ theme }) => theme.primaryText};
// //   flex-shrink: 0;
// // `;

// // const AvatarName = styled.span`
// //   font-family: 'Sora', sans-serif;
// //   font-weight: 600;
// //   font-size: 12.5px;
// //   color: ${({ theme }) => theme.text};
// //   white-space: nowrap;
// //   max-width: 80px;
// //   overflow: hidden;
// //   text-overflow: ellipsis;
// //   transition: color 0.3s;

// //   @media (max-width: 480px) { display: none; }
// // `;

// // /* ── Dropdown ── */
// // const Dropdown = styled(motion.div)`
// //   position: absolute;
// //   top: calc(100% + 10px);
// //   right: 0;
// //   width: 280px;
// //   background: ${({ theme }) => theme.surface};
// //   border: 1px solid ${({ theme }) => theme.border};
// //   border-radius: 18px;
// //   box-shadow: ${({ theme }) => theme.shadowStrong};
// //   overflow: hidden;
// //   z-index: 1200;
// //   transition: background 0.3s, border-color 0.3s;

// //   @media (max-width: 360px) { width: 260px; }
// // `;

// // const DropUserInfo = styled.div`
// //   padding: 18px 20px 14px;
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   border-bottom: 1px solid ${({ theme }) => theme.border};
// //   transition: background 0.3s, border-color 0.3s;
// // `;

// // const DropName = styled.div`
// //   font-family: 'Sora', sans-serif;
// //   font-weight: 700;
// //   font-size: 15px;
// //   color: ${({ theme }) => theme.text};
// //   transition: color 0.3s;
// // `;

// // const DropEmail = styled.div`
// //   font-size: 12px;
// //   color: ${({ theme }) => theme.muted};
// //   margin-top: 2px;
// //   font-family: 'JetBrains Mono', monospace;
// //   transition: color 0.3s;
// // `;

// // const RolePill = styled.span`
// //   display: inline-block;
// //   margin-top: 8px;
// //   padding: 3px 11px;
// //   background: ${({ theme }) => theme.activeBg};
// //   border: 1px solid ${({ theme }) => theme.primary}33;
// //   color: ${({ theme }) => theme.primary};
// //   font-size: 10px;
// //   font-weight: 600;
// //   font-family: 'JetBrains Mono', monospace;
// //   text-transform: uppercase;
// //   letter-spacing: 0.08em;
// //   border-radius: 99px;
// //   transition: background 0.3s, border-color 0.3s, color 0.3s;
// // `;

// // const DropBtn = styled(motion.button)`
// //   width: 100%;
// //   padding: 13px 20px;
// //   border: none;
// //   background: none;
// //   display: flex;
// //   align-items: center;
// //   gap: 13px;
// //   cursor: pointer;
// //   color: ${({ theme }) => theme.textSecondary};
// //   font-family: 'Sora', sans-serif;
// //   font-size: 13.5px;
// //   font-weight: 500;
// //   transition: background 0.2s, color 0.2s;
// //   text-align: left;

// //   &:hover {
// //     background: ${({ theme }) => theme.hoverBg};
// //     color: ${({ theme }) => theme.primary};
// //   }

// //   &.danger:hover {
// //     background: rgba(255,61,90,0.08);
// //     color: #ff3d5a;
// //   }
// // `;

// // const DropDivider = styled.div`
// //   height: 1px;
// //   background: ${({ theme }) => theme.border};
// //   margin: 4px 0;
// //   transition: background 0.3s;
// // `;

// // /* ── Notification Panel ── */
// // const BlurOverlay = styled(motion.div)`
// //   position: fixed;
// //   inset: 0;
// //   background: rgba(0,0,0,0.45);
// //   backdrop-filter: blur(5px);
// //   z-index: 1100;
// // `;

// // const NotifPanel = styled(motion.aside)`
// //   position: fixed;
// //   top: 0;
// //   right: 0;
// //   width: 400px;
// //   height: 100vh;
// //   background: ${({ theme }) => theme.surface};
// //   border-left: 1px solid ${({ theme }) => theme.border};
// //   box-shadow: -8px 0 50px rgba(0,0,0,0.3);
// //   z-index: 1200;
// //   display: flex;
// //   flex-direction: column;
// //   overflow: hidden;
// //   transition: background 0.3s, border-color 0.3s;

// //   @media (max-width: 480px) { width: 100%; }
// // `;

// // const NotifHeader = styled.div`
// //   padding: 22px 20px 16px;
// //   border-bottom: 1px solid ${({ theme }) => theme.border};
// //   display: flex;
// //   align-items: center;
// //   justify-content: space-between;
// //   flex-shrink: 0;
// //   background: ${({ theme }) => theme.backgroundAlt};
// //   transition: background 0.3s, border-color 0.3s;
// // `;

// // const NotifTitle = styled.h3`
// //   font-family: 'Sora', sans-serif;
// //   font-size: 17px;
// //   font-weight: 700;
// //   color: ${({ theme }) => theme.text};
// //   display: flex;
// //   align-items: center;
// //   gap: 10px;
// //   transition: color 0.3s;
// // `;

// // const NotifScroll = styled.div`
// //   flex: 1;
// //   overflow-y: auto;
// //   padding: 14px 16px;

// //   &::-webkit-scrollbar { width: 3px; }
// //   &::-webkit-scrollbar-thumb {
// //     background: ${({ theme }) => theme.border};
// //     border-radius: 99px;
// //   }
// // `;

// // const NotifCard = styled(motion.div)`
// //   padding: 14px 16px;
// //   margin-bottom: 10px;
// //   border-radius: 14px;
// //   border: 1px solid ${({ theme }) => theme.border};
// //   cursor: pointer;
// //   transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
// //   background: ${({ $unread, $viewed, theme }) =>
// //     $unread && !$viewed
// //       ? theme.notifUnread
// //       : $viewed
// //       ? theme.notifViewed
// //       : theme.backgroundAlt};
// //   position: relative;
// //   overflow: hidden;

// //   &:hover {
// //     transform: translateY(-2px);
// //     box-shadow: ${({ theme }) => theme.shadow};
// //     background: ${({ theme }) => theme.hoverBg};
// //   }

// //   /* Left accent strip */
// //   &::before {
// //     content: '';
// //     position: absolute;
// //     left: 0; top: 0; bottom: 0;
// //     width: 3px;
// //     border-radius: 3px 0 0 3px;
// //     background: ${({ $unread, $viewed, theme }) =>
// //       $unread && !$viewed
// //         ? '#ff5f7e'
// //         : $viewed
// //         ? '#f59e0b'
// //         : theme.border};
// //     transition: background 0.3s;
// //   }
// // `;

// // const NotifCardTitle = styled.div`
// //   font-family: 'Sora', sans-serif;
// //   font-weight: 600;
// //   font-size: 13.5px;
// //   color: ${({ theme }) => theme.text};
// //   margin-bottom: 5px;
// //   display: flex;
// //   align-items: flex-start;
// //   justify-content: space-between;
// //   gap: 8px;
// //   transition: color 0.3s;
// // `;

// // const NotifTime = styled.span`
// //   font-size: 10px;
// //   font-family: 'JetBrains Mono', monospace;
// //   color: ${({ theme }) => theme.muted};
// //   white-space: nowrap;
// //   flex-shrink: 0;
// //   margin-top: 2px;
// //   transition: color 0.3s;
// // `;

// // const DeleteBtn = styled(motion.button)`
// //   background: none;
// //   border: none;
// //   cursor: pointer;
// //   color: ${({ theme }) => theme.muted};
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   padding: 4px;
// //   border-radius: 6px;
// //   transition: color 0.2s, background 0.2s;
// //   flex-shrink: 0;

// //   &:hover { color: #ff5f7e; background: rgba(255,95,126,0.1); }
// // `;

// // const EmptyState = styled.div`
// //   display: flex;
// //   flex-direction: column;
// //   align-items: center;
// //   justify-content: center;
// //   height: 100%;
// //   padding: 40px 20px;
// //   color: ${({ theme }) => theme.muted};
// //   font-family: 'Sora', sans-serif;
// //   text-align: center;
// //   gap: 12px;

// //   svg { opacity: 0.3; }
// //   p { font-size: 13px; line-height: 1.6; }
// // `;

// // /* ─────────────────────────────────────────────────────── */

// // const Topbar = ({ userRole }) => {
// //   const theme = useTheme();
// //   const { user } = useContext(AuthContext);
// //   const navigate = useNavigate();

// //   const [showNotif,   setShowNotif]   = useState(false);
// //   const [showDrop,    setShowDrop]    = useState(false);
// //   const [notifications, setNotifs]   = useState([]);
// //   const [unreadCount, setUnread]      = useState(0);
// //   const [viewedIds,   setViewedIds]   = useState(new Set());
// //   const dropRef = useRef(null);

// //   const isAdmin   = userRole === 'admin';
// //   const isParent  = userRole === 'parent';
// //   const isTeacher = userRole === 'teacher';

// //   /* ── Initials ── */
// //   const initials = `${user?.first_name?.[0] || ''}${user?.last_name?.[0] || ''}`.toUpperCase() || '?';

// //   /* ── Page title by role ── */
// //   const roleLabels = { admin: 'Admin Portal', teacher: 'Teacher Portal', parent: 'Parent Portal' };
// //   const roleTitle  = roleLabels[userRole] || 'Dashboard';

// //   /* ── Click-outside to close dropdown ── */
// //   useEffect(() => {
// //     const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setShowDrop(false); };
// //     document.addEventListener('mousedown', handler);
// //     return () => document.removeEventListener('mousedown', handler);
// //   }, []);

// //   /* ── Fetch unread count ── */
// //   const fetchUnread = async () => {
// //     try {
// //       const res = await api.get('/api/notifications/unread-count');
// //       setUnread(res.data.unread || 0);
// //     } catch {}
// //   };

// //   useEffect(() => { fetchUnread(); }, []);

// //   useEffect(() => {
// //     if (showNotif) {
// //       api.get('/api/notifications')
// //         .then(res => setNotifs(res.data.notifications || []))
// //         .catch(() => {});
// //     }
// //   }, [showNotif]);

// //   /* ── Handlers ── */
// //   const handleNotifClick = async (notif) => {
// //     setViewedIds(prev => new Set(prev).add(notif.id));
// //     setShowNotif(false);
// //     await api.patch(`/api/notifications/${notif.id}/read`).catch(() => {});
// //     const route = isAdmin   ? `/admin/announcements/${notif.id}`
// //                 : isParent  ? `/parent/announcement/${notif.id}`
// //                 : isTeacher ? `/teacher/announcement/${notif.id}`
// //                 : '/';
// //     navigate(route);
// //     fetchUnread();
// //   };

// //   const handleDelete = async (e, id) => {
// //     e.stopPropagation();
// //     if (!window.confirm('Hide this notification?')) return;
// //     await api.delete(`/api/notifications/soft/${id}`).catch(() => {});
// //     setNotifs(prev => prev.filter(n => n.id !== id));
// //     fetchUnread();
// //   };

// //   const handleHelp = () => {
// //     setShowDrop(false);
// //     navigate(isAdmin ? '/admin/help-center' : '/help-center');
// //   };

// //   const handleLogout = () => {
// //     localStorage.removeItem('token');
// //     localStorage.removeItem('user');
// //     navigate('/login');
// //   };

// //   /* ── Format time ── */
// //   const formatTime = (ts) => {
// //     const d = new Date(ts);
// //     const now = new Date();
// //     const diff = (now - d) / 1000;
// //     if (diff < 60)   return 'Just now';
// //     if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
// //     if (diff < 86400)return `${Math.floor(diff / 3600)}h ago`;
// //     return d.toLocaleDateString();
// //   };

// //   return (
// //     <>
// //       <Bar>
// //         {/* Left — Page title */}
// //         <LeftSection>
// //           <div>
// //             <PageTitle>{roleTitle}</PageTitle>
// //             <PageSubtitle>School Management System</PageSubtitle>
// //           </div>
// //         </LeftSection>

// //         {/* Right — Controls */}
// //         <RightSection>
// //           {/* Theme toggle */}
// //           <ThemeToggleButton />

// //           {/* Notifications bell */}
// //           <IconBtn
// //             onClick={() => setShowNotif(true)}
// //             whileTap={{ scale: 0.93 }}
// //             aria-label="Notifications"
// //           >
// //             <FaBell size={17} />
// //             <AnimatePresence>
// //               {unreadCount > 0 && (
// //                 <Badge
// //                   key="badge"
// //                   initial={{ scale: 0 }}
// //                   animate={{ scale: 1 }}
// //                   exit={{ scale: 0 }}
// //                 >
// //                   {unreadCount > 99 ? '99+' : unreadCount}
// //                 </Badge>
// //               )}
// //             </AnimatePresence>
// //           </IconBtn>

// //           {/* User pill + dropdown */}
// //           <div style={{ position: 'relative' }} ref={dropRef}>
// //             <AvatarPill
// //               onClick={() => setShowDrop(p => !p)}
// //               whileTap={{ scale: 0.97 }}
// //               aria-label="User menu"
// //               aria-expanded={showDrop}
// //             >
// //               <AvatarCircle>{initials}</AvatarCircle>
// //               <AvatarName>{user?.first_name || 'Account'}</AvatarName>
// //               <FaChevronDown
// //                 size={10}
// //                 color={theme.muted}
// //                 style={{ transform: showDrop ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }}
// //               />
// //             </AvatarPill>

// //             <AnimatePresence>
// //               {showDrop && (
// //                 <Dropdown
// //                   initial={{ opacity: 0, y: -8, scale: 0.97 }}
// //                   animate={{ opacity: 1, y: 0,  scale: 1 }}
// //                   exit={{    opacity: 0, y: -8, scale: 0.97 }}
// //                   transition={{ duration: 0.2, ease: [0.4,0,0.2,1] }}
// //                 >
// //                   <DropUserInfo>
// //                     <div style={{ display:'flex', alignItems:'center', gap:12 }}>
// //                       <AvatarCircle style={{ width:42, height:42, fontSize:16 }}>
// //                         {initials}
// //                       </AvatarCircle>
// //                       <div>
// //                         <DropName>{user?.first_name} {user?.last_name}</DropName>
// //                         <DropEmail>{user?.email}</DropEmail>
// //                         <RolePill>{user?.role?.toUpperCase()}</RolePill>
// //                       </div>
// //                     </div>
// //                   </DropUserInfo>

// //                   <DropBtn
// //                     whileHover={{ x: 3 }}
// //                     onClick={handleHelp}
// //                   >
// //                     <FaQuestionCircle size={15} color={theme.primary} />
// //                     Help Center
// //                   </DropBtn>

// //                   <DropDivider />

// //                   <DropBtn
// //                     className="danger"
// //                     whileHover={{ x: 3 }}
// //                     onClick={handleLogout}
// //                   >
// //                     <FaSignOutAlt size={15} color="#ff5f7e" />
// //                     Sign Out
// //                   </DropBtn>
// //                 </Dropdown>
// //               )}
// //             </AnimatePresence>
// //           </div>
// //         </RightSection>
// //       </Bar>

// //       {/* ─── Notification panel ─── */}
// //       <AnimatePresence>
// //         {showNotif && (
// //           <>
// //             <BlurOverlay
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               exit={{ opacity: 0 }}
// //               onClick={() => setShowNotif(false)}
// //             />
// //             <NotifPanel
// //               initial={{ x: '100%' }}
// //               animate={{ x: 0 }}
// //               exit={{ x: '100%' }}
// //               transition={{ type: 'spring', stiffness: 320, damping: 35 }}
// //             >
// //               {/* Header */}
// //               <NotifHeader>
// //                 <NotifTitle>
// //                   <FaBell size={16} color={theme.primary} />
// //                   Notifications
// //                   {unreadCount > 0 && (
// //                     <span style={{
// //                       background: 'linear-gradient(135deg,#ff5f7e,#ff3d5a)',
// //                       color: '#fff', fontSize: 10, fontWeight: 700,
// //                       padding: '2px 7px', borderRadius: 99,
// //                       fontFamily: 'Sora,sans-serif',
// //                     }}>
// //                       {unreadCount} new
// //                     </span>
// //                   )}
// //                 </NotifTitle>
// //                 <IconBtn
// //                   onClick={() => setShowNotif(false)}
// //                   whileTap={{ scale: 0.9 }}
// //                   aria-label="Close"
// //                   style={{ width:36, height:36 }}
// //                 >
// //                   <FaTimes size={15} />
// //                 </IconBtn>
// //               </NotifHeader>

// //               {/* List */}
// //               <NotifScroll>
// //                 {notifications.length === 0 ? (
// //                   <EmptyState>
// //                     <FaBell size={40} />
// //                     <p>You're all caught up!<br />No notifications right now.</p>
// //                   </EmptyState>
// //                 ) : (
// //                   <AnimatePresence initial={false}>
// //                     {notifications.map((notif, i) => (
// //                       <NotifCard
// //                         key={notif.id}
// //                         $unread={!notif.is_read}
// //                         $viewed={viewedIds.has(notif.id)}
// //                         onClick={() => handleNotifClick(notif)}
// //                         initial={{ opacity: 0, y: 10 }}
// //                         animate={{ opacity: 1, y: 0 }}
// //                         exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
// //                         transition={{ delay: i * 0.04 }}
// //                         layout
// //                       >
// //                         <NotifCardTitle>
// //                           <span style={{ flex: 1 }}>{notif.title}</span>
// //                           <DeleteBtn
// //                             onClick={(e) => handleDelete(e, notif.id)}
// //                             whileTap={{ scale: 0.9 }}
// //                             aria-label="Delete notification"
// //                           >
// //                             <FaTrash size={12} />
// //                           </DeleteBtn>
// //                         </NotifCardTitle>
// //                         <NotifTime>{formatTime(notif.created_at)}</NotifTime>

// //                         {/* Status indicator */}
// //                         {!notif.is_read && !viewedIds.has(notif.id) && (
// //                           <div style={{
// //                             display: 'flex', alignItems: 'center', gap: 5,
// //                             marginTop: 6, fontSize: 10,
// //                             color: '#ff5f7e', fontFamily: 'Sora,sans-serif', fontWeight: 600,
// //                           }}>
// //                             <FaCircle size={5} color="#ff5f7e" />
// //                             Unread
// //                           </div>
// //                         )}
// //                         {viewedIds.has(notif.id) && (
// //                           <div style={{
// //                             display: 'flex', alignItems: 'center', gap: 5,
// //                             marginTop: 6, fontSize: 10,
// //                             color: '#f59e0b', fontFamily: 'Sora,sans-serif', fontWeight: 600,
// //                           }}>
// //                             <FaCheckDouble size={10} color="#f59e0b" />
// //                             Just viewed
// //                           </div>
// //                         )}
// //                       </NotifCard>
// //                     ))}
// //                   </AnimatePresence>
// //                 )}
// //               </NotifScroll>
// //             </NotifPanel>
// //           </>
// //         )}
// //       </AnimatePresence>
// //     </>
// //   );
// // };

// // export default Topbar;




// /* ─── Styled Components ─── */

// // const Bar = styled.header`
// //   position: sticky;
// //   top: 0;
// //   /* stretch from current left edge to right edge — sidebar handles its own space */
// //   width: 100%;
// //   height: 64px;
// //   background: ${({ theme }) => theme.topbarBg};
// //   border-bottom: 1px solid ${({ theme }) => theme.topbarBorder};
// //   backdrop-filter: blur(16px);
// //   -webkit-backdrop-filter: blur(16px);
// //   display: flex;
// //   align-items: center;
// //   justify-content: space-between;
// //   padding: 0 20px;
// //   z-index: 800;   /* below sidebar (1050) and its overlay (1000) */
// //   gap: 12px;
// //   transition: background 0.35s, border-color 0.35s;
// //   box-sizing: border-box;

// //   @media (max-width: 600px) {
// //     padding: 0 12px;
// //     height: 58px;
// //   }
// // `;

// // src/components/Layout/Topbar.jsx
// import React, { useEffect, useState, useContext, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   FaBell, FaSignOutAlt, FaTimes,
//   FaTrash, FaQuestionCircle, FaChevronDown,
//   FaCheckDouble, FaCircle,
// } from 'react-icons/fa';
// import { useNavigate } from 'react-router-dom';
// import styled, { useTheme } from 'styled-components';
// import ThemeToggleButton from '../Global/ThemeToggleButton';
// import api from '../../api/api';
// import { AuthContext } from '../../pages/Auth/AuthContext';




// const Bar = styled.header`
//   position: sticky;
//   top: 0;

//   width: 100%;
//   min-width: 0;

//   height: 64px;

//   display: flex;
//   align-items: center;
//   justify-content: space-between;

//   padding: 0 20px;

//   background: ${({ theme }) => theme.topbarBg};
//   border-bottom: 1px solid ${({ theme }) => theme.topbarBorder};

//   backdrop-filter: blur(16px);
//   -webkit-backdrop-filter: blur(16px);

//   z-index: 900;

//   box-sizing: border-box;

//   transition:
//     background 0.3s ease,
//     border-color 0.3s ease;

//   @media (max-width: 992px) {
//     padding-left: 64px;
//   }

//   @media (max-width: 600px) {
//     height: 58px;
//     padding-right: 12px;
//     padding-left: 64px;
//   }
// `;

// const LeftSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   flex: 1;
//   min-width: 0;
//   /* On mobile leave room for the hamburger (which is fixed at left:14) */
//   // @media (max-width: 992px) {
//   //   padding-left: 44px;
//   // }
// `;

// const PageTitle = styled.div`
//   font-family: 'Sora', sans-serif;
//   font-weight: 700;
//   font-size: 16px;
//   color: ${({ theme }) => theme.text};
//   white-space: nowrap;
//   overflow: hidden;
//   text-overflow: ellipsis;
//   transition: color 0.3s;
//   @media (max-width: 480px) { font-size: 14px; }
// `;

// const PageSubtitle = styled.div`
//   font-size: 10px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase;
//   letter-spacing: 0.07em;
//   margin-top: 1px;
//   transition: color 0.3s;
//   @media (max-width: 480px) { display: none; }
// `;

// const RightSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   flex-shrink: 0;
// `;

// const IconBtn = styled(motion.button)`
//   position: relative;
//   width: 40px;
//   height: 40px;
//   border-radius: 12px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.surface};
//   color: ${({ theme }) => theme.textSecondary};
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   transition: background 0.2s, border-color 0.2s, color 0.2s;
//   outline: none;
//   flex-shrink: 0;

//   &:hover {
//     background: ${({ theme }) => theme.hoverBg};
//     color: ${({ theme }) => theme.primary};
//     border-color: ${({ theme }) => theme.primary};
//   }

//   @media (max-width: 360px) { width: 36px; height: 36px; border-radius: 10px; }
// `;

// const BadgeSpan = styled(motion.span)`
//   position: absolute;
//   top: -3px; right: -3px;
//   background: linear-gradient(135deg, #ff5f7e, #ff3d5a);
//   color: #fff;
//   font-size: 9px;
//   font-weight: 700;
//   font-family: 'Sora', sans-serif;
//   min-width: 17px;
//   height: 17px;
//   border-radius: 99px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 0 3px;
//   border: 2px solid ${({ theme }) => theme.topbarBg};
//   box-shadow: 0 2px 6px rgba(255,61,90,0.4);
//   transition: border-color 0.35s;
// `;

// const AvatarPill = styled(motion.button)`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   padding: 5px 10px 5px 5px;
//   border-radius: 40px;
//   border: 1px solid ${({ theme }) => theme.border};
//   background: ${({ theme }) => theme.surface};
//   cursor: pointer;
//   outline: none;
//   transition: background 0.2s, border-color 0.2s;
//   flex-shrink: 0;

//   &:hover {
//     background: ${({ theme }) => theme.hoverBg};
//     border-color: ${({ theme }) => theme.primary};
//   }

//   @media (max-width: 480px) {
//     padding: 5px;
//     border-radius: 50%;
//     gap: 0;
//   }
// `;

// // const AvatarCircle = styled.div`
// //   width: 30px; height: 30px;
// //   border-radius: 50%;
// //   background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
// //   display: flex; align-items: center; justify-content: center;
// //   font-family: 'Sora', sans-serif;
// //   font-weight: 700; font-size: 12px;
// //   color: ${({ theme }) => theme.primaryText};
// //   flex-shrink: 0;
// // `;

// const AvatarCircle = styled.div`
//   width: 32px;
//   height: 32px;
//   min-width: 32px;
//   min-height: 32px;

//   border-radius: 50%;

//   background: linear-gradient(
//     135deg,
//     ${({ theme }) => theme.primary},
//     ${({ theme }) => theme.primary2}
//   );

//   display: flex;
//   align-items: center;
//   justify-content: center;

//   font-family: 'Sora', sans-serif;
//   font-weight: 700;
//   font-size: 12px;

//   color: white;

//   overflow: hidden;
//   flex-shrink: 0;

//   text-transform: uppercase;
// `;

// const AvatarName = styled.span`
//   font-family: 'Sora', sans-serif;
//   font-weight: 600; font-size: 12.5px;
//   color: ${({ theme }) => theme.text};
//   white-space: nowrap;
//   max-width: 90px; overflow: hidden; text-overflow: ellipsis;
//   transition: color 0.3s;
//   @media (max-width: 480px) { display: none; }
// `;

// /* Dropdown */
// const Dropdown = styled(motion.div)`
//   position: absolute;
//   top: calc(100% + 10px); right: 0;
//   width: 280px;
//   background: ${({ theme }) => theme.surface};
//   border: 1px solid ${({ theme }) => theme.border};
//   border-radius: 18px;
//   box-shadow: ${({ theme }) => theme.shadowStrong};
//   overflow: hidden;
//   z-index: 1200;
//   transition: background 0.3s, border-color 0.3s;
//   @media (max-width: 360px) { width: 260px; right: -10px; }
// `;

// const DropUserInfo = styled.div`
//   padding: 16px 18px 14px;
//   background: ${({ theme }) => theme.backgroundAlt};
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   transition: background 0.3s, border-color 0.3s;
// `;

// // const DropName = styled.div`
// //   font-family: 'Sora', sans-serif;
// //   font-weight: 700;
// //   font-size: 14px;
// //   color: ${({ theme }) => theme.text};

// //   transition: color 0.3s;

// //   white-space: nowrap;
// //   overflow: hidden;
// //   text-overflow: ellipsis;

// //   max-width: 160px;
// // `;

// const DropName = styled.div`
//   width: 100%;

//   display: block;

//   font-family: 'Sora', sans-serif;
//   font-size: 14px;
//   font-weight: 700;

//   color: ${({ theme }) => theme.text};

//   overflow: hidden;
//   text-overflow: ellipsis;
//   white-space: nowrap;

//   line-height: 1.4;

//   position: relative;
//   z-index: 2;
// `;

// // const DropName = styled.div`
// //   font-family: 'Sora', sans-serif;
// //   font-weight: 700; font-size: 14px;
// //   color: ${({ theme }) => theme.text};
// //   transition: color 0.3s;
// // `;

// const DropEmail = styled.div`
//   font-size: 11px; color: ${({ theme }) => theme.muted};
//   margin-top: 2px;
//   font-family: 'JetBrains Mono', monospace;
//   transition: color 0.3s;
//   white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
// `;

// const RolePill = styled.span`
//   display: inline-block; margin-top: 8px;
//   padding: 3px 10px;
//   background: ${({ theme }) => theme.activeBg};
//   border: 1px solid ${({ theme }) => theme.primary}33;
//   color: ${({ theme }) => theme.primary};
//   font-size: 10px; font-weight: 600;
//   font-family: 'JetBrains Mono', monospace;
//   text-transform: uppercase; letter-spacing: 0.08em;
//   border-radius: 99px;
//   transition: background 0.3s, border-color 0.3s, color 0.3s;
// `;

// const DropBtn = styled(motion.button)`
//   width: 100%; padding: 13px 18px;
//   border: none; background: none;
//   display: flex; align-items: center; gap: 12px;
//   cursor: pointer;
//   color: ${({ theme }) => theme.textSecondary};
//   font-family: 'Sora', sans-serif;
//   font-size: 13px; font-weight: 500;
//   transition: background 0.2s, color 0.2s;
//   text-align: left;

//   &:hover { background: ${({ theme }) => theme.hoverBg}; color: ${({ theme }) => theme.primary}; }
//   &.danger:hover { background: rgba(255,61,90,0.08); color: #ff3d5a; }
// `;

// const DropDivider = styled.div`
//   height: 1px;
//   background: ${({ theme }) => theme.border};
//   transition: background 0.3s;
// `;

// /* Blur overlay */
// const BlurOverlay = styled(motion.div)`
//   position: fixed; inset: 0;
//   background: rgba(0,0,0,0.45);
//   backdrop-filter: blur(5px);
//   z-index: 1100;
// `;

// /* Notification panel */
// const NotifPanel = styled(motion.aside)`
//   position: fixed; top: 0; right: 0;
//   width: 400px; height: 100vh;
//   background: ${({ theme }) => theme.surface};
//   border-left: 1px solid ${({ theme }) => theme.border};
//   box-shadow: -8px 0 50px rgba(0,0,0,0.3);
//   z-index: 1200;
//   display: flex; flex-direction: column;
//   overflow: hidden;
//   transition: background 0.3s, border-color 0.3s;
//   @media (max-width: 480px) { width: 100%; }
// `;

// const NotifHeader = styled.div`
//   padding: 20px 18px 16px;
//   border-bottom: 1px solid ${({ theme }) => theme.border};
//   display: flex; align-items: center; justify-content: space-between;
//   flex-shrink: 0;
//   background: ${({ theme }) => theme.backgroundAlt};
//   transition: background 0.3s, border-color 0.3s;
// `;

// const NotifTitle = styled.h3`
//   font-family: 'Sora', sans-serif;
//   font-size: 16px; font-weight: 700;
//   color: ${({ theme }) => theme.text};
//   display: flex; align-items: center; gap: 10px;
//   transition: color 0.3s;
// `;

// const NotifScroll = styled.div`
//   flex: 1; overflow-y: auto;
//   padding: 12px 14px;
//   &::-webkit-scrollbar { width: 3px; }
//   &::-webkit-scrollbar-thumb {
//     background: ${({ theme }) => theme.border};
//     border-radius: 99px;
//   }
// `;

// const NotifCard = styled(motion.div)`
//   padding: 13px 15px;
//   margin-bottom: 9px;
//   border-radius: 13px;
//   border: 1px solid ${({ theme }) => theme.border};
//   cursor: pointer;
//   transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
//   background: ${({ $unread, $viewed, theme }) =>
//     $unread && !$viewed ? theme.notifUnread
//     : $viewed ? theme.notifViewed
//     : theme.backgroundAlt};
//   position: relative; overflow: hidden;

//   &:hover {
//     transform: translateY(-2px);
//     box-shadow: ${({ theme }) => theme.shadow};
//     background: ${({ theme }) => theme.hoverBg};
//   }
//   &::before {
//     content: '';
//     position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
//     border-radius: 3px 0 0 3px;
//     background: ${({ $unread, $viewed, theme }) =>
//       $unread && !$viewed ? '#ff5f7e'
//       : $viewed ? '#f59e0b'
//       : theme.border};
//     transition: background 0.3s;
//   }
// `;

// const NotifCardTitle = styled.div`
//   font-family: 'Sora', sans-serif;
//   font-weight: 600; font-size: 13px;
//   color: ${({ theme }) => theme.text};
//   margin-bottom: 4px;
//   display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
//   transition: color 0.3s;
// `;

// const NotifTime = styled.span`
//   font-size: 10px;
//   font-family: 'JetBrains Mono', monospace;
//   color: ${({ theme }) => theme.muted};
//   transition: color 0.3s;
// `;

// const DeleteBtn = styled(motion.button)`
//   background: none; border: none; cursor: pointer;
//   color: ${({ theme }) => theme.muted};
//   display: flex; align-items: center; justify-content: center;
//   padding: 4px; border-radius: 6px;
//   transition: color 0.2s, background 0.2s; flex-shrink: 0;
//   &:hover { color: #ff5f7e; background: rgba(255,95,126,0.1); }
// `;

// const EmptyState = styled.div`
//   display: flex; flex-direction: column;
//   align-items: center; justify-content: center;
//   height: 100%; padding: 40px 20px;
//   color: ${({ theme }) => theme.muted};
//   font-family: 'Sora', sans-serif;
//   text-align: center; gap: 12px;
//   svg { opacity: 0.25; }
//   p { font-size: 13px; line-height: 1.6; }
// `;

// /* ─────────────────────────────────────────────────────── */

// const Topbar = ({ userRole }) => {
//   const theme = useTheme();

//     const { user } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const [showNotif,  setShowNotif]  = useState(false);
//   const [showDrop,   setShowDrop]   = useState(false);
//   const [notifs,     setNotifs]     = useState([]);
//   const [unread,     setUnread]     = useState(0);
//   const [viewedIds,  setViewedIds]  = useState(new Set());
//   const dropRef = useRef(null);

//   const isAdmin   = userRole === 'admin';
//   const isParent  = userRole === 'parent';
//   const isTeacher = userRole === 'teacher';

//   // const initials = `${user?.first_name?.[0] || ''}${user?.last_name?.[0] || ''}`.toUpperCase() || '?';

//   const firstName = user?.first_name || '';
// const lastName = user?.last_name || '';

// const fullName =
//   `${firstName} ${lastName}`.trim() || 'Account';

// const initials =
//   `${firstName.charAt(0)}${lastName.charAt(0)}`
//     .toUpperCase() || '?';



//   const roleLabels = { admin: 'Admin Portal', teacher: 'Teacher Portal', parent: 'Parent Portal' };

//   /* click-outside dropdown */
//   useEffect(() => {
//     const h = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setShowDrop(false); };
//     document.addEventListener('mousedown', h);
//     return () => document.removeEventListener('mousedown', h);
//   }, []);

//   const fetchUnread = async () => {
//     try {
//       const res = await api.get('/api/notifications/unread-count');
//       setUnread(res.data.unread || 0);
//     } catch {}
//   };

//   useEffect(() => { fetchUnread(); }, []);

//   useEffect(() => {
//     if (showNotif) {
//       api.get('/api/notifications')
//         .then(res => setNotifs(res.data.notifications || []))
//         .catch(() => {});
//     }
//   }, [showNotif]);

//   const handleNotifClick = async (notif) => {
//     setViewedIds(prev => new Set(prev).add(notif.id));
//     setShowNotif(false);
//     await api.patch(`/api/notifications/${notif.id}/read`).catch(() => {});
//     const route = isAdmin   ? `/admin/announcements/${notif.id}`
//                 : isParent  ? `/parent/announcement/${notif.id}`
//                 : isTeacher ? `/teacher/announcement/${notif.id}` : '/';
//     navigate(route);
//     fetchUnread();
//   };

//   const handleDelete = async (e, id) => {
//     e.stopPropagation();
//     if (!window.confirm('Hide this notification?')) return;
//     await api.delete(`/api/notifications/soft/${id}`).catch(() => {});
//     setNotifs(prev => prev.filter(n => n.id !== id));
//     fetchUnread();
//   };

//   const handleHelp = () => {
//     setShowDrop(false);
//     navigate(isAdmin ? '/admin/help-center' : '/help-center');
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/login');
//   };

//   const formatTime = (ts) => {
//     const diff = (Date.now() - new Date(ts)) / 1000;
//     if (diff < 60)    return 'Just now';
//     if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;
//     if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
//     return new Date(ts).toLocaleDateString();
//   };


//   return (
//     <>
//       <Bar>
//         <LeftSection>
//           <div>
//             <PageTitle>{roleLabels[userRole] || 'Dashboard'}</PageTitle>
//             <PageSubtitle>School Management System</PageSubtitle>
//           </div>
//         </LeftSection>

//         <RightSection>
//           <ThemeToggleButton />

//           {/* Bell */}
//           <IconBtn onClick={() => setShowNotif(true)} whileTap={{ scale: 0.92 }} aria-label="Notifications">
//             <FaBell size={17} />
//             <AnimatePresence>
//               {unread > 0 && (
//                 <BadgeSpan key="b" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
//                   {unread > 99 ? '99+' : unread}
//                 </BadgeSpan>
//               )}
//             </AnimatePresence>
//           </IconBtn>

//           {/* User pill */}
//           <div style={{ position: 'relative' }} ref={dropRef}>
//             <AvatarPill onClick={() => setShowDrop(p => !p)} whileTap={{ scale: 0.97 }} aria-label="User menu">
//               <AvatarCircle>{initials}</AvatarCircle>
//               {/* <AvatarName>{user?.first_name || 'Account'}</AvatarName> */}

//               <AvatarName>{fullName}</AvatarName>

//               <FaChevronDown size={10} color={theme.muted}
//                 style={{ transition: 'transform 0.3s', transform: showDrop ? 'rotate(180deg)' : 'rotate(0)', flexShrink: 0 }} />
//             </AvatarPill>

//             <AnimatePresence>
//               {showDrop && (
//                 <Dropdown
//                   initial={{ opacity: 0, y: -8, scale: 0.97 }}
//                   animate={{ opacity: 1, y: 0,  scale: 1 }}
//                   exit={{    opacity: 0, y: -8, scale: 0.97 }}
//                   transition={{ duration: 0.2, ease: [0.4,0,0.2,1] }}
//                 >
//                   {/* <DropUserInfo>
//                     <div style={{ display:'flex', alignItems:'center', gap:12 }}>
//                       <AvatarCircle style={{ width:40, height:40, fontSize:15, flexShrink:0 }}>
//                         {initials}
//                       </AvatarCircle>
//                       <div style={{ minWidth:0 }}>
//                         <DropName> {user?.first_name} {user?.last_name}</DropName>
//                         <DropEmail>{user?.email}</DropEmail>
//                         <RolePill>{user?.role?.toUpperCase()}</RolePill>
//                       </div>
//                     </div>
//                   </DropUserInfo> */}



//               {/* <DropUserInfo>
//                 <div style={{ display:'flex', alignItems:'center', gap:12 }}>
//                   <AvatarCircle
//                     style={{
//                       width:40,
//                       height:40,
//                       fontSize:15,
//                       flexShrink:0
//                     }}
//                   >
//                     {initials}
//                   </AvatarCircle>

//                   <div style={{ minWidth:0, flex:1 }}>
//                     <DropName>
//                       {user?.first_name} {user?.last_name}
//                     </DropName>

//                     <DropEmail>
//                       {user?.email}
//                     </DropEmail>

//                     <RolePill>
//                       {user?.role?.toUpperCase()}
//                     </RolePill>
//                   </div>
//                 </div>
//               </DropUserInfo> */}




//               <DropUserInfo>
//   <div
//     style={{
//       display: "flex",
//       alignItems: "center",
//       gap: "12px",
//       width: "100%",
//     }}
//   >
//     <AvatarCircle
//       style={{
//         width: "42px",
//         height: "42px",
//         minWidth: "42px",
//         minHeight: "42px",
//         fontSize: "15px",
//       }}
//     >
//       {initials || "?"}
//     </AvatarCircle>

//     <div
//       style={{
//         flex: 1,
//         minWidth: 0,
//         overflow: "hidden",
//       }}
//     >
//       <DropName>
//         {fullName}
//       </DropName>

//       <DropEmail>
//         {user?.email}
//       </DropEmail>

//       <RolePill>
//         {user?.role}
//       </RolePill>
//     </div>
//   </div>
// </DropUserInfo>
//                                 <DropBtn whileHover={{ x: 3 }} onClick={handleHelp}>
//                     <FaQuestionCircle size={14} color={theme.primary} />
//                     Help Center
//                   </DropBtn>
//                   <DropDivider />
//                   <DropBtn className="danger" whileHover={{ x: 3 }} onClick={handleLogout}>
//                     <FaSignOutAlt size={14} color="#ff5f7e" />
//                     Sign Out
//                   </DropBtn>
//                 </Dropdown>
//               )}
//             </AnimatePresence>
//           </div>
//         </RightSection>
//       </Bar>

//       {/* Notification panel */}
//       <AnimatePresence>
//         {showNotif && (
//           <>
//             <BlurOverlay initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
//               onClick={() => setShowNotif(false)} />
//             <NotifPanel
//               initial={{ x:'100%' }} animate={{ x:0 }} exit={{ x:'100%' }}
//               transition={{ type:'spring', stiffness:320, damping:35 }}
//             >
//               <NotifHeader>
//                 <NotifTitle>
//                   <FaBell size={15} color={theme.primary} />
//                   Notifications
//                   {unread > 0 && (
//                     <span style={{
//                       background:'linear-gradient(135deg,#ff5f7e,#ff3d5a)',
//                       color:'#fff', fontSize:10, fontWeight:700,
//                       padding:'2px 8px', borderRadius:99,
//                       fontFamily:'Sora,sans-serif',
//                     }}>{unread} new</span>
//                   )}
//                 </NotifTitle>
//                 <IconBtn onClick={() => setShowNotif(false)} whileTap={{ scale:0.9 }}
//                   aria-label="Close" style={{ width:36, height:36 }}>
//                   <FaTimes size={14} />
//                 </IconBtn>
//               </NotifHeader>

//               <NotifScroll>
//                 {notifs.length === 0 ? (
//                   <EmptyState>
//                     <FaBell size={38} />
//                     <p>You're all caught up!<br />No notifications right now.</p>
//                   </EmptyState>
//                 ) : (
//                   <AnimatePresence initial={false}>
//                     {notifs.map((n, i) => (
//                       <NotifCard key={n.id}
//                         $unread={!n.is_read} $viewed={viewedIds.has(n.id)}
//                         onClick={() => handleNotifClick(n)}
//                         initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
//                         exit={{ opacity:0, x:40, transition:{ duration:0.2 } }}
//                         transition={{ delay: i * 0.04 }} layout
//                       >
//                         <NotifCardTitle>
//                           <span style={{ flex:1 }}>{n.title}</span>
//                           <DeleteBtn onClick={(e) => handleDelete(e, n.id)} whileTap={{ scale:0.9 }}>
//                             <FaTrash size={11} />
//                           </DeleteBtn>
//                         </NotifCardTitle>
//                         <NotifTime>{formatTime(n.created_at)}</NotifTime>
//                         {!n.is_read && !viewedIds.has(n.id) && (
//                           <div style={{ display:'flex', alignItems:'center', gap:5, marginTop:5,
//                             fontSize:10, color:'#ff5f7e', fontFamily:'Sora,sans-serif', fontWeight:600 }}>
//                             <FaCircle size={5} /> Unread
//                           </div>
//                         )}
//                         {viewedIds.has(n.id) && (
//                           <div style={{ display:'flex', alignItems:'center', gap:5, marginTop:5,
//                             fontSize:10, color:'#f59e0b', fontFamily:'Sora,sans-serif', fontWeight:600 }}>
//                             <FaCheckDouble size={9} color="#f59e0b" /> Just viewed
//                           </div>
//                         )}
//                       </NotifCard>
//                     ))}
//                   </AnimatePresence>
//                 )}
//               </NotifScroll>
//             </NotifPanel>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Topbar;



// src/components/Layout/Topbar.jsx
import React, { useEffect, useState, useContext, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBell, FaSignOutAlt, FaTimes,
  FaTrash, FaQuestionCircle, FaChevronDown,
  FaCheckDouble, FaCircle, FaEnvelopeOpen, FaEnvelope,
  FaInbox,
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import styled, { useTheme } from 'styled-components';
import ThemeToggleButton from '../Global/ThemeToggleButton';
import api from '../../api/api';
import { AuthContext } from '../../pages/Auth/AuthContext';
import { useToast } from '../../components/Global/Toast';

/* ══════════════════════════════════════════════════════
   TOPBAR SHELL
══════════════════════════════════════════════════════ */

const Bar = styled.header`
  position: sticky;
  top: 0;
  width: 100%;
  min-width: 0;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background: ${({ theme }) => theme.topbarBg};
  border-bottom: 1px solid ${({ theme }) => theme.topbarBorder};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  z-index: 900;
  box-sizing: border-box;
  transition: background 0.3s ease, border-color 0.3s ease;

  @media (max-width: 992px) { padding-left: 64px; }
  @media (max-width: 600px) { height: 58px; padding-right: 12px; padding-left: 64px; }
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
`;

const PageTitle = styled.div`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.3s;
  @media (max-width: 480px) { font-size: 14px; }
`;

const PageSubtitle = styled.div`
  font-size: 10px;
  color: ${({ theme }) => theme.muted};
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  margin-top: 1px;
  transition: color 0.3s;
  @media (max-width: 480px) { display: none; }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
`;

const IconBtn = styled(motion.button)`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.textSecondary};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, border-color 0.2s, color 0.2s;
  outline: none;
  flex-shrink: 0;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};
  }

  @media (max-width: 360px) { width: 36px; height: 36px; border-radius: 10px; }
`;

const BadgeSpan = styled(motion.span)`
  position: absolute;
  top: -3px; right: -3px;
  background: linear-gradient(135deg, #ff5f7e, #ff3d5a);
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  min-width: 17px;
  height: 17px;
  border-radius: 99px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 3px;
  border: 2px solid ${({ theme }) => theme.topbarBg};
  box-shadow: 0 2px 6px rgba(255,61,90,0.4);
  transition: border-color 0.35s;
`;

const AvatarPill = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 10px 5px 5px;
  border-radius: 40px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  cursor: pointer;
  outline: none;
  transition: background 0.2s, border-color 0.2s;
  flex-shrink: 0;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    border-color: ${({ theme }) => theme.primary};
  }

  @media (max-width: 480px) { padding: 5px; border-radius: 50%; gap: 0; }
`;

const AvatarCircle = styled.div`
  width: 32px;
  height: 32px;
  min-width: 32px;
  min-height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary}, ${({ theme }) => theme.primary2});
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  font-size: 12px;
  color: white;
  overflow: hidden;
  flex-shrink: 0;
  text-transform: uppercase;
`;

const AvatarName = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 600;
  font-size: 12.5px;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  max-width: 90px;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.3s;
  @media (max-width: 480px) { display: none; }
`;

/* ── User Dropdown ───────────────────────────────── */

const Dropdown = styled(motion.div)`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 280px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.shadowStrong};
  overflow: hidden;
  z-index: 1200;
  transition: background 0.3s, border-color 0.3s;
  @media (max-width: 360px) { width: 260px; right: -10px; }
`;

const DropUserInfo = styled.div`
  padding: 16px 18px 14px;
  background: ${({ theme }) => theme.backgroundAlt};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: background 0.3s, border-color 0.3s;
`;

const DropName = styled.div`
  width: 100%;
  display: block;
  font-family: 'Sora', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.4;
`;

const DropEmail = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.muted};
  margin-top: 2px;
  font-family: 'JetBrains Mono', monospace;
  transition: color 0.3s;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const RolePill = styled.span`
  display: inline-block;
  margin-top: 8px;
  padding: 3px 10px;
  background: ${({ theme }) => theme.activeBg};
  border: 1px solid ${({ theme }) => theme.primary}33;
  color: ${({ theme }) => theme.primary};
  font-size: 10px;
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border-radius: 99px;
  transition: background 0.3s, border-color 0.3s, color 0.3s;
`;

const DropBtn = styled(motion.button)`
  width: 100%;
  padding: 13px 18px;
  border: none;
  background: none;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  color: ${({ theme }) => theme.textSecondary};
  font-family: 'Sora', sans-serif;
  font-size: 13px;
  font-weight: 500;
  transition: background 0.2s, color 0.2s;
  text-align: left;

  &:hover { background: ${({ theme }) => theme.hoverBg}; color: ${({ theme }) => theme.primary}; }
  &.danger:hover { background: rgba(255,61,90,0.08); color: #ff3d5a; }
`;

const DropDivider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.border};
  transition: background 0.3s;
`;

/* ── Overlays ────────────────────────────────────── */

const BlurOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  backdrop-filter: blur(5px);
  z-index: 1100;
`;

/* ══════════════════════════════════════════════════════
   NOTIFICATION PANEL
══════════════════════════════════════════════════════ */

const NotifPanel = styled(motion.aside)`
  position: fixed;
  top: 0;
  right: 0;
  width: 420px;
  height: 100vh;
  background: ${({ theme }) => theme.surface};
  border-left: 1px solid ${({ theme }) => theme.border};
  box-shadow: -12px 0 60px rgba(0,0,0,0.25);
  z-index: 1200;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: background 0.3s, border-color 0.3s;

  @media (max-width: 480px) { width: 100%; }
`;

const NotifHeader = styled.div`
  padding: 20px 18px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  flex-shrink: 0;
  background: ${({ theme }) => theme.backgroundAlt};
  transition: background 0.3s, border-color 0.3s;
`;

const NotifHeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
`;

const NotifTitle = styled.h3`
  font-family: 'Sora', sans-serif;
  font-size: 16px;
  font-weight: 800;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  transition: color 0.3s;
`;

const NotifStats = styled.div`
  display: flex;
  gap: 10px;
`;

const StatChip = styled.div`
  flex: 1;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid ${({ $color }) => $color}33;
  background: ${({ $color }) => $color}0f;
  text-align: center;
  transition: background 0.3s, border-color 0.3s;

  .num {
    font-size: 1.3rem;
    font-weight: 800;
    font-family: 'Sora', sans-serif;
    color: ${({ $color }) => $color};
    line-height: 1;
  }

  .lbl {
    font-size: 10px;
    font-family: 'JetBrains Mono', monospace;
    color: ${({ $color }) => $color}bb;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: 3px;
  }
`;

const FilterTabs = styled.div`
  display: flex;
  gap: 6px;
  padding: 12px 14px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  flex-shrink: 0;
  transition: background 0.3s, border-color 0.3s;
`;

const FilterTab = styled.button`
  padding: 6px 14px;
  border-radius: 20px;
  border: 1.5px solid ${({ $active, theme }) => $active ? theme.primary : theme.border};
  background: ${({ $active, theme }) => $active ? theme.primary + '18' : 'transparent'};
  color: ${({ $active, theme }) => $active ? theme.primary : theme.muted};
  font-size: 12px;
  font-weight: 700;
  font-family: 'Sora', sans-serif;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
`;

const NotifScroll = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 14px 14px 20px;

  &::-webkit-scrollbar { width: 3px; }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.border};
    border-radius: 99px;
  }
`;

const NotifCard = styled(motion.div)`
  padding: 14px 16px;
  margin-bottom: 10px;
  border-radius: 16px;
  border: 1px solid ${({ $unread, $viewed, theme }) =>
    $unread && !$viewed ? 'rgba(255,95,126,0.3)'
      : $viewed ? 'rgba(245,158,11,0.3)'
        : theme.border};
  cursor: pointer;
  position: relative;
  overflow: hidden;
  background: ${({ $unread, $viewed, theme }) =>
    $unread && !$viewed
      ? 'linear-gradient(135deg, rgba(255,95,126,0.06), rgba(255,61,90,0.03))'
      : $viewed
        ? 'linear-gradient(135deg, rgba(245,158,11,0.06), rgba(251,191,36,0.03))'
        : theme.backgroundAlt};
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s;

  &:hover {
    transform: translateY(-2px) translateX(2px);
    box-shadow: ${({ theme }) => theme.shadowCard};
  }

  &::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 4px;
    border-radius: 4px 0 0 4px;
    background: ${({ $unread, $viewed, theme }) =>
    $unread && !$viewed ? 'linear-gradient(180deg, #ff5f7e, #ff3d5a)'
      : $viewed ? 'linear-gradient(180deg, #f59e0b, #fbbf24)'
        : theme.border};
    transition: background 0.3s;
  }
`;

const NotifCardTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
`;

const NotifIconWrap = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: ${({ $unread, $viewed }) =>
    $unread && !$viewed ? 'rgba(255,95,126,0.15)'
      : $viewed ? 'rgba(245,158,11,0.15)'
        : 'rgba(100,116,139,0.12)'};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({ $unread, $viewed }) =>
    $unread && !$viewed ? '#ff5f7e'
      : $viewed ? '#f59e0b'
        : '#64748b'};
  transition: background 0.3s, color 0.3s;
`;

const NotifBody = styled.div`
  flex: 1;
  min-width: 0;
`;

const NotifCardTitle = styled.div`
  font-family: 'Sora', sans-serif;
  font-weight: ${({ $unread }) => $unread ? '700' : '500'};
  font-size: 13px;
  color: ${({ theme }) => theme.text};
  line-height: 1.45;
  margin-bottom: 4px;
  transition: color 0.3s;
`;

const NotifMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const NotifTime = styled.span`
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  color: ${({ theme }) => theme.muted};
  transition: color 0.3s;
`;

const StatusDot = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  color: ${({ $color }) => $color};
  background: ${({ $color }) => $color}18;
  padding: 2px 8px;
  border-radius: 20px;
  border: 1px solid ${({ $color }) => $color}33;
`;

const DeleteBtn = styled(motion.button)`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  border-radius: 8px;
  transition: color 0.2s, background 0.2s;
  flex-shrink: 0;

  &:hover { color: #ff5f7e; background: rgba(255,95,126,0.12); }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 48px 20px;
  color: ${({ theme }) => theme.muted};
  font-family: 'Sora', sans-serif;
  text-align: center;
  gap: 14px;
  transition: color 0.3s;

  svg { opacity: 0.2; }
  p { font-size: 13.5px; line-height: 1.7; font-weight: 500; }
  small { font-size: 12px; opacity: 0.75; }
`;

const SectionDivider = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 4px 0 10px;

  span {
    font-size: 10.5px;
    font-weight: 700;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: ${({ theme }) => theme.muted};
    white-space: nowrap;
    transition: color 0.3s;
  }

  &::before, &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.border};
    transition: background 0.3s;
  }
`;

/* ══════════════════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════════════════ */

const Topbar = ({ userRole }) => {
  const theme = useTheme();
  const { user } = useContext(AuthContext);
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [showNotif, setShowNotif] = useState(false);
  const [showDrop, setShowDrop] = useState(false);
  const [notifs, setNotifs] = useState([]);
  const [unread, setUnread] = useState(0);
  const [viewedIds, setViewedIds] = useState(new Set());
  const [activeTab, setActiveTab] = useState('all');
  const dropRef = useRef(null);

  const isAdmin = userRole === 'admin';
  const isParent = userRole === 'parent';
  const isTeacher = userRole === 'teacher';

  const firstName = user?.first_name || '';
  const lastName = user?.last_name || '';
  const fullName = `${firstName} ${lastName}`.trim() || 'Account';
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || '?';

  const roleLabels = {
    admin: 'Admin Portal',
    teacher: 'Teacher Portal',
    parent: 'Parent Portal',
  };

  /* click-outside dropdown */
  useEffect(() => {
    const h = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setShowDrop(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const fetchUnread = async () => {
    try {
      const res = await api.get('/api/notifications/unread-count');
      setUnread(res.data.unread || 0);
    } catch { }
  };

  useEffect(() => { fetchUnread(); }, []);

  useEffect(() => {
    if (showNotif) {
      api.get('/api/notifications')
        .then(res => setNotifs(res.data.notifications || []))
        .catch(() => addToast('Failed to load notifications', 'error'));
    }
  }, [showNotif]);

  const handleNotifClick = async (notif) => {
    setViewedIds(prev => new Set(prev).add(notif.id));
    setShowNotif(false);
    try {
      await api.patch(`/api/notifications/${notif.id}/read`);
    } catch { }
    const route = isAdmin ? `/admin/announcements/${notif.id}`
      : isParent ? `/parent/announcement/${notif.id}`
        : isTeacher ? `/teacher/announcement/${notif.id}` : '/';
    navigate(route);
    fetchUnread();
  };

  /* Delete uses toast — no window.confirm */
  const handleDelete = async (e, id) => {
    e.stopPropagation();
    try {
      await api.delete(`/api/notifications/soft/${id}`);
      setNotifs(prev => prev.filter(n => n.id !== id));
      fetchUnread();
      addToast('Notification removed', 'success');
    } catch {
      addToast('Failed to remove notification', 'error');
    }
  };

  // const handleHelp = () => {
  //   setShowDrop(false);
  //   navigate(isAdmin ? '/admin/help-center' : 'parent/help-center');
  // };

  const handleHelp = () => {
    setShowDrop(false);

    const roleRoutes = {
      admin: '/admin/help-center',
      teacher: 'teacher/help-center',
      parent: 'parent/help-center',
    };

    const path = roleRoutes[userRole] || 'parent/help-center'; // fallback

    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    addToast('Signed out successfully', 'success');
    navigate('/login');
  };

  const formatTime = (ts) => {
    const diff = (Date.now() - new Date(ts)) / 1000;
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return new Date(ts).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const readCount = notifs.filter(n => n.is_read).length;
  const unreadCount = notifs.filter(n => !n.is_read).length;

  const filtered = notifs.filter(n => {
    if (activeTab === 'unread') return !n.is_read;
    if (activeTab === 'read') return n.is_read;
    return true;
  });

  const unreadList = filtered.filter(n => !n.is_read);
  const readList = filtered.filter(n => n.is_read);

  return (
    <>
      <Bar>
        <LeftSection>
          <div>
            <PageTitle>{roleLabels[userRole] || 'Dashboard'}</PageTitle>
            <PageSubtitle>School Management System</PageSubtitle>
          </div>
        </LeftSection>

        <RightSection>
          <ThemeToggleButton />

          {/* Bell */}
          <IconBtn onClick={() => setShowNotif(true)} whileTap={{ scale: 0.92 }} aria-label="Notifications">
            <FaBell size={17} />
            <AnimatePresence>
              {unread > 0 && (
                <BadgeSpan key="b" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  {unread > 99 ? '99+' : unread}
                </BadgeSpan>
              )}
            </AnimatePresence>
          </IconBtn>

          {/* User pill */}
          <div style={{ position: 'relative' }} ref={dropRef}>
            <AvatarPill onClick={() => setShowDrop(p => !p)} whileTap={{ scale: 0.97 }} aria-label="User menu">
              <AvatarCircle>{initials}</AvatarCircle>
              <AvatarName>{fullName}</AvatarName>
              <FaChevronDown
                size={10}
                color={theme.muted}
                style={{
                  transition: 'transform 0.3s',
                  transform: showDrop ? 'rotate(180deg)' : 'rotate(0)',
                  flexShrink: 0,
                }}
              />
            </AvatarPill>

            <AnimatePresence>
              {showDrop && (
                <Dropdown
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                >
                  <DropUserInfo>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
                      <AvatarCircle style={{ width: 42, height: 42, minWidth: 42, minHeight: 42, fontSize: 15 }}>
                        {initials}
                      </AvatarCircle>
                      <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
                        <DropName>{fullName}</DropName>
                        <DropEmail>{user?.email}</DropEmail>
                        <RolePill>{user?.role}</RolePill>
                      </div>
                    </div>
                  </DropUserInfo>

                  <DropBtn whileHover={{ x: 3 }} onClick={handleHelp}>
                    <FaQuestionCircle size={14} color={theme.primary} />
                    Help Center
                  </DropBtn>
                  <DropDivider />
                  <DropBtn className="danger" whileHover={{ x: 3 }} onClick={handleLogout}>
                    <FaSignOutAlt size={14} color="#ff5f7e" />
                    Sign Out
                  </DropBtn>
                </Dropdown>
              )}
            </AnimatePresence>
          </div>
        </RightSection>
      </Bar>

      {/* ══ Notification panel ══ */}
      <AnimatePresence>
        {showNotif && (
          <>
            <BlurOverlay
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowNotif(false)}
            />

            <NotifPanel
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 35 }}
            >
              <NotifHeader>
                <NotifHeaderRow>
                  <NotifTitle>
                    <FaBell size={16} color={theme.primary} />
                    Notifications
                  </NotifTitle>
                  <IconBtn
                    onClick={() => setShowNotif(false)}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Close"
                    style={{ width: 36, height: 36, border: 'none', background: 'transparent' }}
                  >
                    <FaTimes size={15} />
                  </IconBtn>
                </NotifHeaderRow>

                <NotifStats>
                  <StatChip $color="#ff5f7e">
                    <div className="num">{unreadCount}</div>
                    <div className="lbl">Unread</div>
                  </StatChip>
                  <StatChip $color="#10b981">
                    <div className="num">{readCount}</div>
                    <div className="lbl">Read</div>
                  </StatChip>
                  <StatChip $color={theme.primary}>
                    <div className="num">{notifs.length}</div>
                    <div className="lbl">Total</div>
                  </StatChip>
                </NotifStats>
              </NotifHeader>

              <FilterTabs>
                <FilterTab $active={activeTab === 'all'} onClick={() => setActiveTab('all')}>
                  All ({notifs.length})
                </FilterTab>
                <FilterTab $active={activeTab === 'unread'} onClick={() => setActiveTab('unread')}>
                  Unread ({unreadCount})
                </FilterTab>
                <FilterTab $active={activeTab === 'read'} onClick={() => setActiveTab('read')}>
                  Read ({readCount})
                </FilterTab>
              </FilterTabs>

              <NotifScroll>
                {filtered.length === 0 ? (
                  <EmptyState>
                    <FaInbox size={44} />
                    <p>
                      {activeTab === 'unread'
                        ? 'No unread notifications'
                        : activeTab === 'read'
                          ? 'No read notifications yet'
                          : "You're all caught up!"}
                    </p>
                    <small>New notifications will appear here.</small>
                  </EmptyState>
                ) : activeTab === 'all' ? (
                  <>
                    {unreadList.length > 0 && (
                      <>
                        <SectionDivider><span>🔴 Unread</span></SectionDivider>
                        <AnimatePresence initial={false}>
                          {unreadList.map((n, i) => (
                            <NotifItem
                              key={n.id} n={n} i={i}
                              viewedIds={viewedIds}
                              onNotifClick={handleNotifClick}
                              onDelete={handleDelete}
                              formatTime={formatTime}
                            />
                          ))}
                        </AnimatePresence>
                      </>
                    )}
                    {readList.length > 0 && (
                      <>
                        <SectionDivider style={{ marginTop: unreadList.length > 0 ? 14 : 0 }}>
                          <span>✅ Read</span>
                        </SectionDivider>
                        <AnimatePresence initial={false}>
                          {readList.map((n, i) => (
                            <NotifItem
                              key={n.id} n={n} i={i}
                              viewedIds={viewedIds}
                              onNotifClick={handleNotifClick}
                              onDelete={handleDelete}
                              formatTime={formatTime}
                            />
                          ))}
                        </AnimatePresence>
                      </>
                    )}
                  </>
                ) : (
                  <AnimatePresence initial={false}>
                    {filtered.map((n, i) => (
                      <NotifItem
                        key={n.id} n={n} i={i}
                        viewedIds={viewedIds}
                        onNotifClick={handleNotifClick}
                        onDelete={handleDelete}
                        formatTime={formatTime}
                      />
                    ))}
                  </AnimatePresence>
                )}
              </NotifScroll>
            </NotifPanel>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

/* ── Notification Item ───────────────────────────── */
const NotifItem = ({ n, i, viewedIds, onNotifClick, onDelete, formatTime }) => {
  const isUnread = !n.is_read && !viewedIds.has(n.id);
  const isViewed = viewedIds.has(n.id);

  return (
    <NotifCard
      $unread={isUnread}
      $viewed={isViewed}
      onClick={() => onNotifClick(n)}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
      transition={{ delay: i * 0.04 }}
      layout
    >
      <NotifCardTop>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flex: 1, minWidth: 0 }}>
          <NotifIconWrap $unread={isUnread} $viewed={isViewed}>
            {isUnread ? <FaEnvelope size={14} /> : <FaEnvelopeOpen size={14} />}
          </NotifIconWrap>
          <NotifBody>
            <NotifCardTitle $unread={isUnread}>{n.title}</NotifCardTitle>
            <NotifMeta>
              <NotifTime>{formatTime(n.created_at)}</NotifTime>
              {isUnread && (
                <StatusDot $color="#ff5f7e">
                  <FaCircle size={5} /> New
                </StatusDot>
              )}
              {isViewed && (
                <StatusDot $color="#f59e0b">
                  <FaCheckDouble size={9} /> Viewed
                </StatusDot>
              )}
              {n.is_read && !isViewed && (
                <StatusDot $color="#10b981">
                  <FaCheckDouble size={9} /> Read
                </StatusDot>
              )}
            </NotifMeta>
          </NotifBody>
        </div>
        <DeleteBtn onClick={(e) => onDelete(e, n.id)} whileTap={{ scale: 0.9 }}>
          <FaTrash size={11} />
        </DeleteBtn>
      </NotifCardTop>
    </NotifCard>
  );
};

export default Topbar;