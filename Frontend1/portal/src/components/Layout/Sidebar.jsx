


// // ////////////////////////////////////////////////////////////////////////////////////


// // import React, { useState } from 'react';
// // import styled, { css } from 'styled-components';
// // import { Link, useParams } from 'react-router-dom';
// // import {
// //   FaTachometerAlt,
// //   FaUsers,
// //   FaChalkboardTeacher,
// //   FaClipboardCheck,
// //   FaMoneyBillAlt,
// //   FaChartLine,
// //   FaBell,
// //   FaBars,
// //   FaChevronDown,
// //   FaChevronRight,
// // } from 'react-icons/fa';



// // // --- Styled Components ---

// // const SidebarContainer = styled.div`
// //   width: ${({ isCollapsed }) => (isCollapsed ? '80px' : '250px')};
// //   background: ${({ theme }) => theme.sidebarBackground};
// //   color: ${({ theme }) => theme.text};
// //   height: 100vh;
// //   position: fixed;
// //   top: 0;
// //   left: 0;
// //   padding-top: 20px;
// //   transition: all 0.3s ease;
// //   z-index: 1000;
// //   overflow-y: auto;
// //   box-shadow: ${({ theme }) => theme.boxShadow};

// //   @media (max-width: 992px) {
// //     width: 250px;
// //     transform: ${({ isMenuOpen }) => (isMenuOpen ? 'translateX(0)' : 'translateX(-100%)')};
// //     transition: transform 0.3s ease;
// //   }
// // `;

// // const LogoArea = styled.div`
// //   text-align: center;
// //   padding: 10px 20px 30px;

// //   h2 {
// //     font-size: ${({ isCollapsed }) => (isCollapsed ? '0' : '20px')};
// //     margin: 0;
// //     transition: font-size 0.3s ease;
// //     white-space: nowrap;
// //     overflow: hidden;
// //     color: ${({ theme }) => theme.primary};
// //   }
// // `;

// // const NavItem = styled.div`
// //   display: flex;
// //   align-items: center;
// //   justify-content: space-between;
// //   padding: 15px 20px;
// //   color: ${({ theme }) => theme.text};
// //   text-decoration: none;
// //   font-weight: 500;
// //   cursor: pointer;
// //   border-left: 5px solid transparent;
// //   transition: background 0.3s ease, color 0.3s ease;

// //   ${({ isActive, theme }) =>
// //     isActive &&
// //     css`
// //       background: ${theme.primary}15;
// //       border-left: 5px solid ${theme.primary};
// //       color: ${theme.primary};
// //     `}

// //   &:hover {
// //     background: ${({ theme }) => theme.hoverBackground};
// //   }

// //   svg:first-child {
// //     min-width: 25px;
// //     margin-right: ${({ isCollapsed }) => (isCollapsed ? '0' : '10px')};
// //   }

// //   span {
// //     display: ${({ isCollapsed }) => (isCollapsed ? 'none' : 'block')};
// //     white-space: nowrap;
// //   }
// // `;

// // const SubMenu = styled.div`
// //   background: ${({ theme }) => theme.subMenuBackground || theme.sidebarBackground};
// //   padding-left: ${({ isCollapsed }) => (isCollapsed ? '20px' : '40px')};
// //   display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
// //   border-left: 1px solid ${({ theme }) => theme.borderColor};
// //   transition: all 0.3s ease;

// //   a {
// //     display: block;
// //     color: ${({ theme }) => theme.text};
// //     padding: 10px 0;
// //     text-decoration: none;
// //     font-size: 14px;
// //     transition: color 0.2s ease;

// //     &:hover {
// //       color: ${({ theme }) => theme.primary};
// //     }
// //   }

// //   @media (max-width: 768px) {
// //     padding-left: ${({ isCollapsed }) => (isCollapsed ? '10px' : '30px')};
// //     a {
// //       font-size: 13px;
// //       padding: 8px 0;
// //     }
// //   }
// // `;

// // const CollapseButton = styled.button`
// //   position: absolute;
// //   top: 20px;
// //   right: -10px;
// //   background: ${({ theme }) => theme.primary};
// //   color: white;
// //   border: none;
// //   border-radius: 50%;
// //   width: 25px;
// //   height: 25px;
// //   display: flex;
// //   align-items: center;
// //   justify-content: center;
// //   cursor: pointer;
// //   z-index: 1001;
// //   box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);

// //   @media (max-width: 992px) {
// //     display: none;
// //   }
// // `;

// // const Hamburger = styled.button`
// //   position: fixed;
// //   top: 10px;
// //   left: 20px;
// //   background: none;
// //   border: none;
// //   color: ${({ theme }) => theme.text};
// //   z-index: 1002;
// //   font-size: 24px;
// //   cursor: pointer;

// //   @media (min-width: 993px) {
// //     display: none;
// //   }
// // `;

// // const Overlay = styled.div`
// //   @media (max-width: 992px) {
// //     display: ${({ isMenuOpen }) => (isMenuOpen ? 'block' : 'none')};
// //     position: fixed;
// //     top: 0;
// //     left: 0;
// //     width: 100%;
// //     height: 100%;
// //     background: rgba(0, 0, 0, 0.5);
// //     z-index: 999;
// //   }
// // `;

// // // --- Role-based Navigation Data ---

// // const AdminLinks = [
// //   { icon: FaTachometerAlt, label: 'Dashboard', path: '/admin/dashboard' },
// //   {
// //     icon: FaUsers,
// //     label: 'Students',
// //     children: [
  
// //       { label: 'Register Student', path: '/admin/students/register' },
// //       { label: 'All Students', path: '/admin/students' },
// //     ],
// //   },
// //   { icon: FaTachometerAlt, label: 'Classes', path: '/admin/classes' },
// //   {
// //     icon: FaChalkboardTeacher,
// //     label: 'Teachers',
// //     path: '/admin/allteachers'
    
// //     // children: [
// //     //   { label: 'All Teachers', path: '/admin/teachers/all' },
// //     //   { label: 'Add Teacher', path: '/admin/teachers/add' },
// //     // ],
// //   },
// //   { icon: FaTachometerAlt, label: 'Parents', path: '/admin/parents' },
// //   {
// //     icon: FaClipboardCheck,
// //     label: 'Attendance',
// //     children: [
// //       { label: 'Attendance', path: '/admin/adminattendance' },
// //       { label: 'Attendance Reports', path: '/admin/attendance/reports' },
// //     ],
// //   },
// //   {
// //     icon: FaMoneyBillAlt,
// //     label: 'Fees',
// //     children: [
// //       { label: 'Fee Records', path: '/admin/fees' },
// //       { label: 'New Payment', path: '/admin/fees/new' },
// //     ],
// //   },
// //   {
// //     icon: FaChartLine,
// //     label: 'Reports',
// //     children: [
// //       { label: 'Performance', path: '/admin/reports/performance' },
// //       { label: 'Finance', path: '/admin/reports/finance' },
// //     ],
// //   },
// //   {
// //     icon: FaBell,
// //     label: 'Notifications',
// //     children: [
// //       { label: 'All Notifications', path: '/admin/notifications/all' },
// //       { label: 'Create Notification', path: '/admin/notifications/new' },
// //     ],
// //   },
// //    {
// //     icon: FaBell,
// //     label: 'User Registration', path: '/admin/whitelist'
// //     // children: [
// //     //   { label: 'All Notifications', path: '/admin/notifications/all' },
// //     //   { label: 'Create Notification', path: '/admin/notifications/new' },
// //     // ],
// //   },
// // ];



// // const TeacherLinks = [
// //   { icon: FaTachometerAlt, label: 'Dashboard', path: '/teacher/dashboard' },
// //   { icon: FaChalkboardTeacher, label: 'My Classes', path: '/teacher/classes' },
// //   { icon: FaClipboardCheck, label: 'Attendance', path: '/teacher/attendance' },
// //   { icon: FaChartLine, label: 'Grades', path: '/teacher/grades' },
// //   { icon: FaBell, label: 'Notifications', path: '/teacher/notifications' },
// // ];

// // const ParentLinks = [
// //   { icon: FaTachometerAlt, label: 'Dashboard', path: '/parent/dashboard' },
// //   { icon: FaClipboardCheck, label: 'Attendance', path: '/parent/student/${student.id}/attendance' },
// //   { icon: FaMoneyBillAlt, label: 'Fees', path: '/parent/fees' },
// //   { icon: FaBell, label: 'Notifications', path: '/parent/notifications' },
// // ];

// // // --- Component ---

// // const Sidebar = ({ userRole = 'admin', isMenuOpen, toggleMenu, currentPage }) => {
// //   const studentId = useParams().studentId;
// //   const [isCollapsed, setIsCollapsed] = useState(false);
// //   const [openDropdown, setOpenDropdown] = useState(null);

// //   const toggleDropdown = (label) => {
// //     setOpenDropdown(openDropdown === label ? null : label);
// //   };

// //   const getLinks = (role) => {
// //     switch (role) {
// //       case 'admin':
// //         return AdminLinks;
// //       case 'teacher':
// //         return TeacherLinks;
// //       case 'parent':
// //         return ParentLinks;    
// //       default:
// //         return [];
// //     }
// //   };

// //   const links = getLinks(userRole);

// //   return (
// //     <>
// //       <Hamburger onClick={toggleMenu}>
// //         <FaBars />
// //       </Hamburger>

// //       <SidebarContainer isCollapsed={isCollapsed} isMenuOpen={isMenuOpen}>
// //         <CollapseButton onClick={() => setIsCollapsed(!isCollapsed)}>
// //           {isCollapsed ? '>' : '<'}
// //         </CollapseButton>

// //         <LogoArea isCollapsed={isCollapsed}>
// //           <h2>{isCollapsed ? 'SD' : 'School Dashboard'}</h2>
// //         </LogoArea>

// //         <nav>
// //           {links.map((link) => (
// //             <div key={link.label}>
// //               <NavItem
// //                 as={link.path ? Link : 'div'}
// //                 to={link.path || '#'}
// //                 onClick={() =>
// //                   link.children ? toggleDropdown(link.label) : toggleMenu()
// //                 }
// //                 isCollapsed={isCollapsed}
// //                 isActive={currentPage === link.path}
// //               >
// //                 <div style={{ display: 'flex', alignItems: 'center' }}>
// //                   <link.icon />
// //                   <span>{link.label}</span>
// //                 </div>
// //                 {!isCollapsed &&
// //                   link.children &&
// //                   (openDropdown === link.label ? (
// //                     <FaChevronDown size={12} />
// //                   ) : (
// //                     <FaChevronRight size={12} />
// //                   ))}
// //               </NavItem>

// //               {link.children && (
// //                 <SubMenu
// //                   isOpen={openDropdown === link.label}
// //                   isCollapsed={isCollapsed}
// //                 >
// //                   {link.children.map((sub) => (
// //                     <Link key={sub.path} to={sub.path} onClick={toggleMenu}>
// //                       {sub.label}
// //                     </Link>
// //                   ))}
// //                 </SubMenu>
// //               )}
// //             </div>
// //           ))}
// //         </nav>
// //       </SidebarContainer>

// //       <Overlay isMenuOpen={isMenuOpen} onClick={toggleMenu} />
// //     </>
// //   );
// // };

// // export default Sidebar;



// // //////////////////////////////////////////////////////////////////////////////////////////////////





// import React, { useState, useEffect } from 'react';
// import styled, { css } from 'styled-components';
// import { Link, useLocation } from 'react-router-dom'; // useLocation to help with active states
// import {
//   FaTachometerAlt,
//   FaClipboardCheck,
//   FaMoneyBillAlt,
//   FaBell,
//   FaBars,
//   FaChevronDown,
//   FaChevronRight,
//   FaUserFriends, // for "My Children"
// } from 'react-icons/fa';
// import api from '../../api/api'; // your API client





// // ────────────────────────────────────────────────
// // Styled Components (kept most of yours, added minor tweaks)
// // ────────────────────────────────────────────────


// // --- Styled Components ---

// // const SidebarContainer = styled.div`
// //   width: ${({ isCollapsed }) => (isCollapsed ? '80px' : '250px')};
// //   background: ${({ theme }) => theme.sidebarBackground};
// //   color: ${({ theme }) => theme.text};
// //   height: 100vh;
// //   position: fixed;
// //   top: 0;
// //   left: 0;
// //   padding-top: 20px;
// //   transition: all 0.3s ease;
// //   z-index: 1000;
// //   overflow-y: auto;
// //   box-shadow: ${({ theme }) => theme.boxShadow};

// //   @media (max-width: 992px) {
// //     width: 250px;
// //     transform: ${({ isMenuOpen }) => (isMenuOpen ? 'translateX(0)' : 'translateX(-100%)')};
// //     transition: transform 0.3s ease;
// //   }
// // `;

// const LogoArea = styled.div`
//   text-align: center;
//   padding: 10px 20px 30px;

//   h2 {
//     font-size: ${({ isCollapsed }) => (isCollapsed ? '0' : '20px')};
//     margin: 0;
//     transition: font-size 0.3s ease;
//     white-space: nowrap;
//     overflow: hidden;
//     color: ${({ theme }) => theme.primary};
//   }
// `;

// const NavItem = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   padding: 15px 20px;
//   color: ${({ theme }) => theme.text};
//   text-decoration: none;
//   font-weight: 500;
//   cursor: pointer;
//   border-left: 5px solid transparent;
//   transition: background 0.3s ease, color 0.3s ease;

//   ${({ isActive, theme }) =>
//     isActive &&
//     css`
//       background: ${theme.primary}15;
//       border-left: 5px solid ${theme.primary};
//       color: ${theme.primary};
//     `}

//   &:hover {
//     background: ${({ theme }) => theme.hoverBackground};
//   }

//   svg:first-child {
//     min-width: 25px;
//     margin-right: ${({ isCollapsed }) => (isCollapsed ? '0' : '10px')};
//   }

//   span {
//     display: ${({ isCollapsed }) => (isCollapsed ? 'none' : 'block')};
//     white-space: nowrap;
//   }
// `;

// const SubMenu = styled.div`
//   background: ${({ theme }) => theme.subMenuBackground || theme.sidebarBackground};
//   padding-left: ${({ isCollapsed }) => (isCollapsed ? '20px' : '40px')};
//   display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
//   border-left: 1px solid ${({ theme }) => theme.borderColor};
//   transition: all 0.3s ease;

//   a {
//     display: block;
//     color: ${({ theme }) => theme.text};
//     padding: 10px 0;
//     text-decoration: none;
//     font-size: 14px;
//     transition: color 0.2s ease;

//     &:hover {
//       color: ${({ theme }) => theme.primary};
//     }
//   }

//   @media (max-width: 768px) {
//     padding-left: ${({ isCollapsed }) => (isCollapsed ? '10px' : '30px')};
//     a {
//       font-size: 13px;
//       padding: 8px 0;
//     }
//   }
// `;

// const CollapseButton = styled.button`
//   position: absolute;
//   top: 20px;
//   right: -10px;
//   background: ${({ theme }) => theme.primary};
//   color: white;
//   border: none;
//   border-radius: 50%;
//   width: 25px;
//   height: 25px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   cursor: pointer;
//   z-index: 1001;
//   box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);

//   @media (max-width: 992px) {
//     display: none;
//   }
// `;

// const Hamburger = styled.button`
//   position: fixed;
//   top: 10px;
//   left: 20px;
//   background: none;
//   border: none;
//   color: ${({ theme }) => theme.text};
//   z-index: 1002;
//   font-size: 24px;
//   cursor: pointer;

//   @media (min-width: 993px) {
//     display: none;
//   }
// `;

// const Overlay = styled.div`
//   @media (max-width: 992px) {
//     display: ${({ isMenuOpen }) => (isMenuOpen ? 'block' : 'none')};
//     position: fixed;
//     top: 0;
//     left: 0;
//     width: 100%;
//     height: 100%;
//     background: rgba(0, 0, 0, 0.5);
//     z-index: 999;
//   }
// `;


// const SidebarContainer = styled.div`
//   width: ${({ isCollapsed }) => (isCollapsed ? '80px' : '250px')};
//   background: ${({ theme }) => theme.sidebarBackground};
//   color: ${({ theme }) => theme.text};
//   height: 100vh;
//   position: fixed;
//   top: 0;
//   left: 0;
//   padding-top: 20px;
//   transition: all 0.3s ease;
//   z-index: 1000;
//   overflow-y: auto;
//   box-shadow: ${({ theme }) => theme.boxShadow};

//   @media (max-width: 992px) {
//     width: 250px;
//     transform: ${({ isMenuOpen }) => (isMenuOpen ? 'translateX(0)' : 'translateX(-100%)')};
//     transition: transform 0.3s ease;
//   }
// `;

// // ... keep your LogoArea, NavItem, SubMenu, CollapseButton, Hamburger, Overlay as-is ...

// const ChildName = styled.span`
//   font-weight: 600;
//   color: ${({ theme }) => theme.primary};
// `;

// // ────────────────────────────────────────────────
// // Parent-specific dynamic links structure
// // ────────────────────────────────────────────────

// const ParentGlobalLinks = [
//   { icon: FaTachometerAlt, label: 'Dashboard', path: '/parent/dashboard' },
//   { icon: FaBell, label: 'Notifications', path: '/parent/notifications' },
//   // add more global items if needed (profile, settings, etc.)
// ];

// const Sidebar = ({ userRole = 'admin', isMenuOpen, toggleMenu }) => {
//   const location = useLocation();
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [wards, setWards] = useState([]);
//   const [loadingWards, setLoadingWards] = useState(true);

//   useEffect(() => {
//     if (userRole === 'parent') {
//       const fetchWards = async () => {
//         try {
//           const res = await api.get('/parent/my-wards'); // your endpoint from earlier
//           setWards(res.data || []);
//         } catch (err) {
//           console.error('Failed to load children:', err);
//         } finally {
//           setLoadingWards(false);
//         }
//       };
//       fetchWards();
//     }
//   }, [userRole]);

//   const toggleDropdown = (key) => {
//     setOpenDropdown(openDropdown === key ? null : key);
//   };

//   const isActive = (path) => location.pathname === path;

//   const renderParentLinks = () => {
//     return (
//       <>
//         {/* Global parent links */}
//         {ParentGlobalLinks.map((link) => (
//           <div key={link.label}>
//             <NavItem
//               as={Link}
//               to={link.path}
//               onClick={toggleMenu}
//               isCollapsed={isCollapsed}
//               isActive={isActive(link.path)}
//             >
//               <div style={{ display: 'flex', alignItems: 'center' }}>
//                 <link.icon />
//                 <span>{link.label}</span>
//               </div>
//             </NavItem>
//           </div>
//         ))}

//         {/* My Children section – expandable */}
//         <div>
//           <NavItem
//             as="div"
//             onClick={() => toggleDropdown('my-children')}
//             isCollapsed={isCollapsed}
//             isActive={false} // never "active" as group
//           >
//             <div style={{ display: 'flex', alignItems: 'center' }}>
//               <FaUserFriends />
//               <span>My Children</span>
//             </div>
//             {!isCollapsed && (
//               openDropdown === 'my-children' ? <FaChevronDown size={12} /> : <FaChevronRight size={12} />
//             )}
//           </NavItem>

//           <SubMenu
//             isOpen={openDropdown === 'my-children'}
//             isCollapsed={isCollapsed}
//           >
//             {loadingWards ? (
//               <div style={{ padding: '10px', color: '#888' }}>Loading...</div>
//             ) : wards.length === 0 ? (
//               <div style={{ padding: '10px', color: '#888' }}>No children linked</div>
//             ) : (
//               wards.map((ward) => (
//                 <div key={ward.id}>
//                   {/* Child name as header (not clickable) */}
//                   <div style={{
//                     padding: '8px 0 4px 0',
//                     fontSize: '13px',
//                     color: '#666',
//                     fontWeight: 'bold',
//                   }}>
//                     <ChildName>{ward.first_name} {ward.last_name}</ChildName>
//                     <small style={{ display: 'block', color: '#888' }}>
//                       {ward.admission_no || ward.code || 'No code'} • {ward.class_name || 'N/A'}
//                     </small>
//                   </div>

//                   {/* Sub-links for this child */}
//                   <Link
//                     to={`/parent/student/${ward.id}/attendance`}
//                     onClick={toggleMenu}
//                     style={{ display: 'block', padding: '6px 0' }}
//                   >
//                     Attendance
//                   </Link>
//                   <Link
//                     to={`/parent/student/${ward.id}/fees`} // create this route/page later
//                     onClick={toggleMenu}
//                     style={{ display: 'block', padding: '6px 0' }}
//                   >
//                     Fees
//                   </Link>
//                   <Link
//                     to={`/parent/student/${ward.id}/reports`} // placeholder
//                     onClick={toggleMenu}
//                     style={{ display: 'block', padding: '6px 0' }}
//                   >
//                     Reports
//                   </Link>
//                 </div>
//               ))
//             )}
//           </SubMenu>
//         </div>
//       </>
//     );
//   };

//   const getLinks = (role) => {
//     if (role === 'parent') return []; // we handle parent specially above
//     switch (role) {
//       case 'admin': return AdminLinks;
//       case 'teacher': return TeacherLinks;
//       default: return [];
//     }
//   };

//   const links = getLinks(userRole);

//   return (
//     <>
//       <Hamburger onClick={toggleMenu}>
//         <FaBars />
//       </Hamburger>

//       <SidebarContainer isCollapsed={isCollapsed} isMenuOpen={isMenuOpen}>
//         <CollapseButton onClick={() => setIsCollapsed(!isCollapsed)}>
//           {isCollapsed ? '>' : '<'}
//         </CollapseButton>

//         <LogoArea isCollapsed={isCollapsed}>
//           <h2>{isCollapsed ? 'SD' : 'School Dashboard'}</h2>
//         </LogoArea>

//         <nav>
//           {userRole === 'parent' ? (
//             renderParentLinks()
//           ) : (
//             links.map((link) => (
//               <div key={link.label}>
//                 <NavItem
//                   as={link.path ? Link : 'div'}
//                   to={link.path || '#'}
//                   onClick={() =>
//                     link.children ? toggleDropdown(link.label) : toggleMenu()
//                   }
//                   isCollapsed={isCollapsed}
//                   isActive={isActive(link.path)}
//                 >
//                   <div style={{ display: 'flex', alignItems: 'center' }}>
//                     <link.icon />
//                     <span>{link.label}</span>
//                   </div>
//                   {!isCollapsed && link.children && (
//                     openDropdown === link.label ? <FaChevronDown size={12} /> : <FaChevronRight size={12} />
//                   )}
//                 </NavItem>

//                 {link.children && (
//                   <SubMenu isOpen={openDropdown === link.label} isCollapsed={isCollapsed}>
//                     {link.children.map((sub) => (
//                       <Link key={sub.path} to={sub.path} onClick={toggleMenu}>
//                         {sub.label}
//                       </Link>
//                     ))}
//                   </SubMenu>
//                 )}
//               </div>
//             ))
//           )}
//         </nav>
//       </SidebarContainer>

//       <Overlay isMenuOpen={isMenuOpen} onClick={toggleMenu} />
//     </>
//   );
// };

// export default Sidebar;




import React, { useState, useEffect } from 'react';
import styled, { css } from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaClipboardCheck,
  FaMoneyBillAlt,
  FaBell,
  FaBars,
  FaChevronDown,
  FaChevronRight,
  FaUserFriends,     // for "My Children"
  FaUsers,
  FaChalkboardTeacher,
  FaChartLine,
} from 'react-icons/fa';
import api from '../../api/api'; // Adjust path to your API client

// ────────────────────────────────────────────────
// Styled Components
// ────────────────────────────────────────────────

const SidebarContainer = styled.div`
  width: ${({ isCollapsed }) => (isCollapsed ? '80px' : '250px')};
  background: ${({ theme }) => theme.sidebarBackground};
  color: ${({ theme }) => theme.text};
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  padding-top: 20px;
  transition: all 0.3s ease;
  z-index: 1000;
  overflow-y: auto;
  box-shadow: ${({ theme }) => theme.boxShadow};

  @media (max-width: 992px) {
    width: 250px;
    transform: ${({ isMenuOpen }) => (isMenuOpen ? 'translateX(0)' : 'translateX(-100%)')};
    transition: transform 0.3s ease;
  }
`;

const LogoArea = styled.div`
  text-align: center;
  padding: 10px 20px 30px;

  h2 {
    font-size: ${({ isCollapsed }) => (isCollapsed ? '0' : '20px')};
    margin: 0;
    transition: font-size 0.3s ease;
    white-space: nowrap;
    overflow: hidden;
    color: ${({ theme }) => theme.primary};
  }
`;

const NavItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
  color: ${({ theme }) => theme.text};
  text-decoration: none;
  font-weight: 500;
  cursor: pointer;
  border-left: 5px solid transparent;
  transition: background 0.3s ease, color 0.3s ease;

  ${({ isActive, theme }) =>
    isActive &&
    css`
      background: ${theme.primary}15;
      border-left: 5px solid ${theme.primary};
      color: ${theme.primary};
    `}

  &:hover {
    background: ${({ theme }) => theme.hoverBackground};
  }

  svg:first-child {
    min-width: 25px;
    margin-right: ${({ isCollapsed }) => (isCollapsed ? '0' : '10px')};
  }

  span {
    display: ${({ isCollapsed }) => (isCollapsed ? 'none' : 'block')};
    white-space: nowrap;
  }
`;

const SubMenu = styled.div`
  background: ${({ theme }) => theme.subMenuBackground || theme.sidebarBackground};
  padding-left: ${({ isCollapsed }) => (isCollapsed ? '20px' : '40px')};
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
  border-left: 1px solid ${({ theme }) => theme.borderColor};
  transition: all 0.3s ease;

  a {
    display: block;
    color: ${({ theme }) => theme.text};
    padding: 10px 0;
    text-decoration: none;
    font-size: 14px;
    transition: color 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.primary};
    }
  }

  @media (max-width: 768px) {
    padding-left: ${({ isCollapsed }) => (isCollapsed ? '10px' : '30px')};
    a {
      font-size: 13px;
      padding: 8px 0;
    }
  }
`;

const CollapseButton = styled.button`
  position: absolute;
  top: 20px;
  right: -10px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1001;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);

  @media (max-width: 992px) {
    display: none;
  }
`;

const Hamburger = styled.button`
  position: fixed;
  top: 10px;
  left: 20px;
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  z-index: 1002;
  font-size: 24px;
  cursor: pointer;

  @media (min-width: 993px) {
    display: none;
  }
`;

const Overlay = styled.div`
  @media (max-width: 992px) {
    display: ${({ isMenuOpen }) => (isMenuOpen ? 'block' : 'none')};
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }
`;

const ChildHeader = styled.div`
  padding: 12px 0 4px 0;
  font-size: 13px;
  color: #555;
  font-weight: 600;
  border-top: 1px solid ${({ theme }) => theme.borderColor || '#eee'};
  margin-top: 8px;

  &:first-child {
    border-top: none;
    margin-top: 0;
  }
`;

const ChildInfo = styled.div`
  font-size: 12px;
  color: #777;
  margin-bottom: 6px;
`;

// ────────────────────────────────────────────────
// Global links for parents (non-child-specific)
// ────────────────────────────────────────────────

const ParentGlobalLinks = [
  { icon: FaTachometerAlt, label: 'Dashboard', path: '/parent/dashboard' },
  { icon: FaBell, label: 'Notifications', path: '/parent/notifications' },
  // You can add more global items here (profile, settings, help, etc.)
];

// ────────────────────────────────────────────────
// Component
// ────────────────────────────────────────────────

const Sidebar = ({ userRole = 'admin', isMenuOpen, toggleMenu }) => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [wards, setWards] = useState([]);
  const [loadingWards, setLoadingWards] = useState(true);

  // Fetch wards only for parents
  useEffect(() => {
    if (userRole === 'parent') {
      const fetchWards = async () => {
        try {
          const res = await api.get('/api/parents/my-wards');
          setWards(res.data || []);
        } catch (err) {
          console.error('Failed to load children:', err);
        } finally {
          setLoadingWards(false);
        }
      };
      fetchWards();
    }
  }, [userRole]);

  const toggleDropdown = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  const isActive = (path) => location.pathname === path;

  // ────────────────────────────────────────────────
  // Render parent-specific sidebar
  // ────────────────────────────────────────────────
  const renderParentSidebar = () => (
    <>
      {/* Global links (no child selection needed) */}
      {ParentGlobalLinks.map((link) => (
        <div key={link.label}>
          <NavItem
            as={Link}
            to={link.path}
            onClick={toggleMenu}
            isCollapsed={isCollapsed}
            isActive={isActive(link.path)}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <link.icon />
              <span>{link.label}</span>
            </div>
          </NavItem>
        </div>
      ))}

      {/* My Children – expandable section */}
      <div>
        <NavItem
          as="div"
          onClick={() => toggleDropdown('my-children')}
          isCollapsed={isCollapsed}
          isActive={false}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <FaUserFriends />
            <span>My Children</span>
          </div>
          {!isCollapsed && (
            openDropdown === 'my-children' ? (
              <FaChevronDown size={12} />
            ) : (
              <FaChevronRight size={12} />
            )
          )}
        </NavItem>

        <SubMenu
          isOpen={openDropdown === 'my-children'}
          isCollapsed={isCollapsed}
        >
          {loadingWards ? (
            <div style={{ padding: '12px 0', color: '#888', fontSize: '13px' }}>
              Loading children...
            </div>
          ) : wards.length === 0 ? (
            <div style={{ padding: '12px 0', color: '#888', fontSize: '13px' }}>
              No children linked to your account
            </div>
          ) : (
            wards.map((ward) => (
              <div key={ward.id}>
                <ChildHeader>
                  {ward.first_name} {ward.last_name}
                </ChildHeader>
                <ChildInfo>
                  {ward.admission_no || ward.code || 'No code'} • {ward.class_name || 'Not assigned'}
                </ChildInfo>

                <Link
                  to={`/parent/student/${ward.id}/attendance`}
                  onClick={toggleMenu}
                  style={{ display: 'block', padding: '6px 0 6px 8px' }}
                >
                  Attendance
                </Link>

                <Link
                  to={`/parent/student/${ward.id}/fees`}
                  onClick={toggleMenu}
                  style={{ display: 'block', padding: '6px 0 6px 8px' }}
                >
                  Fees
                </Link>

                <Link
                  to={`/parent/student/${ward.id}/reports`}
                  onClick={toggleMenu}
                  style={{ display: 'block', padding: '6px 0 6px 8px' }}
                >
                  Reports
                </Link>
              </div>
            ))
          )}
        </SubMenu>
      </div>
    </>
  );

  // ────────────────────────────────────────────────
  // Render admin/teacher sidebar (original structure)
  // ────────────────────────────────────────────────
  const AdminLinks = [
    { icon: FaTachometerAlt, label: 'Dashboard', path: '/admin/dashboard' },
    {
      icon: FaUsers,
      label: 'Students',
      children: [
        { label: 'Register Student', path: '/admin/students/register' },
        { label: 'All Students', path: '/admin/students' },
      ],
    },
    { icon: FaTachometerAlt, label: 'Classes', path: '/admin/classes' },
    {
      icon: FaChalkboardTeacher,
      label: 'Teachers',
      path: '/admin/allteachers',
    },
    { icon: FaTachometerAlt, label: 'Parents', path: '/admin/parents' },
    {
      icon: FaClipboardCheck,
      label: 'Attendance',
      children: [
        { label: 'Attendance', path: '/admin/adminattendance' },
        { label: 'Attendance Reports', path: '/admin/attendance/reports' },
      ],
    },
    {
      icon: FaMoneyBillAlt,
      label: 'Fees',
      children: [
        { label: 'Fee Records', path: '/admin/fees' },
        { label: 'New Payment', path: '/admin/fees/new' },
      ],
    },
    {
      icon: FaChartLine,
      label: 'Reports',
      children: [
        { label: 'Performance', path: '/admin/reports/performance' },
        { label: 'Finance', path: '/admin/reports/finance' },
      ],
    },
    {
      icon: FaBell,
      label: 'Notifications',
      children: [
        { label: 'All Notifications', path: '/admin/notifications/all' },
        { label: 'Create Notification', path: '/admin/notifications/new' },
      ],
    },
    {
      icon: FaBell,
      label: 'User Registration',
      path: '/admin/whitelist',
    },
  ];

  const TeacherLinks = [
    { icon: FaTachometerAlt, label: 'Dashboard', path: '/teacher/dashboard' },
    { icon: FaChalkboardTeacher, label: 'My Classes', path: '/teacher/classes' },
    { icon: FaClipboardCheck, label: 'Attendance', path: '/teacher/attendance' },
    { icon: FaChartLine, label: 'Grades', path: '/teacher/grades' },
    { icon: FaBell, label: 'Notifications', path: '/teacher/notifications' },
  ];

  const getLinks = (role) => {
    switch (role) {
      case 'admin':
        return AdminLinks;
      case 'teacher':
        return TeacherLinks;
      case 'parent':
        return []; // handled separately
      default:
        return [];
    }
  };

  const links = getLinks(userRole);

  return (
    <>
      <Hamburger onClick={toggleMenu}>
        <FaBars />
      </Hamburger>

      <SidebarContainer isCollapsed={isCollapsed} isMenuOpen={isMenuOpen}>
        <CollapseButton onClick={() => setIsCollapsed(!isCollapsed)}>
          {isCollapsed ? '>' : '<'}
        </CollapseButton>

        <LogoArea isCollapsed={isCollapsed}>
          <h2>{isCollapsed ? 'SD' : 'School Dashboard'}</h2>
        </LogoArea>

        <nav>
          {userRole === 'parent' ? (
            renderParentSidebar()
          ) : (
            links.map((link) => (
              <div key={link.label}>
                <NavItem
                  as={link.path ? Link : 'div'}
                  to={link.path || '#'}
                  onClick={() =>
                    link.children ? toggleDropdown(link.label) : toggleMenu()
                  }
                  isCollapsed={isCollapsed}
                  isActive={isActive(link.path)}
                >
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <link.icon />
                    <span>{link.label}</span>
                  </div>
                  {!isCollapsed &&
                    link.children &&
                    (openDropdown === link.label ? (
                      <FaChevronDown size={12} />
                    ) : (
                      <FaChevronRight size={12} />
                    ))}
                </NavItem>

                {link.children && (
                  <SubMenu
                    isOpen={openDropdown === link.label}
                    isCollapsed={isCollapsed}
                  >
                    {link.children.map((sub) => (
                      <Link key={sub.path} to={sub.path} onClick={toggleMenu}>
                        {sub.label}
                      </Link>
                    ))}
                  </SubMenu>
                )}
              </div>
            ))
          )}
        </nav>
      </SidebarContainer>

      <Overlay isMenuOpen={isMenuOpen} onClick={toggleMenu} />
    </>
  );
};

export default Sidebar;