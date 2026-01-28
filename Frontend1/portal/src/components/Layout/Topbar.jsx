// import React from 'react';
// import styled from 'styled-components';
// import { FaBell, FaUserCircle } from 'react-icons/fa';
// import ThemeToggleButton from '../Global/ThemeToggleButton';

// const TopbarContainer = styled.header`
//   position: sticky;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 60px;
//   background: ${({ theme }) => theme.cardBackground};
//   box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
//   display: flex;
//   justify-content: flex-end; // Push content to the right
//   align-items: center;
//   padding: 0 20px;
//   z-index: 990;
// `;

// const UserSection = styled.div`
//   display: flex;
//   align-items: center;
// `;

// const IconWrapper = styled.div`
//   position: relative;
//   cursor: pointer;
//   margin-right: 20px;
//   color: ${({ theme }) => theme.text};
  
//   &:hover {
//     color: ${({ theme }) => theme.primary};
//   }
// `;

// const UserProfile = styled.div`
//   display: flex;
//   align-items: center;
//   font-weight: 500;
//   margin-left: 10px;
//   cursor: pointer;
  
//   span {
//     margin-left: 8px;
//     @media (max-width: 576px) {
//       display: none;
//     }
//   }
// `;

// const Topbar = ({ userRole }) => {
//   const username = userRole.charAt(0).toUpperCase() + userRole.slice(1);
  
//   // Placeholder for quick access notification sidebar
//   const handleQuickNotifications = () => {
//     alert('Quick Notifications Sidebar toggle/display logic here.');
//   };

//   return (
//     <TopbarContainer>
//       <UserSection>
//         <ThemeToggleButton />
        
//         <IconWrapper onClick={handleQuickNotifications}>
//           <FaBell size={20} />
//           {/* Badge Placeholder */}
//           {/* <Badge>3</Badge> */} 
//         </IconWrapper>
        
//         <UserProfile>
//           <FaUserCircle size={24} />
//           <span>{username}</span>
//         </UserProfile>
//       </UserSection>
//     </TopbarContainer>
//   );
// };

// export default Topbar;










// import React, { useState } from 'react';
// import styled from 'styled-components';
// import { FaBell, FaUserCircle, FaSignOutAlt, FaTimes } from 'react-icons/fa';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useNavigate } from 'react-router-dom';
// import ThemeToggleButton from '../Global/ThemeToggleButton';

// // --- Styled Components ---

// const TopbarContainer = styled.header`
//   position: sticky;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 70px;
//   background: rgba(255, 255, 255, 0.95);
//   backdrop-filter: blur(12px);
//   border-bottom: 1px solid rgba(0, 0, 0, 0.08);
//   display: flex;
//   justify-content: flex-end;
//   align-items: center;
//   padding: 0 24px;
//   z-index: 990;
//   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
// `;

// const RightSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 16px;
// `;

// const IconButton = styled(motion.button)`
//   position: relative;
//   background: none;
//   border: none;
//   color: #64748b;
//   cursor: pointer;
//   padding: 8px;
//   border-radius: 12px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   transition: all 0.2s ease;

//   &:hover {
//     background: rgba(99, 102, 241, 0.1);
//     color: #6366f1;
//   }
// `;

// const Badge = styled(motion.span)`
//   position: absolute;
//   top: 4px;
//   right: 4px;
//   background: #ef4444;
//   color: white;
//   font-size: 10px;
//   font-weight: 600;
//   width: 16px;
//   height: 16px;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   border: 2px solid white;
// `;

// const UserMenu = styled.div`
//   position: relative;
// `;

// const UserButton = styled(motion.button)`
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   background: none;
//   border: none;
//   color: #1e293b;
//   font-weight: 500;
//   cursor: pointer;
//   padding: 8px 12px;
//   border-radius: 12px;
//   transition: all 0.2s ease;

//   &:hover {
//     background: rgba(99, 102, 241, 0.1);
//   }

//   span {
//     @media (max-width: 576px) {
//       display: none;
//     }
//   }
// `;

// const DropdownMenu = styled(motion.div)`
//   position: absolute;
//   top: 60px;
//   right: 0;
//   width: 200px;
//   background: white;
//   border-radius: 16px;
//   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
//   overflow: hidden;
//   z-index: 1000;
//   border: 1px solid rgba(0, 0, 0, 0.08);
// `;

// const DropdownItem = styled(motion.button)`
//   width: 100%;
//   padding: 12px 16px;
//   background: none;
//   border: none;
//   text-align: left;
//   color: #475569;
//   font-weight: 500;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   cursor: pointer;
//   transition: all 0.2s ease;

//   &:hover {
//     background: rgba(99, 102, 241, 0.1);
//     color: #6366f1;
//   }

//   &:not(:last-child) {
//     border-bottom: 1px solid rgba(0, 0, 0, 0.06);
//   }

//   svg {
//     font-size: 18px;
//   }
// `;

// // --- Notification Panel (Slides from Right) ---

// const NotificationPanel = styled(motion.div)`
//   position: fixed;
//   top: 0;
//   right: 0;
//   width: 380px;
//   height: 100vh;
//   background: white;
//   box-shadow: -8px 0 30px rgba(0, 0, 0, 0.15);
//   z-index: 1200;
//   padding: 24px;
//   overflow-y: auto;

//   @media (max-width: 480px) {
//     width: 100%;
//   }
// `;

// const PanelHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 20px;
//   padding-bottom: 12px;
//   border-bottom: 1px solid #e2e8f0;
// `;

// const PanelTitle = styled.h3`
//   font-size: 20px;
//   font-weight: 600;
//   color: #1e293b;
// `;

// const ClosePanelButton = styled.button`
//   background: none;
//   border: none;
//   color: #64748b;
//   cursor: pointer;
//   padding: 8px;
//   border-radius: 8px;
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   &:hover {
//     background: #f1f5f9;
//     color: #1e293b;
//   }
// `;

// const NotificationItem = styled.div`
//   padding: 14px 0;
//   border-bottom: 1px solid #f1f5f9;
//   display: flex;
//   gap: 12px;

//   &:last-child {
//     border-bottom: none;
//   }
// `;

// const NotificationIcon = styled.div`
//   width: 40px;
//   height: 40px;
//   background: ${({ type }) => 
//     type === 'success' ? '#dcfce7' : 
//     type === 'warning' ? '#fef3c7' : '#fee2e2'};
//   color: ${({ type }) => 
//     type === 'success' ? '#16a34a' : 
//     type === 'warning' ? '#f59e0b' : '#dc2626'};
//   border-radius: 12px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 18px;
//   flex-shrink: 0;
// `;

// const NotificationContent = styled.div`
//   flex: 1;

//   h4 {
//     margin: 0 0 4px;
//     font-size: 15px;
//     font-weight: 600;
//     color: #1e293b;
//   }

//   p {
//     margin: 0;
//     font-size: 13px;
//     color: #64748b;
//   }

//   small {
//     display: block;
//     margin-top: 6px;
//     font-size: 11px;
//     color: #94a3b8;
//   }
// `;

// // --- Main Component ---

// const Topbar = ({ userRole }) => {
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [notifications] = useState([
//     { id: 1, title: 'New Student Enrolled', message: 'John Doe joined Grade 7A', time: '2 min ago', type: 'success' },
//     { id: 2, title: 'Fee Payment Due', message: 'Reminder: Pay by 10th Nov', time: '1 hour ago', type: 'warning' },
//     { id: 3, title: 'Teacher Meeting', message: 'Staff meeting at 3 PM today', time: '3 hours ago', type: 'info' },
//   ]);

//   const navigate = useNavigate();
//   const username = userRole.charAt(0).toUpperCase() + userRole.slice(1);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setShowDropdown(false);
//     navigate('/login', { replace: true });
//   };

//   const toggleNotifications = () => {
//     setShowNotifications(!showNotifications);
//   };

//   return (
//     <>
//       <TopbarContainer>
//         <RightSection>
//           <ThemeToggleButton />

//           {/* Bell Icon with Badge */}
//           <IconButton
//             onClick={toggleNotifications}
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <FaBell size={20} />
//             {notifications.length > 0 && (
//               <Badge
//                 initial={{ scale: 0 }}
//                 animate={{ scale: 1 }}
//                 transition={{ type: 'spring', stiffness: 500 }}
//               >
//                 {notifications.length}
//               </Badge>
//             )}
//           </IconButton>

//           {/* User Profile Dropdown */}
//           <UserMenu>
//             <UserButton
//               onClick={() => setShowDropdown(!showDropdown)}
//               whileHover={{ scale: 1.02 }}
//             >
//               <FaUserCircle size={28} />
//               <span>{username}</span>
//             </UserButton>

//             <AnimatePresence>
//               {showDropdown && (
//                 <DropdownMenu
//                   initial={{ opacity: 0, y: -10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                   transition={{ duration: 0.2 }}
//                 >
//                   <DropdownItem
//                     onClick={handleLogout}
//                     whileHover={{ x: 4 }}
//                   >
//                     <FaSignOutAlt />
//                     Logout
//                   </DropdownItem>
//                 </DropdownMenu>
//               )}
//             </AnimatePresence>
//           </UserMenu>
//         </RightSection>
//       </TopbarContainer>

//       {/* Notification Panel (Slide from Right) */}
//       <AnimatePresence>
//         {showNotifications && (
//           <>
//             {/* Overlay */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={toggleNotifications}
//               style={{
//                 position: 'fixed',
//                 top: 0,
//                 left: 0,
//                 width: '100%',
//                 height: '100%',
//                 background: 'rgba(0, 0, 0, 0.4)',
//                 backdropFilter: 'blur(4px)',
//                 zIndex: 1199,
//               }}
//             />

//             <NotificationPanel
//               initial={{ x: 400 }}
//               animate={{ x: 0 }}
//               exit={{ x: 400 }}
//               transition={{ type: 'spring', stiffness: 300, damping: 30 }}
//             >
//               <PanelHeader>
//                 <PanelTitle>Notifications</PanelTitle>
//                 <ClosePanelButton onClick={toggleNotifications}>
//                   <FaTimes size={18} />
//                 </ClosePanelButton>
//               </PanelHeader>

//               {notifications.length > 0 ? (
//                 notifications.map((notif) => (
//                   <NotificationItem key={notif.id}>
//                     <NotificationIcon type={notif.type}>
//                       <FaBell />
//                     </NotificationIcon>
//                     <NotificationContent>
//                       <h4>{notif.title}</h4>
//                       <p>{notif.message}</p>
//                       <small>{notif.time}</small>
//                     </NotificationContent>
//                   </NotificationItem>
//                 ))
//               ) : (
//                 <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '40px' }}>
//                   No new notifications
//                 </p>
//               )}
//             </NotificationPanel>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default Topbar; 




import React, { useState } from 'react';
import styled from 'styled-components';
import { FaBell, FaUserCircle, FaSignOutAlt, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ThemeToggleButton from '../Global/ThemeToggleButton';

// --- Styled Components ---

const TopbarContainer = styled.header`
  position: sticky;
  top: 0;
  left: 0;
  width: 100%;
  height: 70px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 24px;
  z-index: 990;
  box-shadow: ${({ theme }) => theme.shadow};
  transition: all 0.3s ease;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const IconButton = styled(motion.button)`
  position: relative;
  background: none;
  border: none;
  color: ${({ theme }) => theme.icon};
  cursor: pointer;
  padding: 8px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    color: #6366f1;
  }
`;

const Badge = styled(motion.span)`
  position: absolute;
  top: 4px;
  right: 4px;
  background: #ef4444;
  color: white;
  font-size: 10px;
  font-weight: 600;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
`;

const UserMenu = styled.div`
  position: relative;
`;

const UserButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  font-weight: 500;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 12px;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
  }

  span {
    @media (max-width: 576px) {
      display: none;
    }
  }
`;

const DropdownMenu = styled(motion.div)`
  position: absolute;
  top: 60px;
  right: 0;
  width: 200px;
  background: ${({ theme }) => theme.background};
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  z-index: 1000;
  border: 1px solid ${({ theme }) => theme.border};
  transition: all 0.3s ease;
`;

const DropdownItem = styled(motion.button)`
  width: 100%;
  padding: 12px 16px;
  background: none;
  border: none;
  text-align: left;
  color: ${({ theme }) => theme.text};
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
    color: #6366f1;
  }

  &:not(:last-child) {
    border-bottom: 1px solid ${({ theme }) => theme.border};
  }

  svg {
    font-size: 18px;
  }
`;

const NotificationPanel = styled(motion.div)`
  position: fixed;
  top: 0;
  right: 0;
  width: 380px;
  height: 100vh;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
  box-shadow: -8px 0 30px rgba(0, 0, 0, 0.2);
  z-index: 1200;
  padding: 24px;
  overflow-y: auto;
  transition: all 0.3s ease;

  @media (max-width: 480px) {
    width: 100%;
  }
`;

const PanelHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;

const PanelTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
`;

const ClosePanelButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.icon};
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${({ theme }) => theme.hoverBg};
  }
`;

// --- Main Component ---
const Topbar = ({ userRole }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState([
    { id: 1, title: 'New Student Enrolled', message: 'John Doe joined Grade 7A', time: '2 min ago', type: 'success' },
    { id: 2, title: 'Fee Payment Due', message: 'Reminder: Pay by 10th Nov', time: '1 hour ago', type: 'warning' },
    { id: 3, title: 'Teacher Meeting', message: 'Staff meeting at 3 PM today', time: '3 hours ago', type: 'info' },
  ]);

  const navigate = useNavigate();
  const username = userRole.charAt(0).toUpperCase() + userRole.slice(1);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setShowDropdown(false);
    navigate('/login', { replace: true });
  };

  return (
    <>
      <TopbarContainer>
        <RightSection>
          <ThemeToggleButton />
          <IconButton
            onClick={() => setShowNotifications(!showNotifications)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaBell size={20} />
            {notifications.length > 0 && (
              <Badge
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500 }}
              >
                {notifications.length}
              </Badge>
            )}
          </IconButton>

          <UserMenu>
            <UserButton
              onClick={() => setShowDropdown(!showDropdown)}
              whileHover={{ scale: 1.02 }}
            >
              <FaUserCircle size={28} />
              <span>{username}</span>
            </UserButton>

            <AnimatePresence>
              {showDropdown && (
                <DropdownMenu
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <DropdownItem onClick={handleLogout} whileHover={{ x: 4 }}>
                    <FaSignOutAlt />
                    Logout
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
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNotifications(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(0, 0, 0, 0.4)',
                backdropFilter: 'blur(4px)',
                zIndex: 1199,
              }}
            />

            <NotificationPanel
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              exit={{ x: 400 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <PanelHeader>
                <PanelTitle>Notifications</PanelTitle>
                <ClosePanelButton onClick={() => setShowNotifications(false)}>
                  <FaTimes size={18} />
                </ClosePanelButton>
              </PanelHeader>

              {notifications.length > 0 ? (
                notifications.map((notif) => (
                  <div key={notif.id} style={{ borderBottom: '1px solid #e2e8f0', padding: '14px 0' }}>
                    <strong>{notif.title}</strong>
                    <p style={{ margin: '4px 0' }}>{notif.message}</p>
                    <small>{notif.time}</small>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '40px' }}>
                  No new notifications
                </p>
              )}
            </NotificationPanel>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Topbar;
