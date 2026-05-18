
// // // import React, { useState, useEffect } from 'react';
// // // import styled, { css } from 'styled-components';
// // // import { Link, useLocation } from 'react-router-dom';
// // // import {
// // //   FaTachometerAlt,
// // //   FaClipboardCheck,
// // //   FaMoneyBillAlt,
// // //   FaBell,
// // //   FaBars,
// // //   FaChevronDown,
// // //   FaChevronRight,
// // //   FaUserFriends,     // for "My Children"
// // //   FaUsers,
// // //   FaChalkboardTeacher,
// // //   FaChartLine,
// // // } from 'react-icons/fa';
// // // import api from '../../api/api'; // Adjust path to your API client

// // // // ────────────────────────────────────────────────
// // // // Styled Components
// // // // ────────────────────────────────────────────────

// // // const SidebarContainer = styled.div`
// // //   width: ${({ isCollapsed }) => (isCollapsed ? '80px' : '250px')};
// // //   background: ${({ theme }) => theme.sidebarBackground};
// // //   color: ${({ theme }) => theme.text};
// // //   height: 100vh;
// // //   position: fixed;
// // //   top: 0;
// // //   left: 0;
// // //   padding-top: 20px;
// // //   transition: all 0.3s ease;
// // //   z-index: 1000;
// // //   overflow-y: auto;
// // //   box-shadow: ${({ theme }) => theme.boxShadow};

// // //   @media (max-width: 992px) {
// // //     width: 250px;
// // //     transform: ${({ isMenuOpen }) => (isMenuOpen ? 'translateX(0)' : 'translateX(-100%)')};
// // //     transition: transform 0.3s ease;
// // //   }
// // // `;

// // // const LogoArea = styled.div`
// // //   text-align: center;
// // //   padding: 10px 20px 30px;

// // //   h2 {
// // //     font-size: ${({ isCollapsed }) => (isCollapsed ? '0' : '20px')};
// // //     margin: 0;
// // //     transition: font-size 0.3s ease;
// // //     white-space: nowrap;
// // //     overflow: hidden;
// // //     color: ${({ theme }) => theme.primary};
// // //   }
// // // `;

// // // const NavItem = styled.div`
// // //   display: flex;
// // //   align-items: center;
// // //   justify-content: space-between;
// // //   padding: 15px 20px;
// // //   color: ${({ theme }) => theme.text};
// // //   text-decoration: none;
// // //   font-weight: 500;
// // //   cursor: pointer;
// // //   border-left: 5px solid transparent;
// // //   transition: background 0.3s ease, color 0.3s ease;

// // //   ${({ isActive, theme }) =>
// // //     isActive &&
// // //     css`
// // //       background: ${theme.primary}15;
// // //       border-left: 5px solid ${theme.primary};
// // //       color: ${theme.primary};
// // //     `}

// // //   &:hover {
// // //     background: ${({ theme }) => theme.hoverBackground};
// // //   }

// // //   svg:first-child {
// // //     min-width: 25px;
// // //     margin-right: ${({ isCollapsed }) => (isCollapsed ? '0' : '10px')};
// // //   }

// // //   span {
// // //     display: ${({ isCollapsed }) => (isCollapsed ? 'none' : 'block')};
// // //     white-space: nowrap;
// // //   }
// // // `;

// // // const SubMenu = styled.div`
// // //   background: ${({ theme }) => theme.subMenuBackground || theme.sidebarBackground};
// // //   padding-left: ${({ isCollapsed }) => (isCollapsed ? '20px' : '40px')};
// // //   display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
// // //   border-left: 1px solid ${({ theme }) => theme.borderColor};
// // //   transition: all 0.3s ease;

// // //   a {
// // //     display: block;
// // //     color: ${({ theme }) => theme.text};
// // //     padding: 10px 0;
// // //     text-decoration: none;
// // //     font-size: 14px;
// // //     transition: color 0.2s ease;

// // //     &:hover {
// // //       color: ${({ theme }) => theme.primary};
// // //     }
// // //   }

// // //   @media (max-width: 768px) {
// // //     padding-left: ${({ isCollapsed }) => (isCollapsed ? '10px' : '30px')};
// // //     a {
// // //       font-size: 13px;
// // //       padding: 8px 0;
// // //     }
// // //   }
// // // `;

// // // const CollapseButton = styled.button`
// // //   position: absolute;
// // //   top: 20px;
// // //   right: -10px;
// // //   background: ${({ theme }) => theme.primary};
// // //   color: white;
// // //   border: none;
// // //   border-radius: 50%;
// // //   width: 25px;
// // //   height: 25px;
// // //   display: flex;
// // //   align-items: center;
// // //   justify-content: center;
// // //   cursor: pointer;
// // //   z-index: 1001;
// // //   box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);

// // //   @media (max-width: 992px) {
// // //     display: none;
// // //   }
// // // `;

// // // const Hamburger = styled.button`
// // //   position: fixed;
// // //   top: 10px;
// // //   left: 20px;
// // //   background: none;
// // //   border: none;
// // //   color: ${({ theme }) => theme.text};
// // //   z-index: 1002;
// // //   font-size: 24px;
// // //   cursor: pointer;

// // //   @media (min-width: 993px) {
// // //     display: none;
// // //   }
// // // `;

// // // const Overlay = styled.div`
// // //   @media (max-width: 992px) {
// // //     display: ${({ isMenuOpen }) => (isMenuOpen ? 'block' : 'none')};
// // //     position: fixed;
// // //     top: 0;
// // //     left: 0;
// // //     width: 100%;
// // //     height: 100%;
// // //     background: rgba(0, 0, 0, 0.5);
// // //     z-index: 999;
// // //   }
// // // `;

// // // const ChildHeader = styled.div`
// // //   padding: 12px 0 4px 0;
// // //   font-size: 13px;
// // //   color: #555;
// // //   font-weight: 600;
// // //   border-top: 1px solid ${({ theme }) => theme.borderColor || '#eee'};
// // //   margin-top: 8px;

// // //   &:first-child {
// // //     border-top: none;
// // //     margin-top: 0;
// // //   }
// // // `;

// // // const ChildInfo = styled.div`
// // //   font-size: 12px;
// // //   color: #777;
// // //   margin-bottom: 6px;
// // // `;

// // // // ────────────────────────────────────────────────
// // // // Global links for parents (non-child-specific)
// // // // ────────────────────────────────────────────────

// // // const ParentGlobalLinks = [
// // //   { icon: FaTachometerAlt, label: 'Dashboard', path: '/parent/dashboard' },
// // //   { icon: FaBell, label: 'Notifications', path: '/parent/notifications' },
// // //   // You can add more global items here (profile, settings, help, etc.)
// // // ];

// // // // ────────────────────────────────────────────────
// // // // Component
// // // // ────────────────────────────────────────────────

// // // const Sidebar = ({ userRole = 'admin', isMenuOpen, toggleMenu }) => {
// // //   const location = useLocation();
// // //   const [isCollapsed, setIsCollapsed] = useState(false);
// // //   const [openDropdown, setOpenDropdown] = useState(null);
// // //   const [wards, setWards] = useState([]);
// // //   const [loadingWards, setLoadingWards] = useState(true);

// // // ////parent
// // //   const [openSection, setOpenSection] = useState(null);
// // // const [openChild, setOpenChild] = useState(null);
// // // const toggleSection = (sectionKey) => {
// // //   setOpenSection((prev) => (prev === sectionKey ? null : sectionKey));
// // // };

// // // const toggleChild = (childId) => {
// // //   setOpenChild((prev) => (prev === childId ? null : childId));
// // // };





// // //   // Fetch wards only for parents
// // //   useEffect(() => {
// // //     if (userRole === 'parent') {
// // //       const fetchWards = async () => {
// // //         try {
// // //           const res = await api.get('/api/parents/my-wards');
// // //           setWards(res.data || []);
// // //         } catch (err) {
// // //           console.error('Failed to load children:', err);
// // //         } finally {
// // //           setLoadingWards(false);
// // //         }
// // //       };
// // //       fetchWards();
// // //     }
// // //   }, [userRole]);

// // //   const toggleDropdown = (key) => {
// // //     setOpenDropdown(openDropdown === key ? null : key);
// // //   };

// // //   const isActive = (path) => location.pathname === path;

 

// // // const renderParentSidebar = () => (
// // //   <>
// // //     {/* Global links */}
// // //     {ParentGlobalLinks.map((link) => (
// // //       <div key={link.label}>
// // //         <NavItem
// // //           as={Link}
// // //           to={link.path}
// // //           onClick={toggleMenu}
// // //           isCollapsed={isCollapsed}
// // //           isActive={isActive(link.path)}
// // //         >
// // //           <div style={{ display: "flex", alignItems: "center" }}>
// // //             <link.icon />
// // //             <span style={{ marginLeft: isCollapsed ? 0 : 12 }}>
// // //               {link.label}
// // //             </span>
// // //           </div>
// // //         </NavItem>
// // //       </div>
// // //     ))}

// // //     {/* My Children Section */}
// // //     <div>
// // //       <NavItem
// // //         as="div"
// // //         onClick={() => toggleSection("my-children")}
// // //         isCollapsed={isCollapsed}
// // //         isActive={false}
// // //       >
// // //         <div style={{ display: "flex", alignItems: "center" }}>
// // //           <FaUserFriends style={{ marginRight: isCollapsed ? 0 : 12 }} />
// // //           <span>My Children</span>
// // //         </div>

// // //         {!isCollapsed &&
// // //           (openSection === "my-children" ? (
// // //             <FaChevronDown size={12} />
// // //           ) : (
// // //             <FaChevronRight size={12} />
// // //           ))}
// // //       </NavItem>

// // //       <SubMenu
// // //         isOpen={openSection === "my-children"}
// // //         isCollapsed={isCollapsed}
// // //         style={{ paddingTop: 8, paddingBottom: 12 }}
// // //       >
// // //         {loadingWards ? (
// // //           <div style={{ padding: "12px 16px", color: "#aaa", fontSize: 13 }}>
// // //             Loading children...
// // //           </div>
// // //         ) : wards.length === 0 ? (
// // //           <div style={{ padding: "16px", color: "#888", fontSize: 13 }}>
// // //             No children linked to your account
// // //           </div>
// // //         ) : (
// // //           wards.map((ward) => {
// // //             const isChildOpen = openChild === ward.id;

// // //             return (
// // //               <div key={ward.id}>
// // //                 {/* Child Header */}
// // //                 <div
// // //                   onClick={() => toggleChild(ward.id)}
// // //                   style={{
// // //                     display: "flex",
// // //                     alignItems: "center",
// // //                     padding: "10px 16px",
// // //                     cursor: "pointer",
// // //                     background: isChildOpen
// // //                       ? "rgba(46,125,50,0.08)"
// // //                       : "transparent",
// // //                     borderRadius: 6,
// // //                     margin: "4px 8px",
// // //                     transition: "all 0.2s",
// // //                   }}
// // //                 >
// // //                   {/* Avatar */}
// // //                   <div
// // //                     style={{
// // //                       width: 32,
// // //                       height: 32,
// // //                       borderRadius: "50%",
// // //                       background: "#a5d6a7",
// // //                       color: "#1b5e20",
// // //                       display: "flex",
// // //                       alignItems: "center",
// // //                       justifyContent: "center",
// // //                       fontWeight: "bold",
// // //                       fontSize: 14,
// // //                       marginRight: 12,
// // //                     }}
// // //                   >
// // //                     {ward.first_name?.[0]?.toUpperCase() || "?"}
// // //                   </div>

// // //                   {/* Name */}
// // //                   <div style={{ flex: 1 }}>
// // //                     <div style={{ fontWeight: 600, color: "#1b5e20" }}>
// // //                       {ward.first_name} {ward.last_name}
// // //                     </div>
// // //                     <div style={{ fontSize: 11, color: "#666" }}>
// // //                       {ward.admission_no || ward.code || "—"} •{" "}
// // //                       {ward.class_name || "N/A"}
// // //                     </div>
// // //                   </div>

// // //                   {!isCollapsed &&
// // //                     (isChildOpen ? (
// // //                       <FaChevronDown size={12} color="#2e7d32" />
// // //                     ) : (
// // //                       <FaChevronRight size={12} color="#757575" />
// // //                     ))}
// // //                 </div>

// // //                 {/* Child Links */}
// // //                 {isChildOpen && (
// // //                   <div style={{ paddingLeft: 44, paddingBottom: 8 }}>
// // //                     <Link
// // //                       to={`/parent/student/${ward.id}/attendance`}
// // //                       onClick={toggleMenu}
// // //                       style={subLinkStyle}
// // //                     >
// // //                       <FaClipboardCheck
// // //                         style={{ marginRight: 10, fontSize: 14 }}
// // //                       />
// // //                       Attendance
// // //                     </Link>

// // //                     <Link
// // //                       to={`/parent/student/${ward.id}/fees`}
// // //                       onClick={toggleMenu}
// // //                       style={subLinkStyle}
// // //                     >
// // //                       <FaMoneyBillAlt
// // //                         style={{ marginRight: 10, fontSize: 14 }}
// // //                       />
// // //                       Fees
// // //                     </Link>

// // //                     <Link
// // //                       to={`/parent/student/${ward.id}/reports`}
// // //                       onClick={toggleMenu}
// // //                       style={subLinkStyle}
// // //                     >
// // //                       <FaChartLine
// // //                         style={{ marginRight: 10, fontSize: 14 }}
// // //                       />
// // //                       Reports
// // //                     </Link>
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             );
// // //           })
// // //         )}
// // //       </SubMenu>
// // //     </div>
// // //   </>
// // // );

// // // const subLinkStyle = {
// // //   display: "flex",
// // //   alignItems: "center",
// // //   padding: "8px 12px",
// // //   color: "#424242",
// // //   textDecoration: "none",
// // //   borderRadius: 6,
// // //   transition: "all 0.2s",
// // // };






  

// // //   // ────────────────────────────────────────────────
// // //   // Render admin/teacher sidebar (original structure)
// // //   // ────────────────────────────────────────────────
// // //   const AdminLinks = [
// // //     { icon: FaTachometerAlt, label: 'Dashboard', path: '/admin/dashboard' },
// // //     {
// // //       icon: FaUsers,
// // //       label: 'Students',
// // //       children: [
// // //         { label: 'Register Student', path: '/admin/students/register' },
// // //         { label: 'All Students', path: '/admin/students' },
// // //       ],
// // //     },
// // //     { icon: FaTachometerAlt, label: 'Classes', path: '/admin/classes' },
// // //     {
// // //       icon: FaChalkboardTeacher,
// // //       label: 'Teachers',
// // //       path: '/admin/allteachers',
// // //     },
// // //     { icon: FaTachometerAlt, label: 'Parents', path: '/admin/parents' },
// // //     {
// // //       icon: FaClipboardCheck,
// // //       label: 'Attendance',
// // //       children: [
// // //         { label: 'Attendance', path: '/admin/adminattendance' },
// // //         { label: 'Attendance Reports', path: '/admin/attendance/reports' },
// // //       ],
// // //     },
// // //     {
// // //       icon: FaMoneyBillAlt,
// // //       label: 'Fees',
// // //       children: [
// // //         { label: 'Fee Records', path: '/admin/fees' },
// // //         { label: 'New Payment', path: '/admin/fees/new' },
// // //       ],
// // //     },
// // //     {
// // //       icon: FaChartLine,
// // //       label: 'Reports',
// // //       children: [
// // //         { label: 'Performance', path: '/admin/reports/performance' },
// // //         { label: 'Finance', path: '/admin/reports/finance' },
// // //       ],
// // //     },
// // //    {
// // //       icon: FaChalkboardTeacher,
// // //       label: 'Semester Management',
// // //       path : "/admin/semesters"
// // //     },
// // //     {
// // //       icon: FaBell,
// // //       label: 'Notifications',
// // //       children: [
// // //         { label: 'Create Notification', path: '/admin/AdminNotifications' },
// // //         { label: 'All', path: '/admin/notifications' },
// // //       ],
// // //     },
// // //     {
// // //       icon: FaBell,
// // //       label: 'User Registration',
// // //       path: '/admin/whitelist',
// // //     },
// // //   ];

// // //   const TeacherLinks = [
// // //     { icon: FaTachometerAlt, label: 'Dashboard', path: '/teacher/dashboard' },
// // //     { icon: FaChalkboardTeacher, label: 'My Classes', path: '/teacher/classes' },
// // //     { icon: FaClipboardCheck, label: 'Attendance', path: '/teacher/attendance' },
// // //     { icon: FaChartLine, label: 'Grades', path: '/teacher/grades' },
// // //     { icon: FaBell, label: 'Notifications', path: '/teacher/notifications' },
// // //   ];

// // //   const getLinks = (role) => {
// // //     switch (role) {
// // //       case 'admin':
// // //         return AdminLinks;
// // //       case 'teacher':
// // //         return TeacherLinks;
// // //       case 'parent':
// // //         return []; // handled separately
// // //       default:
// // //         return [];
// // //     }
// // //   };

// // //   const links = getLinks(userRole);

// // //   return (
// // //     <>
// // //       <Hamburger onClick={toggleMenu}>
// // //         <FaBars />
// // //       </Hamburger>

// // //       <SidebarContainer isCollapsed={isCollapsed} isMenuOpen={isMenuOpen}>
// // //         <CollapseButton onClick={() => setIsCollapsed(!isCollapsed)}>
// // //           {isCollapsed ? '>' : '<'}
// // //         </CollapseButton>

// // //         <LogoArea isCollapsed={isCollapsed}>
// // //           <h2>{isCollapsed ? 'SD' : 'School Dashboard'}</h2>
// // //         </LogoArea>

// // //         <nav>
// // //           {userRole === 'parent' ? (
// // //             renderParentSidebar()
// // //           ) : (
// // //             links.map((link) => (
// // //               <div key={link.label}>
// // //                 <NavItem
// // //                   as={link.path ? Link : 'div'}
// // //                   to={link.path || '#'}
// // //                   onClick={() =>
// // //                     link.children ? toggleDropdown(link.label) : toggleMenu()
// // //                   }
// // //                   isCollapsed={isCollapsed}
// // //                   isActive={isActive(link.path)}
// // //                 >
// // //                   <div style={{ display: 'flex', alignItems: 'center' }}>
// // //                     <link.icon />
// // //                     <span>{link.label}</span>
// // //                   </div>
// // //                   {!isCollapsed &&
// // //                     link.children &&
// // //                     (openDropdown === link.label ? (
// // //                       <FaChevronDown size={12} />
// // //                     ) : (
// // //                       <FaChevronRight size={12} />
// // //                     ))}
// // //                 </NavItem>

// // //                 {link.children && (
// // //                   <SubMenu
// // //                     isOpen={openDropdown === link.label}
// // //                     isCollapsed={isCollapsed}
// // //                   >
// // //                     {link.children.map((sub) => (
// // //                       <Link key={sub.path} to={sub.path} onClick={toggleMenu}>
// // //                         {sub.label}
// // //                       </Link>
// // //                     ))}
// // //                   </SubMenu>
// // //                 )}
// // //               </div>
// // //             ))
// // //           )}
// // //         </nav>
// // //       </SidebarContainer>

// // //       <Overlay isMenuOpen={isMenuOpen} onClick={toggleMenu} />
// // //     </>
// // //   );
// // // };

// // // export default Sidebar;




// // import React, { useState, useEffect, useRef } from 'react';
// // import { Link, useLocation } from 'react-router-dom';
// // import {
// //   FaTachometerAlt,
// //   FaClipboardCheck,
// //   FaMoneyBillAlt,
// //   FaBell,
// //   FaBars,
// //   FaChevronDown,
// //   FaChevronRight,
// //   FaUserFriends,
// //   FaUsers,
// //   FaChalkboardTeacher,
// //   FaChartLine,
// //   FaTimes,
// //   FaGraduationCap,
// //   FaShieldAlt,
// //   FaListAlt,
// //   FaUserPlus,
// //   FaCog,
// // } from 'react-icons/fa';
// // import api from '../../api/api';

// // import ThemeToggleButton from '../Global/ThemeToggleButton';


// // /* ─────────────────────────────────────────────────────────
// //    INJECT GLOBAL STYLES + GOOGLE FONTS
// // ───────────────────────────────────────────────────────── */
// // const GLOBAL_STYLE = `
// //   @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');

// //   :root {
// //     --sb-bg:        #0a1628;
// //     --sb-surface:   #0f2040;
// //     --sb-border:    rgba(255,255,255,0.07);
// //     --sb-primary:   #00e5a0;
// //     --sb-primary2:  #00c4ff;
// //     --sb-accent:    #ff6b6b;
// //     --sb-text:      #c8d8f0;
// //     --sb-muted:     #5e7a9e;
// //     --sb-hover:     rgba(0,229,160,0.06);
// //     --sb-active-bg: rgba(0,229,160,0.12);
// //     --sb-width:     270px;
// //     --sb-collapsed: 72px;
// //     --sb-radius:    14px;
// //     --sb-duration:  0.32s;
// //     --sb-ease:      cubic-bezier(.4,0,.2,1);
// //   }

// //   /* Sidebar scrollbar */
// //   .sb-scroll::-webkit-scrollbar { width: 3px; }
// //   .sb-scroll::-webkit-scrollbar-track { background: transparent; }
// //   .sb-scroll::-webkit-scrollbar-thumb { background: var(--sb-border); border-radius: 999px; }

// //   /* Keyframes */
// //   @keyframes sb-slide-in {
// //     from { opacity: 0; transform: translateX(-18px); }
// //     to   { opacity: 1; transform: translateX(0); }
// //   }
// //   @keyframes sb-fade-in {
// //     from { opacity: 0; transform: translateY(6px); }
// //     to   { opacity: 1; transform: translateY(0); }
// //   }
// //   @keyframes sb-pulse-dot {
// //     0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.4); }
// //     50%       { box-shadow: 0 0 0 6px rgba(0,229,160,0); }
// //   }
// //   @keyframes sb-shimmer {
// //     0%   { background-position: -200% center; }
// //     100% { background-position:  200% center; }
// //   }
// //   @keyframes sb-rotate {
// //     from { transform: rotate(0deg); }
// //     to   { transform: rotate(360deg); }
// //   }
// // `;

// // function injectStyles() {
// //   if (document.getElementById('sb-global-style')) return;
// //   const tag = document.createElement('style');
// //   tag.id = 'sb-global-style';
// //   tag.textContent = GLOBAL_STYLE;
// //   document.head.appendChild(tag);
// // }

// // /* ─────────────────────────────────────────────────────────
// //    ICON MAP — pretty gradient badge per category
// // ───────────────────────────────────────────────────────── */
// // const ICON_COLORS = {
// //   Dashboard:           'linear-gradient(135deg,#00e5a0,#00c4ff)',
// //   Students:            'linear-gradient(135deg,#667eea,#764ba2)',
// //   Classes:             'linear-gradient(135deg,#f7971e,#ffd200)',
// //   Teachers:            'linear-gradient(135deg,#43e97b,#38f9d7)',
// //   Parents:             'linear-gradient(135deg,#fa709a,#fee140)',
// //   Attendance:          'linear-gradient(135deg,#4facfe,#00f2fe)',
// //   Fees:                'linear-gradient(135deg,#43e97b,#38f9d7)',
// //   Reports:             'linear-gradient(135deg,#f093fb,#f5576c)',
// //   'Semester Management':'linear-gradient(135deg,#ffecd2,#fcb69f)',
// //   Notifications:       'linear-gradient(135deg,#ff9a9e,#fecfef)',
// //   'User Registration': 'linear-gradient(135deg,#a1c4fd,#c2e9fb)',
// //   'My Classes':        'linear-gradient(135deg,#43e97b,#38f9d7)',
// //   Grades:              'linear-gradient(135deg,#f093fb,#f5576c)',
// //   'My Children':       'linear-gradient(135deg,#fa709a,#fee140)',
// // };

// // function IconBadge({ icon: Icon, label, size = 17 }) {
// //   const grad = ICON_COLORS[label] || 'linear-gradient(135deg,#00e5a0,#00c4ff)';
// //   return (
// //     <span style={{
// //       display:'inline-flex', alignItems:'center', justifyContent:'center',
// //       width: 36, height: 36, borderRadius: 10, flexShrink: 0,
// //       background: grad,
// //       boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
// //     }}>
// //       <Icon size={size} color="#fff" />
// //     </span>
// //   );
// // }

// // /* ─────────────────────────────────────────────────────────
// //    ADMIN LINKS
// // ───────────────────────────────────────────────────────── */
// // const AdminLinks = [
// //   { icon: FaTachometerAlt, label: 'Dashboard',  path: '/admin/dashboard' },
// //   { icon: FaUsers,          label: 'Students',
// //     children: [
// //       { label: 'Register Student', path: '/admin/students/register', icon: FaUserPlus },
// //       { label: 'All Students',     path: '/admin/students',          icon: FaListAlt },
// //     ]},
// //   { icon: FaTachometerAlt,      label: 'Classes',    path: '/admin/classes' },
// //   { icon: FaChalkboardTeacher,  label: 'Teachers',   path: '/admin/allteachers' },
// //   { icon: FaTachometerAlt,      label: 'Parents',    path: '/admin/parents' },
// //   { icon: FaClipboardCheck,     label: 'Attendance',
// //     children: [
// //       { label: 'Attendance',        path: '/admin/adminattendance',      icon: FaClipboardCheck },
// //       { label: 'Attendance Reports',path: '/admin/attendance/reports',   icon: FaChartLine },
// //     ]},
// //   { icon: FaMoneyBillAlt, label: 'Fees',
// //     children: [
// //       { label: 'Fee Records',  path: '/admin/fees',     icon: FaListAlt  },
// //       { label: 'New Payment',  path: '/admin/fees/new', icon: FaUserPlus },
// //     ]},
// //   { icon: FaChartLine, label: 'Reports',
// //     children: [
// //       { label: 'Performance', path: '/admin/reports/performance', icon: FaChartLine },
// //       { label: 'Finance',     path: '/admin/reports/finance',     icon: FaMoneyBillAlt },
// //     ]},
// //   { icon: FaChalkboardTeacher, label: 'Semester Management', path: '/admin/semesters' },
// //   { icon: FaBell, label: 'Notifications',
// //     children: [
// //       { label: 'Create Notification', path: '/admin/AdminNotifications', icon: FaBell },
// //       { label: 'All',                 path: '/admin/notifications',      icon: FaListAlt },
// //     ]},
// //   { icon: FaShieldAlt, label: 'User Registration', path: '/admin/whitelist' },
// // ];

// // const TeacherLinks = [
// //   { icon: FaTachometerAlt,     label: 'Dashboard',    path: '/teacher/dashboard' },
// //   { icon: FaChalkboardTeacher, label: 'My Classes',   path: '/teacher/classes' },
// //   { icon: FaClipboardCheck,    label: 'Attendance',   path: '/teacher/attendance' },
// //   { icon: FaChartLine,         label: 'Grades',       path: '/teacher/grades' },
// //   { icon: FaBell,              label: 'Notifications',path: '/teacher/notifications' },
// // ];

// // const ParentGlobalLinks = [
// //   { icon: FaTachometerAlt, label: 'Dashboard',    path: '/parent/dashboard' },
// //   { icon: FaBell,          label: 'Notifications',path: '/parent/notifications' },
// // ];

// // /* ─────────────────────────────────────────────────────────
// //    MAIN COMPONENT
// // ───────────────────────────────────────────────────────── */
// // const Sidebar = ({ userRole = 'admin', isMenuOpen, toggleMenu }) => {
// //   useEffect(() => { injectStyles(); }, []);

// //   const location = useLocation();
// //   const [isCollapsed, setIsCollapsed]   = useState(false);
// //   const [openDropdown, setOpenDropdown] = useState(null);
// //   const [openSection,  setOpenSection]  = useState(null);
// //   const [openChild,    setOpenChild]    = useState(null);
// //   const [wards,        setWards]        = useState([]);
// //   const [loadingWards, setLoadingWards] = useState(true);
// //   const [isMobile, setIsMobile]         = useState(window.innerWidth <= 992);
// //   const sidebarRef = useRef(null);

// //   /* detect mobile */
// //   useEffect(() => {
// //     const onResize = () => setIsMobile(window.innerWidth <= 992);
// //     window.addEventListener('resize', onResize);
// //     return () => window.removeEventListener('resize', onResize);
// //   }, []);

// //   /* fetch wards */
// //   useEffect(() => {
// //     if (userRole === 'parent') {
// //       api.get('/api/parents/my-wards')
// //         .then(res => setWards(res.data || []))
// //         .catch(err => console.error('Failed to load children:', err))
// //         .finally(() => setLoadingWards(false));
// //     }
// //   }, [userRole]);

// //   const isActive = (path) => path && location.pathname === path;
// //   const effectiveCollapsed = isMobile ? false : isCollapsed;

// //   const toggleDropdown = (key) => setOpenDropdown(p => p === key ? null : key);
// //   const toggleSection  = (k)   => setOpenSection(p  => p === k ? null : k);
// //   const toggleChild    = (id)  => setOpenChild(p    => p === id ? null : id);

// //   const handleNavClick = () => { if (isMobile && toggleMenu) toggleMenu(); };

// //   /* ── sidebar width pushes content ── */
// //   useEffect(() => {
// //     const main = document.getElementById('main-content') || document.querySelector('main') || document.querySelector('.main-content');
// //     if (!main) return;
// //     if (isMobile) {
// //       main.style.marginLeft = '0';
// //       return;
// //     }
// //     main.style.transition = `margin-left var(--sb-duration) var(--sb-ease)`;
// //     main.style.marginLeft  = effectiveCollapsed ? 'var(--sb-collapsed)' : 'var(--sb-width)';
// //   }, [effectiveCollapsed, isMobile]);

// //   /* ────────────────────────────
// //      SHARED NAV ITEM
// //   ──────────────────────────── */
// //   const NavItem = ({ link, depth = 0 }) => {
// //     const active  = isActive(link.path);
// //     const hasKids = !!link.children;
// //     const open    = openDropdown === link.label;

// //     return (
// //       <div style={{ animation: 'sb-slide-in 0.3s var(--sb-ease) both' }}>
// //         <NavButton
// //           as={!hasKids && link.path ? Link : 'div'}
// //           to={!hasKids && link.path ? link.path : undefined}
// //           onClick={() => { hasKids ? toggleDropdown(link.label) : handleNavClick(); }}
// //           $active={active}
// //           $collapsed={effectiveCollapsed}
// //           title={effectiveCollapsed ? link.label : undefined}
// //         >
// //           <div style={{ display:'flex', alignItems:'center', gap: 12, flex:1, minWidth:0 }}>
// //             <IconBadge icon={link.icon} label={link.label} />
// //             {!effectiveCollapsed && (
// //               <span style={{
// //                 fontFamily: "'Sora', sans-serif",
// //                 fontWeight: active ? 600 : 500,
// //                 fontSize: 13.5,
// //                 color: active ? 'var(--sb-primary)' : 'var(--sb-text)',
// //                 whiteSpace: 'nowrap',
// //                 overflow: 'hidden',
// //                 textOverflow: 'ellipsis',
// //                 transition: 'color 0.2s',
// //               }}>{link.label}</span>
// //             )}
// //           </div>
// //           {!effectiveCollapsed && hasKids && (
// //             <ChevronIcon $open={open} />
// //           )}
// //           {active && <ActiveDot />}
// //         </NavButton>

// //         {hasKids && (
// //           <DropDownPanel $open={open} $collapsed={effectiveCollapsed}>
// //             {link.children.map((sub) => (
// //               <SubLink
// //                 key={sub.path}
// //                 to={sub.path}
// //                 onClick={handleNavClick}
// //                 $active={isActive(sub.path)}
// //               >
// //                 {sub.icon && <sub.icon size={13} style={{ flexShrink:0 }} />}
// //                 <span>{sub.label}</span>
// //                 {isActive(sub.path) && <ActiveDot />}
// //               </SubLink>
// //             ))}
// //           </DropDownPanel>
// //         )}
// //       </div>
// //     );
// //   };

// //   /* ────────────────────────────
// //      PARENT SIDEBAR
// //   ──────────────────────────── */
// //   const renderParentSidebar = () => (
// //     <>
// //       {ParentGlobalLinks.map(link => <NavItem key={link.label} link={link} />)}

// //       {/* My Children */}
// //       <div>
// //         <NavButton
// //           as="div"
// //           onClick={() => toggleSection('my-children')}
// //           $active={false}
// //           $collapsed={effectiveCollapsed}
// //         >
// //           <div style={{ display:'flex', alignItems:'center', gap:12, flex:1 }}>
// //             <IconBadge icon={FaUserFriends} label="My Children" />
// //             {!effectiveCollapsed && (
// //               <span style={{ fontFamily:"'Sora',sans-serif", fontWeight:500, fontSize:13.5, color:'var(--sb-text)' }}>
// //                 My Children
// //               </span>
// //             )}
// //           </div>
// //           {!effectiveCollapsed && <ChevronIcon $open={openSection === 'my-children'} />}
// //         </NavButton>

// //         <DropDownPanel $open={openSection === 'my-children'} $collapsed={effectiveCollapsed}>
// //           {loadingWards ? (
// //             <div style={{ padding:'14px 16px', display:'flex', alignItems:'center', gap:8 }}>
// //               <div style={{ width:16, height:16, borderRadius:'50%', border:'2px solid var(--sb-primary)', borderTopColor:'transparent', animation:'sb-rotate 0.7s linear infinite' }} />
// //               <span style={{ color:'var(--sb-muted)', fontSize:12, fontFamily:"'Sora',sans-serif" }}>Loading…</span>
// //             </div>
// //           ) : wards.length === 0 ? (
// //             <div style={{ padding:'16px', color:'var(--sb-muted)', fontSize:12, fontFamily:"'Sora',sans-serif", textAlign:'center' }}>
// //               No children linked yet
// //             </div>
// //           ) : wards.map(ward => {
// //             const childOpen = openChild === ward.id;
// //             const initials  = `${ward.first_name?.[0] || '?'}`.toUpperCase();
// //             return (
// //               <div key={ward.id}>
// //                 <ChildRow onClick={() => toggleChild(ward.id)} $open={childOpen}>
// //                   <Avatar>{initials}</Avatar>
// //                   <div style={{ flex:1, minWidth:0 }}>
// //                     <div style={{ fontWeight:600, fontSize:13, color:'var(--sb-text)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
// //                       {ward.first_name} {ward.last_name}
// //                     </div>
// //                     <div style={{ fontSize:11, color:'var(--sb-muted)', marginTop:1 }}>
// //                       {ward.admission_no || ward.code || '—'} · {ward.class_name || 'N/A'}
// //                     </div>
// //                   </div>
// //                   <ChevronIcon $open={childOpen} size={10} />
// //                 </ChildRow>

// //                 {childOpen && (
// //                   <div style={{ paddingLeft:16, paddingBottom:6, animation:'sb-fade-in 0.2s var(--sb-ease)' }}>
// //                     {[
// //                       { to:`/parent/student/${ward.id}/attendance`, icon:FaClipboardCheck, label:'Attendance', color:'#4facfe' },
// //                       { to:`/parent/student/${ward.id}/fees`,       icon:FaMoneyBillAlt,   label:'Fees',       color:'#43e97b' },
// //                       { to:`/parent/student/${ward.id}/reports`,    icon:FaChartLine,      label:'Reports',    color:'#f093fb' },
// //                     ].map(item => (
// //                       <SubLink key={item.to} to={item.to} onClick={handleNavClick} $active={isActive(item.to)}>
// //                         <item.icon size={13} color={item.color} style={{ flexShrink:0 }} />
// //                         <span>{item.label}</span>
// //                         {isActive(item.to) && <ActiveDot />}
// //                       </SubLink>
// //                     ))}
// //                   </div>
// //                 )}
// //               </div>
// //             );
// //           })}
// //         </DropDownPanel>
// //       </div>
// //     </>
// //   );

// //   /* ────────────────────────────
// //      ROLE LINKS
// //   ──────────────────────────── */
// //   const links = userRole === 'admin' ? AdminLinks : userRole === 'teacher' ? TeacherLinks : [];

// //   /* ────────────────────────────
// //      LAYOUT
// //   ──────────────────────────── */
// //   const sidebarVisible = isMobile ? isMenuOpen : true;

// //   return (
// //     <>
// //       {/* Hamburger */}
// //       <button
// //         onClick={toggleMenu}
// //         aria-label="Toggle menu"
// //         style={{
// //           position:'fixed', top:14, left: isMobile ? 14 : (effectiveCollapsed ? 82 : 278),
// //           zIndex:1100,
// //           background: isMobile ? 'var(--sb-surface)' : 'transparent',
// //           border: isMobile ? '1px solid var(--sb-border)' : 'none',
// //           borderRadius: isMobile ? 10 : 0,
// //           color:'var(--sb-text)', cursor:'pointer', padding:'8px 10px',
// //           display:'flex', alignItems:'center', justifyContent:'center',
// //           transition:`left var(--sb-duration) var(--sb-ease)`,
// //           backdropFilter: isMobile ? 'blur(12px)' : 'none',
// //         }}
// //       >
// //         {isMobile && isMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
// //       </button>

// //       {/* Overlay (mobile) */}
// //       {isMobile && (
// //         <div
// //           onClick={toggleMenu}
// //           style={{
// //             position:'fixed', inset:0, zIndex:1000,
// //             background:'rgba(0,0,0,0.65)',
// //             backdropFilter:'blur(3px)',
// //             opacity: isMenuOpen ? 1 : 0,
// //             pointerEvents: isMenuOpen ? 'all' : 'none',
// //             transition:'opacity 0.3s ease',
// //           }}
// //         />
// //       )}

      


// // {/* Footer */}
// // <div style={{
// //   borderTop: '1px solid var(--sb-border)',
// //   padding: '12px 10px',
// //   flexShrink: 0,
// //   display: 'flex',
// //   flexDirection: 'column',
// //   gap: 8,
// // }}>
// //   {/* Theme toggle row */}
// //   <div style={{
// //     display: 'flex',
// //     alignItems: 'center',
// //     justifyContent: effectiveCollapsed ? 'center' : 'space-between',
// //     padding: effectiveCollapsed ? '6px 0' : '8px 10px',
// //     borderRadius: 10,
// //     background: 'rgba(255,255,255,0.03)',
// //     border: '1px solid var(--sb-border)',
// //   }}>
// //     {!effectiveCollapsed && (
// //       <span style={{
// //         fontFamily: "'JetBrains Mono', monospace",
// //         fontSize: 10,
// //         color: 'var(--sb-muted)',
// //         textTransform: 'uppercase',
// //         letterSpacing: '0.08em',
// //         fontWeight: 600,
// //       }}>
// //         Theme
// //       </span>
// //     )}
// //     <ThemeToggleButton />
// //   </div>

// //   {/* Account row */}
// //   {!effectiveCollapsed && (
// //     <div style={{
// //       display: 'flex', alignItems: 'center', gap: 10,
// //       padding: '8px 10px',
// //       borderRadius: 10,
// //       background: 'rgba(255,255,255,0.03)',
// //       border: '1px solid var(--sb-border)',
// //     }}>
// //       <div style={{
// //         width: 32, height: 32, borderRadius: '50%',
// //         background: 'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
// //         display: 'flex', alignItems: 'center', justifyContent: 'center',
// //         flexShrink: 0,
// //       }}>
// //         <FaGraduationCap size={15} color="#0a1628" />
// //       </div>
// //       <div style={{ flex: 1, minWidth: 0 }}>
// //         <div style={{
// //           fontFamily: "'Sora',sans-serif", fontWeight: 600,
// //           fontSize: 12, color: 'var(--sb-text)',
// //           whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
// //         }}>
// //           My Account
// //         </div>
// //         <div style={{ fontSize: 10, color: 'var(--sb-muted)', marginTop: 1 }}>
// //           Manage settings
// //         </div>
// //       </div>
// //       <FaCog size={14} color="var(--sb-muted)" style={{ flexShrink: 0, cursor: 'pointer' }} />
// //     </div>
// //   )}
// // </div>

// // export default Sidebar;


// //       {/* SIDEBAR */}
// //       <aside
// //         ref={sidebarRef}
// //         className="sb-scroll"
// //         style={{
// //           position:'fixed', top:0, left:0, height:'100vh', zIndex:1050,
// //           width: isMobile ? 270 : (effectiveCollapsed ? 'var(--sb-collapsed)' : 'var(--sb-width)'),
// //           background:'var(--sb-bg)',
// //           borderRight:'1px solid var(--sb-border)',
// //           display:'flex', flexDirection:'column',
// //           overflowY:'auto', overflowX:'hidden',
// //           transform: isMobile
// //             ? (isMenuOpen ? 'translateX(0)' : 'translateX(-100%)')
// //             : 'translateX(0)',
// //           transition:`width var(--sb-duration) var(--sb-ease), transform var(--sb-duration) var(--sb-ease)`,
// //           boxShadow: '4px 0 40px rgba(0,0,0,0.4)',
// //         }}
// //       >

// //         {/* Glowing top bar */}
// //         <div style={{
// //           height:3, width:'100%', flexShrink:0,
// //           background:'linear-gradient(90deg, var(--sb-primary), var(--sb-primary2), var(--sb-accent))',
// //           backgroundSize:'200% 100%',
// //           animation:'sb-shimmer 3s linear infinite',
// //         }} />

// //         {/* Logo */}
// //         <div style={{
// //           padding: effectiveCollapsed ? '20px 0' : '22px 20px 18px',
// //           display:'flex', alignItems:'center', gap:12,
// //           justifyContent: effectiveCollapsed ? 'center' : 'flex-start',
// //           borderBottom:'1px solid var(--sb-border)',
// //           flexShrink:0,
// //         }}>
// //           <div style={{
// //             width:40, height:40, borderRadius:12, flexShrink:0,
// //             background:'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
// //             display:'flex', alignItems:'center', justifyContent:'center',
// //             boxShadow:'0 4px 20px rgba(0,229,160,0.35)',
// //           }}>
// //             <FaGraduationCap size={20} color="#0a1628" />
// //           </div>
// //           {!effectiveCollapsed && (
// //             <div style={{ overflow:'hidden' }}>
// //               <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:'#fff', whiteSpace:'nowrap' }}>
// //                 School Dashboard
// //               </div>
// //               <div style={{ fontSize:10, color:'var(--sb-muted)', fontFamily:"'JetBrains Mono',monospace", letterSpacing:'0.08em', textTransform:'uppercase', marginTop:2 }}>
// //                 {userRole} portal
// //               </div>
// //             </div>
// //           )}
// //         </div>

// //         {/* Desktop collapse toggle */}
// //         {!isMobile && (
// //           <button
// //             onClick={() => setIsCollapsed(p => !p)}
// //             title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
// //             style={{
// //               position:'absolute', top:76, right:-14,
// //               width:28, height:28, borderRadius:'50%',
// //               background:'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
// //               border:'2px solid var(--sb-bg)',
// //               color:'#0a1628', cursor:'pointer', zIndex:1200,
// //               display:'flex', alignItems:'center', justifyContent:'center',
// //               boxShadow:'0 2px 12px rgba(0,229,160,0.4)',
// //               transition:'transform 0.3s var(--sb-ease)',
// //               transform: isCollapsed ? 'rotate(0deg)' : 'rotate(180deg)',
// //             }}
// //           >
// //             <FaChevronRight size={11} />
// //           </button>
// //         )}

// //         {/* Role badge */}
// //         {!effectiveCollapsed && (
// //           <div style={{
// //             margin:'14px 16px 4px',
// //             padding:'4px 10px',
// //             borderRadius:6,
// //             background:'var(--sb-active-bg)',
// //             border:'1px solid rgba(0,229,160,0.15)',
// //             display:'inline-flex', alignItems:'center', gap:6, alignSelf:'flex-start',
// //           }}>
// //             <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--sb-primary)', animation:'sb-pulse-dot 2s infinite' }} />
// //             <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'var(--sb-primary)', textTransform:'uppercase', letterSpacing:'0.1em', fontWeight:600 }}>
// //               {userRole}
// //             </span>
// //           </div>
// //         )}

// //         {/* Nav */}
// //         <nav style={{ flex:1, padding:'10px 8px 16px', display:'flex', flexDirection:'column', gap:2 }}>
// //           {userRole === 'parent'
// //             ? renderParentSidebar()
// //             : links.map(link => <NavItem key={link.label} link={link} />)
// //           }
// //         </nav>

// //         {/* Footer */}
// //         {!effectiveCollapsed && (
// //           <div style={{
// //             borderTop:'1px solid var(--sb-border)',
// //             padding:'14px 16px',
// //             display:'flex', alignItems:'center', gap:10,
// //             flexShrink:0,
// //           }}>
// //             <div style={{
// //               width:34, height:34, borderRadius:'50%',
// //               background:'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
// //               display:'flex', alignItems:'center', justifyContent:'center',
// //               flexShrink:0,
// //             }}>
// //               <FaGraduationCap size={16} color="#0a1628" />
// //             </div>
// //             <div style={{ flex:1, minWidth:0 }}>
// //               <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:600, fontSize:12.5, color:'var(--sb-text)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
// //                 My Account
// //               </div>
// //               <div style={{ fontSize:11, color:'var(--sb-muted)', marginTop:1 }}>
// //                 Manage settings
// //               </div>
// //             </div>
// //             <FaCog size={15} color="var(--sb-muted)" style={{ flexShrink:0, cursor:'pointer' }} />
// //           </div>
// //         )}
// //       </aside>
// //     </>
// //   );
// // };

// // /* ─────────────────────────────────────────────────────────
// //    INLINE STYLED HELPERS (plain CSS-in-JS objects / React)
// // ───────────────────────────────────────────────────────── */

// // function NavButton({ as: Tag = 'div', to, onClick, $active, $collapsed, title, children, style }) {
// //   const base = {
// //     display:'flex', alignItems:'center', justifyContent:'space-between',
// //     padding: $collapsed ? '8px 18px' : '8px 12px',
// //     borderRadius:12,
// //     cursor:'pointer',
// //     textDecoration:'none',
// //     border:'none',
// //     background: $active ? 'var(--sb-active-bg)' : 'transparent',
// //     outline:'none',
// //     position:'relative',
// //     transition:'background 0.2s, transform 0.15s',
// //     userSelect:'none',
// //     WebkitTapHighlightColor:'transparent',
// //     ...style,
// //   };

// //   const props = { style:base, onClick, title };
// //   if (to) props.to = to;

// //   return (
// //     <Tag
// //       {...props}
// //       onMouseEnter={e => { e.currentTarget.style.background = $active ? 'var(--sb-active-bg)' : 'var(--sb-hover)'; e.currentTarget.style.transform = 'translateX(2px)'; }}
// //       onMouseLeave={e => { e.currentTarget.style.background = $active ? 'var(--sb-active-bg)' : 'transparent'; e.currentTarget.style.transform = 'translateX(0)'; }}
// //       onMouseDown={e => { e.currentTarget.style.transform = 'scale(0.97)'; }}
// //       onMouseUp={e => { e.currentTarget.style.transform = 'translateX(2px)'; }}
// //     >
// //       {children}
// //     </Tag>
// //   );
// // }

// // function DropDownPanel({ $open, $collapsed, children }) {
// //   return (
// //     <div style={{
// //       overflow:'hidden',
// //       maxHeight: $open ? 600 : 0,
// //       opacity: $open ? 1 : 0,
// //       transition:'max-height 0.35s var(--sb-ease), opacity 0.25s ease',
// //       paddingLeft: $collapsed ? 4 : 12,
// //       borderLeft: $open ? '1px solid rgba(0,229,160,0.15)' : '1px solid transparent',
// //       marginLeft: $collapsed ? 0 : 24,
// //       marginTop: $open ? 2 : 0,
// //       marginBottom: $open ? 4 : 0,
// //     }}>
// //       {children}
// //     </div>
// //   );
// // }

// // function SubLink({ to, onClick, $active, children }) {
// //   return (
// //     <Link
// //       to={to}
// //       onClick={onClick}
// //       style={{
// //         display:'flex', alignItems:'center', gap:9,
// //         padding:'8px 12px',
// //         borderRadius:9,
// //         fontSize:12.5,
// //         fontFamily:"'Sora',sans-serif",
// //         fontWeight: $active ? 600 : 400,
// //         color: $active ? 'var(--sb-primary)' : 'var(--sb-muted)',
// //         textDecoration:'none',
// //         background: $active ? 'var(--sb-active-bg)' : 'transparent',
// //         transition:'all 0.2s',
// //         position:'relative',
// //         WebkitTapHighlightColor:'transparent',
// //       }}
// //       onMouseEnter={e => { if (!$active) { e.currentTarget.style.color = 'var(--sb-text)'; e.currentTarget.style.background = 'var(--sb-hover)'; }}}
// //       onMouseLeave={e => { if (!$active) { e.currentTarget.style.color = 'var(--sb-muted)'; e.currentTarget.style.background = 'transparent'; }}}
// //     >
// //       {children}
// //     </Link>
// //   );
// // }

// // function ChevronIcon({ $open, size = 11 }) {
// //   return (
// //     <span style={{
// //       display:'inline-flex', alignItems:'center', justifyContent:'center',
// //       width:20, height:20, borderRadius:6,
// //       background:'rgba(255,255,255,0.04)',
// //       transition:'transform 0.3s var(--sb-ease)',
// //       transform: $open ? 'rotate(90deg)' : 'rotate(0deg)',
// //       flexShrink:0,
// //     }}>
// //       <FaChevronRight size={size} color="var(--sb-muted)" />
// //     </span>
// //   );
// // }

// // function Avatar({ children }) {
// //   return (
// //     <div style={{
// //       width:34, height:34, borderRadius:'50%', flexShrink:0,
// //       background:'linear-gradient(135deg,#00e5a0,#00c4ff)',
// //       color:'#0a1628', fontWeight:700, fontSize:14,
// //       fontFamily:"'Sora',sans-serif",
// //       display:'flex', alignItems:'center', justifyContent:'center',
// //       boxShadow:'0 2px 8px rgba(0,229,160,0.3)',
// //     }}>
// //       {children}
// //     </div>
// //   );
// // }

// // function ChildRow({ onClick, $open, children }) {
// //   return (
// //     <div
// //       onClick={onClick}
// //       style={{
// //         display:'flex', alignItems:'center', gap:10,
// //         padding:'9px 12px',
// //         borderRadius:10,
// //         cursor:'pointer',
// //         background: $open ? 'rgba(0,229,160,0.08)' : 'transparent',
// //         margin:'2px 0',
// //         transition:'all 0.2s',
// //         WebkitTapHighlightColor:'transparent',
// //       }}
// //       onMouseEnter={e => { if (!$open) e.currentTarget.style.background = 'var(--sb-hover)'; }}
// //       onMouseLeave={e => { if (!$open) e.currentTarget.style.background = 'transparent'; }}
// //     >
// //       {children}
// //     </div>
// //   );
// // }

// // function ActiveDot() {
// //   return (
// //     <span style={{
// //       position:'absolute', right:10, top:'50%', transform:'translateY(-50%)',
// //       width:6, height:6, borderRadius:'50%',
// //       background:'var(--sb-primary)',
// //       animation:'sb-pulse-dot 2s infinite',
// //     }} />
// //   );
// // }



// // // ADD this import at the top of your existing Sidebar.jsx

// // // REPLACE the Footer section (the last block before </aside>) with this:

// // {/* Footer */}
// // <div style={{
// //   borderTop: '1px solid var(--sb-border)',
// //   padding: '12px 10px',
// //   flexShrink: 0,
// //   display: 'flex',
// //   flexDirection: 'column',
// //   gap: 8,
// // }}>
// //   {/* Theme toggle row */}
// //   <div style={{
// //     display: 'flex',
// //     alignItems: 'center',
// //     justifyContent: effectiveCollapsed ? 'center' : 'space-between',
// //     padding: effectiveCollapsed ? '6px 0' : '8px 10px',
// //     borderRadius: 10,
// //     background: 'rgba(255,255,255,0.03)',
// //     border: '1px solid var(--sb-border)',
// //   }}>
// //     {!effectiveCollapsed && (
// //       <span style={{
// //         fontFamily: "'JetBrains Mono', monospace",
// //         fontSize: 10,
// //         color: 'var(--sb-muted)',
// //         textTransform: 'uppercase',
// //         letterSpacing: '0.08em',
// //         fontWeight: 600,
// //       }}>
// //         Theme
// //       </span>
// //     )}
// //     <ThemeToggleButton />
// //   </div>

// //   {/* Account row */}
// //   {!effectiveCollapsed && (
// //     <div style={{
// //       display: 'flex', alignItems: 'center', gap: 10,
// //       padding: '8px 10px',
// //       borderRadius: 10,
// //       background: 'rgba(255,255,255,0.03)',
// //       border: '1px solid var(--sb-border)',
// //     }}>
// //       <div style={{
// //         width: 32, height: 32, borderRadius: '50%',
// //         background: 'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
// //         display: 'flex', alignItems: 'center', justifyContent: 'center',
// //         flexShrink: 0,
// //       }}>
// //         <FaGraduationCap size={15} color="#0a1628" />
// //       </div>
// //       <div style={{ flex: 1, minWidth: 0 }}>
// //         <div style={{
// //           fontFamily: "'Sora',sans-serif", fontWeight: 600,
// //           fontSize: 12, color: 'var(--sb-text)',
// //           whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
// //         }}>
// //           My Account
// //         </div>
// //         <div style={{ fontSize: 10, color: 'var(--sb-muted)', marginTop: 1 }}>
// //           Manage settings
// //         </div>
// //       </div>
// //       <FaCog size={14} color="var(--sb-muted)" style={{ flexShrink: 0, cursor: 'pointer' }} />
// //     </div>
// //   )}
// // </div>

// // export default Sidebar;


// // src/components/Layout/Sidebar.jsx
// // ONLY the changes from your current version — replace the top of the component

// import React, { useState, useEffect, useRef } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import {
//   FaTachometerAlt, FaClipboardCheck, FaMoneyBillAlt, FaBell,
//   FaBars, FaChevronRight, FaUserFriends, FaUsers,
//   FaChalkboardTeacher, FaChartLine, FaTimes, FaGraduationCap,
//   FaShieldAlt, FaListAlt, FaUserPlus, FaCog,
// } from 'react-icons/fa';
// import ThemeToggleButton from '../Global/ThemeToggleButton';
// import api from '../../api/api';

// // ── (keep GLOBAL_STYLE, injectStyles, ICON_COLORS, IconBadge,
// //     AdminLinks, TeacherLinks, ParentGlobalLinks exactly as before) ──


// /* ─────────────────────────────────────────────────────────
//    INJECT GLOBAL STYLES + GOOGLE FONTS
// ───────────────────────────────────────────────────────── */
// const GLOBAL_STYLE = `
//   @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');

//   :root {
//     --sb-bg:        #0a1628;
//     --sb-surface:   #0f2040;
//     --sb-border:    rgba(255,255,255,0.07);
//     --sb-primary:   #00e5a0;
//     --sb-primary2:  #00c4ff;
//     --sb-accent:    #ff6b6b;
//     --sb-text:      #c8d8f0;
//     --sb-muted:     #5e7a9e;
//     --sb-hover:     rgba(0,229,160,0.06);
//     --sb-active-bg: rgba(0,229,160,0.12);
//     --sb-width:     270px;
//     --sb-collapsed: 72px;
//     --sb-radius:    14px;
//     --sb-duration:  0.32s;
//     --sb-ease:      cubic-bezier(.4,0,.2,1);
//   }

//   /* Sidebar scrollbar */
//   .sb-scroll::-webkit-scrollbar { width: 3px; }
//   .sb-scroll::-webkit-scrollbar-track { background: transparent; }
//   .sb-scroll::-webkit-scrollbar-thumb { background: var(--sb-border); border-radius: 999px; }

//   /* Keyframes */
//   @keyframes sb-slide-in {
//     from { opacity: 0; transform: translateX(-18px); }
//     to   { opacity: 1; transform: translateX(0); }
//   }
//   @keyframes sb-fade-in {
//     from { opacity: 0; transform: translateY(6px); }
//     to   { opacity: 1; transform: translateY(0); }
//   }
//   @keyframes sb-pulse-dot {
//     0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.4); }
//     50%       { box-shadow: 0 0 0 6px rgba(0,229,160,0); }
//   }
//   @keyframes sb-shimmer {
//     0%   { background-position: -200% center; }
//     100% { background-position:  200% center; }
//   }
//   @keyframes sb-rotate {
//     from { transform: rotate(0deg); }
//     to   { transform: rotate(360deg); }
//   }
// `;

// function injectStyles() {
//   if (document.getElementById('sb-global-style')) return;
//   const tag = document.createElement('style');
//   tag.id = 'sb-global-style';
//   tag.textContent = GLOBAL_STYLE;
//   document.head.appendChild(tag);
// }

// /* ─────────────────────────────────────────────────────────
//    ICON MAP — pretty gradient badge per category
// ───────────────────────────────────────────────────────── */
// const ICON_COLORS = {
//   Dashboard:           'linear-gradient(135deg,#00e5a0,#00c4ff)',
//   Students:            'linear-gradient(135deg,#667eea,#764ba2)',
//   Classes:             'linear-gradient(135deg,#f7971e,#ffd200)',
//   Teachers:            'linear-gradient(135deg,#43e97b,#38f9d7)',
//   Parents:             'linear-gradient(135deg,#fa709a,#fee140)',
//   Attendance:          'linear-gradient(135deg,#4facfe,#00f2fe)',
//   Fees:                'linear-gradient(135deg,#43e97b,#38f9d7)',
//   Reports:             'linear-gradient(135deg,#f093fb,#f5576c)',
//   'Semester Management':'linear-gradient(135deg,#ffecd2,#fcb69f)',
//   Notifications:       'linear-gradient(135deg,#ff9a9e,#fecfef)',
//   'User Registration': 'linear-gradient(135deg,#a1c4fd,#c2e9fb)',
//   'My Classes':        'linear-gradient(135deg,#43e97b,#38f9d7)',
//   Grades:              'linear-gradient(135deg,#f093fb,#f5576c)',
//   'My Children':       'linear-gradient(135deg,#fa709a,#fee140)',
// };

// function IconBadge({ icon: Icon, label, size = 17 }) {
//   const grad = ICON_COLORS[label] || 'linear-gradient(135deg,#00e5a0,#00c4ff)';
//   return (
//     <span style={{
//       display:'inline-flex', alignItems:'center', justifyContent:'center',
//       width: 36, height: 36, borderRadius: 10, flexShrink: 0,
//       background: grad,
//       boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
//     }}>
//       <Icon size={size} color="#fff" />
//     </span>
//   );
// }

// /* ─────────────────────────────────────────────────────────
//    ADMIN LINKS
// ───────────────────────────────────────────────────────── */
// const AdminLinks = [
//   { icon: FaTachometerAlt, label: 'Dashboard',  path: '/admin/dashboard' },
//   { icon: FaUsers,          label: 'Students',
//     children: [
//       { label: 'Register Student', path: '/admin/students/register', icon: FaUserPlus },
//       { label: 'All Students',     path: '/admin/students',          icon: FaListAlt },
//     ]},
//   { icon: FaTachometerAlt,      label: 'Classes',    path: '/admin/classes' },
//   { icon: FaChalkboardTeacher,  label: 'Teachers',   path: '/admin/allteachers' },
//   { icon: FaTachometerAlt,      label: 'Parents',    path: '/admin/parents' },
//   { icon: FaClipboardCheck,     label: 'Attendance',
//     children: [
//       { label: 'Attendance',        path: '/admin/adminattendance',      icon: FaClipboardCheck },
//       { label: 'Attendance Reports',path: '/admin/attendance/reports',   icon: FaChartLine },
//     ]},
//   { icon: FaMoneyBillAlt, label: 'Fees',
//     children: [
//       { label: 'Fee Records',  path: '/admin/fees',     icon: FaListAlt  },
//       { label: 'New Payment',  path: '/admin/fees/new', icon: FaUserPlus },
//     ]},
//   { icon: FaChartLine, label: 'Reports',
//     children: [
//       { label: 'Performance', path: '/admin/reports/performance', icon: FaChartLine },
//       { label: 'Finance',     path: '/admin/reports/finance',     icon: FaMoneyBillAlt },
//     ]},
//   { icon: FaChalkboardTeacher, label: 'Semester Management', path: '/admin/semesters' },
//   { icon: FaBell, label: 'Notifications',
//     children: [
//       { label: 'Create Notification', path: '/admin/AdminNotifications', icon: FaBell },
//       { label: 'All',                 path: '/admin/notifications',      icon: FaListAlt },
//     ]},
//   { icon: FaShieldAlt, label: 'User Registration', path: '/admin/whitelist' },
// ];

// const TeacherLinks = [
//   { icon: FaTachometerAlt,     label: 'Dashboard',    path: '/teacher/dashboard' },
//   { icon: FaChalkboardTeacher, label: 'My Classes',   path: '/teacher/classes' },
//   { icon: FaClipboardCheck,    label: 'Attendance',   path: '/teacher/attendance' },
//   { icon: FaChartLine,         label: 'Grades',       path: '/teacher/grades' },
//   { icon: FaBell,              label: 'Notifications',path: '/teacher/notifications' },
// ];

// const ParentGlobalLinks = [
//   { icon: FaTachometerAlt, label: 'Dashboard',    path: '/parent/dashboard' },
//   { icon: FaBell,          label: 'Notifications',path: '/parent/notifications' },
// ];


// const Sidebar = ({
//   userRole = 'admin',
//   isMenuOpen,
//   toggleMenu,
//   isCollapsed,        // ← now a PROP (lifted to layout)
//   setIsCollapsed,     // ← now a PROP (lifted to layout)
// }) => {
//   useEffect(() => { injectStyles(); }, []);

//   const location = useLocation();
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [openSection,  setOpenSection]  = useState(null);
//   const [openChild,    setOpenChild]    = useState(null);
//   const [wards,        setWards]        = useState([]);
//   const [loadingWards, setLoadingWards] = useState(true);
//   const [isMobile,     setIsMobile]     = useState(window.innerWidth <= 992);
//   const sidebarRef = useRef(null);

//   useEffect(() => {
//     const onResize = () => setIsMobile(window.innerWidth <= 992);
//     window.addEventListener('resize', onResize);
//     return () => window.removeEventListener('resize', onResize);
//   }, []);

//   useEffect(() => {
//     if (userRole === 'parent') {
//       api.get('/api/parents/my-wards')
//         .then(res => setWards(res.data || []))
//         .catch(err => console.error('Failed to load children:', err))
//         .finally(() => setLoadingWards(false));
//     }
//   }, [userRole]);

//   const isActive = (path) => path && location.pathname === path;
//   const effectiveCollapsed = isMobile ? false : isCollapsed;

//   const toggleDropdown = (key) => setOpenDropdown(p => p === key ? null : key);
//   const toggleSection  = (k)   => setOpenSection(p  => p === k ? null : k);
//   const toggleChild    = (id)  => setOpenChild(p    => p === id ? null : id);
//   const handleNavClick = () => { if (isMobile && toggleMenu) toggleMenu(); };

//   // ── Remove the useEffect that manually set margin-left on #main-content ──
//   // The layout shell (MainColumn) handles that via the className now.

//   /* ── NavItem, renderParentSidebar — keep exactly as before ── */

//   const links = userRole === 'admin' ? AdminLinks : userRole === 'teacher' ? TeacherLinks : [];

//   return (
//     <>
//       {/* Hamburger — mobile only */}
//       <button
//         onClick={toggleMenu}
//         aria-label="Toggle menu"
//         style={{
//           position: 'fixed',
//           top: 13,
//           left: 14,
//           zIndex: 1100,
//           background: 'var(--sb-surface)',
//           border: '1px solid var(--sb-border)',
//           borderRadius: 10,
//           color: 'var(--sb-text)',
//           cursor: 'pointer',
//           padding: '8px 10px',
//           display: isMobile ? 'flex' : 'none',   /* hidden on desktop */
//           alignItems: 'center',
//           justifyContent: 'center',
//           backdropFilter: 'blur(12px)',
//         }}
//       >
//         {isMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
//       </button>

//       {/* Mobile overlay */}
//       {isMobile && (
//         <div
//           onClick={toggleMenu}
//           style={{
//             position: 'fixed', inset: 0, zIndex: 1000,
//             background: 'rgba(0,0,0,0.65)',
//             backdropFilter: 'blur(3px)',
//             opacity: isMenuOpen ? 1 : 0,
//             pointerEvents: isMenuOpen ? 'all' : 'none',
//             transition: 'opacity 0.3s ease',
//           }}
//         />
//       )}

//       {/* SIDEBAR */}
//       <aside
//         ref={sidebarRef}
//         className="sb-scroll"
//         style={{
//           position: 'fixed', top: 0, left: 0,
//           height: '100vh', zIndex: 1050,
//           width: isMobile ? 270 : (effectiveCollapsed ? 'var(--sb-collapsed)' : 'var(--sb-width)'),
//           background: 'var(--sb-bg)',
//           borderRight: '1px solid var(--sb-border)',
//           display: 'flex', flexDirection: 'column',
//           overflowY: 'auto', overflowX: 'hidden',
//           transform: isMobile
//             ? (isMenuOpen ? 'translateX(0)' : 'translateX(-100%)')
//             : 'translateX(0)',
//           transition: 'width var(--sb-duration) var(--sb-ease), transform var(--sb-duration) var(--sb-ease)',
//           boxShadow: '4px 0 40px rgba(0,0,0,0.4)',
//         }}
//       >
//         {/* Shimmer top bar */}
//         <div style={{
//           height: 3, width: '100%', flexShrink: 0,
//           background: 'linear-gradient(90deg,var(--sb-primary),var(--sb-primary2),var(--sb-accent))',
//           backgroundSize: '200% 100%',
//           animation: 'sb-shimmer 3s linear infinite',
//         }} />

//         {/* Logo */}
//         <div style={{
//           padding: effectiveCollapsed ? '20px 0' : '20px 18px 16px',
//           display: 'flex', alignItems: 'center', gap: 12,
//           justifyContent: effectiveCollapsed ? 'center' : 'flex-start',
//           borderBottom: '1px solid var(--sb-border)', flexShrink: 0,
//         }}>
//           <div style={{
//             width: 40, height: 40, borderRadius: 12, flexShrink: 0,
//             background: 'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//             boxShadow: '0 4px 20px rgba(0,229,160,0.35)',
//           }}>
//             <FaGraduationCap size={20} color="#0a1628" />
//           </div>
//           {!effectiveCollapsed && (
//             <div style={{ overflow: 'hidden' }}>
//               <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:'#fff', whiteSpace:'nowrap' }}>
//                 School Dashboard
//               </div>
//               <div style={{ fontSize:10, color:'var(--sb-muted)', fontFamily:"'JetBrains Mono',monospace", letterSpacing:'0.08em', textTransform:'uppercase', marginTop:2 }}>
//                 {userRole} portal
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Desktop collapse toggle — uses setIsCollapsed prop now */}
//         {!isMobile && (
//           <button
//             onClick={() => setIsCollapsed(p => !p)}
//             title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//             style={{
//               position: 'absolute', top: 74, right: -14,
//               width: 28, height: 28, borderRadius: '50%',
//               background: 'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
//               border: '2px solid var(--sb-bg)',
//               color: '#0a1628', cursor: 'pointer', zIndex: 1200,
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               boxShadow: '0 2px 12px rgba(0,229,160,0.4)',
//               transition: 'transform 0.3s var(--sb-ease)',
//               transform: isCollapsed ? 'rotate(0deg)' : 'rotate(180deg)',
//             }}
//           >
//             <FaChevronRight size={11} />
//           </button>
//         )}

//         {/* Role badge */}
//         {!effectiveCollapsed && (
//           <div style={{
//             margin: '12px 14px 4px',
//             padding: '4px 10px', borderRadius: 6,
//             background: 'var(--sb-active-bg)',
//             border: '1px solid rgba(0,229,160,0.15)',
//             display: 'inline-flex', alignItems: 'center', gap: 6, alignSelf: 'flex-start',
//           }}>
//             <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--sb-primary)', animation:'sb-pulse-dot 2s infinite' }} />
//             <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'var(--sb-primary)', textTransform:'uppercase', letterSpacing:'0.1em', fontWeight:600 }}>
//               {userRole}
//             </span>
//           </div>
//         )}

//         {/* Nav */}
//         <nav style={{ flex:1, padding:'10px 8px 8px', display:'flex', flexDirection:'column', gap:2 }}>
//           {userRole === 'parent'
//             ? renderParentSidebar()
//             : links.map(link => <NavItem key={link.label} link={link} />)
//           }
//         </nav>

//         {/* ── FOOTER ── */}
//         <div style={{
//           borderTop: '1px solid var(--sb-border)',
//           padding: '10px 8px',
//           flexShrink: 0,
//           display: 'flex', flexDirection: 'column', gap: 6,
//         }}>
//           {/* Theme toggle row */}
//           <div style={{
//             display: 'flex', alignItems: 'center',
//             justifyContent: effectiveCollapsed ? 'center' : 'space-between',
//             padding: effectiveCollapsed ? '7px 0' : '7px 10px',
//             borderRadius: 10,
//             background: 'rgba(255,255,255,0.03)',
//             border: '1px solid var(--sb-border)',
//             minHeight: 42,
//           }}>
//             {!effectiveCollapsed && (
//               <span style={{
//                 fontFamily: "'JetBrains Mono',monospace",
//                 fontSize: 10, color: 'var(--sb-muted)',
//                 textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600,
//               }}>
//                 Theme
//               </span>
//             )}
//             <ThemeToggleButton />
//           </div>

//           {/* Account row — hidden when collapsed */}
//           {!effectiveCollapsed && (
//             <div style={{
//               display: 'flex', alignItems: 'center', gap: 10,
//               padding: '8px 10px', borderRadius: 10,
//               background: 'rgba(255,255,255,0.03)',
//               border: '1px solid var(--sb-border)',
//             }}>
//               <div style={{
//                 width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
//                 background: 'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
//                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//               }}>
//                 <FaGraduationCap size={15} color="#0a1628" />
//               </div>
//               <div style={{ flex: 1, minWidth: 0 }}>
//                 <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:600, fontSize:12, color:'var(--sb-text)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
//                   My Account
//                 </div>
//                 <div style={{ fontSize: 10, color: 'var(--sb-muted)', marginTop: 1 }}>
//                   Manage settings
//                 </div>
//               </div>
//               <FaCog size={13} color="var(--sb-muted)" style={{ flexShrink:0, cursor:'pointer' }} />
//             </div>
//           )}
//         </div>
//       </aside>
//     </>
//   );
// };

// // ── keep NavButton, DropDownPanel, SubLink, ChevronIcon, Avatar, ChildRow, ActiveDot exactly as before ──

// export default Sidebar;







import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaClipboardCheck,
  FaMoneyBillAlt,
  FaBell,
  FaBars,
  FaChevronDown,
  FaChevronRight,
  FaUserFriends,
  FaUsers,
  FaChalkboardTeacher,
  FaChartLine,
  FaTimes,
  FaGraduationCap,
  FaShieldAlt,
  FaListAlt,
  FaUserPlus,
  FaCog,
} from 'react-icons/fa';
import api from '../../api/api';

/* ─────────────────────────────────────────────────────────
   INJECT GLOBAL STYLES + GOOGLE FONTS
───────────────────────────────────────────────────────── */
const GLOBAL_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');

  :root {
    --sb-bg:        #0a1628;
    --sb-surface:   #0f2040;
    --sb-border:    rgba(255,255,255,0.07);
    --sb-primary:   #00e5a0;
    --sb-primary2:  #00c4ff;
    --sb-accent:    #ff6b6b;
    --sb-text:      #c8d8f0;
    --sb-muted:     #5e7a9e;
    --sb-hover:     rgba(0,229,160,0.06);
    --sb-active-bg: rgba(0,229,160,0.12);
    --sb-width:     270px;
    --sb-collapsed: 72px;
    --sb-radius:    14px;
    --sb-duration:  0.32s;
    --sb-ease:      cubic-bezier(.4,0,.2,1);
  }

  /* Sidebar scrollbar */
  .sb-scroll::-webkit-scrollbar { width: 3px; }
  .sb-scroll::-webkit-scrollbar-track { background: transparent; }
  .sb-scroll::-webkit-scrollbar-thumb { background: var(--sb-border); border-radius: 999px; }

  /* Keyframes */
  @keyframes sb-slide-in {
    from { opacity: 0; transform: translateX(-18px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes sb-fade-in {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes sb-pulse-dot {
    0%, 100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.4); }
    50%       { box-shadow: 0 0 0 6px rgba(0,229,160,0); }
  }
  @keyframes sb-shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes sb-rotate {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
`;

function injectStyles() {
  if (document.getElementById('sb-global-style')) return;
  const tag = document.createElement('style');
  tag.id = 'sb-global-style';
  tag.textContent = GLOBAL_STYLE;
  document.head.appendChild(tag);
}

/* ─────────────────────────────────────────────────────────
   ICON MAP — pretty gradient badge per category
───────────────────────────────────────────────────────── */
const ICON_COLORS = {
  Dashboard:           'linear-gradient(135deg,#00e5a0,#00c4ff)',
  Students:            'linear-gradient(135deg,#667eea,#764ba2)',
  Classes:             'linear-gradient(135deg,#f7971e,#ffd200)',
  Teachers:            'linear-gradient(135deg,#43e97b,#38f9d7)',
  Parents:             'linear-gradient(135deg,#fa709a,#fee140)',
  Attendance:          'linear-gradient(135deg,#4facfe,#00f2fe)',
  Fees:                'linear-gradient(135deg,#43e97b,#38f9d7)',
  Reports:             'linear-gradient(135deg,#f093fb,#f5576c)',
  'Semester Management':'linear-gradient(135deg,#ffecd2,#fcb69f)',
  Notifications:       'linear-gradient(135deg,#ff9a9e,#fecfef)',
  'User Registration': 'linear-gradient(135deg,#a1c4fd,#c2e9fb)',
  'My Classes':        'linear-gradient(135deg,#43e97b,#38f9d7)',
  Grades:              'linear-gradient(135deg,#f093fb,#f5576c)',
  'My Children':       'linear-gradient(135deg,#fa709a,#fee140)',
};

function IconBadge({ icon: Icon, label, size = 17 }) {
  const grad = ICON_COLORS[label] || 'linear-gradient(135deg,#00e5a0,#00c4ff)';
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', justifyContent:'center',
      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
      background: grad,
      boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
    }}>
      <Icon size={size} color="#fff" />
    </span>
  );
}

/* ─────────────────────────────────────────────────────────
   ADMIN LINKS
───────────────────────────────────────────────────────── */
const AdminLinks = [
  { icon: FaTachometerAlt, label: 'Dashboard',  path: '/admin/dashboard' },
  { icon: FaUsers,          label: 'Students',
    children: [
      { label: 'Register Student', path: '/admin/students/register', icon: FaUserPlus },
      { label: 'All Students',     path: '/admin/students',          icon: FaListAlt },
    ]},
  { icon: FaTachometerAlt,      label: 'Classes',    path: '/admin/classes' },
  { icon: FaChalkboardTeacher,  label: 'Teachers',   path: '/admin/allteachers' },
  { icon: FaTachometerAlt,      label: 'Parents',    path: '/admin/parents' },
  { icon: FaClipboardCheck,     label: 'Attendance',
    children: [
      { label: 'Attendance',        path: '/admin/adminattendance',      icon: FaClipboardCheck },
      { label: 'Attendance Reports',path: '/admin/attendance/reports',   icon: FaChartLine },
    ]},
  { icon: FaMoneyBillAlt, label: 'Fees',
    children: [
      { label: 'Fee Records',  path: '/admin/fees',     icon: FaListAlt  },
      { label: 'New Payment',  path: '/admin/fees/new', icon: FaUserPlus },
    ]},
  { icon: FaChartLine, label: 'Reports',
    children: [
      { label: 'Performance', path: '/admin/reports/performance', icon: FaChartLine },
      { label: 'Finance',     path: '/admin/reports/finance',     icon: FaMoneyBillAlt },
    ]},
  { icon: FaChalkboardTeacher, label: 'Semester Management', path: '/admin/semesters' },
  { icon: FaBell, label: 'Notifications',
    children: [
      { label: 'Create Notification', path: '/admin/AdminNotifications', icon: FaBell },
      { label: 'All',                 path: '/admin/notifications',      icon: FaListAlt },
    ]},
  { icon: FaShieldAlt, label: 'User Registration', path: '/admin/whitelist' },
];

const TeacherLinks = [
  { icon: FaTachometerAlt,     label: 'Dashboard',    path: '/teacher/dashboard' },
  { icon: FaChalkboardTeacher, label: 'My Classes',   path: '/teacher/classes' },
  { icon: FaClipboardCheck,    label: 'Attendance',   path: '/teacher/attendance' },
  { icon: FaChartLine,         label: 'Grades',       path: '/teacher/grades' },
  { icon: FaBell,              label: 'Notifications',path: '/teacher/notifications' },
];

const ParentGlobalLinks = [
  { icon: FaTachometerAlt, label: 'Dashboard',    path: '/parent/dashboard' },
  { icon: FaBell,          label: 'Notifications',path: '/parent/notifications' },
];

/* ─────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────── */
const Sidebar = ({ userRole = 'admin', isMenuOpen, toggleMenu }) => {
  useEffect(() => { injectStyles(); }, []);

  const location = useLocation();
  const [isCollapsed, setIsCollapsed]   = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSection,  setOpenSection]  = useState(null);
  const [openChild,    setOpenChild]    = useState(null);
  const [wards,        setWards]        = useState([]);
  const [loadingWards, setLoadingWards] = useState(true);
  const [isMobile, setIsMobile]         = useState(window.innerWidth <= 992);
  const sidebarRef = useRef(null);

  /* detect mobile */
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 992);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* fetch wards */
  useEffect(() => {
    if (userRole === 'parent') {
      api.get('/api/parents/my-wards')
        .then(res => setWards(res.data || []))
        .catch(err => console.error('Failed to load children:', err))
        .finally(() => setLoadingWards(false));
    }
  }, [userRole]);

  const isActive = (path) => path && location.pathname === path;
  const effectiveCollapsed = isMobile ? false : isCollapsed;

  const toggleDropdown = (key) => setOpenDropdown(p => p === key ? null : key);
  const toggleSection  = (k)   => setOpenSection(p  => p === k ? null : k);
  const toggleChild    = (id)  => setOpenChild(p    => p === id ? null : id);

  const handleNavClick = () => { if (isMobile && toggleMenu) toggleMenu(); };

  // /* ── sidebar width pushes content ── */
  // useEffect(() => {
  //   const main = document.getElementById('main-content') || document.querySelector('main') || document.querySelector('.main-content');
  //   if (!main) return;
  //   if (isMobile) {
  //     main.style.marginLeft = '0';
  //     return;
  //   }
  //   main.style.transition = `margin-left var(--sb-duration) var(--sb-ease)`;
  //   main.style.marginLeft  = effectiveCollapsed ? 'var(--sb-collapsed)' : 'var(--sb-width)';
  // }, [effectiveCollapsed, isMobile]);

  /* ────────────────────────────
     SHARED NAV ITEM
  ──────────────────────────── */
  const NavItem = ({ link, depth = 0 }) => {
    const active  = isActive(link.path);
    const hasKids = !!link.children;
    const open    = openDropdown === link.label;

    return (
      <div style={{ animation: 'sb-slide-in 0.3s var(--sb-ease) both' }}>
        <NavButton
          as={!hasKids && link.path ? Link : 'div'}
          to={!hasKids && link.path ? link.path : undefined}
          onClick={() => { hasKids ? toggleDropdown(link.label) : handleNavClick(); }}
          $active={active}
          $collapsed={effectiveCollapsed}
          title={effectiveCollapsed ? link.label : undefined}
        >
          <div style={{ display:'flex', alignItems:'center', gap: 12, flex:1, minWidth:0 }}>
            <IconBadge icon={link.icon} label={link.label} />
            {!effectiveCollapsed && (
              <span style={{
                fontFamily: "'Sora', sans-serif",
                fontWeight: active ? 600 : 500,
                fontSize: 13.5,
                color: active ? 'var(--sb-primary)' : 'var(--sb-text)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                transition: 'color 0.2s',
              }}>{link.label}</span>
            )}
          </div>
          {!effectiveCollapsed && hasKids && (
            <ChevronIcon $open={open} />
          )}
          {active && <ActiveDot />}
        </NavButton>

        {hasKids && (
          <DropDownPanel $open={open} $collapsed={effectiveCollapsed}>
            {link.children.map((sub) => (
              <SubLink
                key={sub.path}
                to={sub.path}
                onClick={handleNavClick}
                $active={isActive(sub.path)}
              >
                {sub.icon && <sub.icon size={13} style={{ flexShrink:0 }} />}
                <span>{sub.label}</span>
                {isActive(sub.path) && <ActiveDot />}
              </SubLink>
            ))}
          </DropDownPanel>
        )}
      </div>
    );
  };

  /* ────────────────────────────
     PARENT SIDEBAR
  ──────────────────────────── */
  const renderParentSidebar = () => (
    <>
      {ParentGlobalLinks.map(link => <NavItem key={link.label} link={link} />)}

      {/* My Children */}
      <div>
        <NavButton
          as="div"
          onClick={() => toggleSection('my-children')}
          $active={false}
          $collapsed={effectiveCollapsed}
        >
          <div style={{ display:'flex', alignItems:'center', gap:12, flex:1 }}>
            <IconBadge icon={FaUserFriends} label="My Children" />
            {!effectiveCollapsed && (
              <span style={{ fontFamily:"'Sora',sans-serif", fontWeight:500, fontSize:13.5, color:'var(--sb-text)' }}>
                My Children
              </span>
            )}
          </div>
          {!effectiveCollapsed && <ChevronIcon $open={openSection === 'my-children'} />}
        </NavButton>

        <DropDownPanel $open={openSection === 'my-children'} $collapsed={effectiveCollapsed}>
          {loadingWards ? (
            <div style={{ padding:'14px 16px', display:'flex', alignItems:'center', gap:8 }}>
              <div style={{ width:16, height:16, borderRadius:'50%', border:'2px solid var(--sb-primary)', borderTopColor:'transparent', animation:'sb-rotate 0.7s linear infinite' }} />
              <span style={{ color:'var(--sb-muted)', fontSize:12, fontFamily:"'Sora',sans-serif" }}>Loading…</span>
            </div>
          ) : wards.length === 0 ? (
            <div style={{ padding:'16px', color:'var(--sb-muted)', fontSize:12, fontFamily:"'Sora',sans-serif", textAlign:'center' }}>
              No children linked yet
            </div>
          ) : wards.map(ward => {
            const childOpen = openChild === ward.id;
            const initials  = `${ward.first_name?.[0] || '?'}`.toUpperCase();
            return (
              <div key={ward.id}>
                <ChildRow onClick={() => toggleChild(ward.id)} $open={childOpen}>
                  <Avatar>{initials}</Avatar>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:13, color:'var(--sb-text)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                      {ward.first_name} {ward.last_name}
                    </div>
                    <div style={{ fontSize:11, color:'var(--sb-muted)', marginTop:1 }}>
                      {ward.admission_no || ward.code || '—'} · {ward.class_name || 'N/A'}
                    </div>
                  </div>
                  <ChevronIcon $open={childOpen} size={10} />
                </ChildRow>

                {childOpen && (
                  <div style={{ paddingLeft:16, paddingBottom:6, animation:'sb-fade-in 0.2s var(--sb-ease)' }}>
                    {[
                      { to:`/parent/student/${ward.id}/attendance`, icon:FaClipboardCheck, label:'Attendance', color:'#4facfe' },
                      { to:`/parent/student/${ward.id}/fees`,       icon:FaMoneyBillAlt,   label:'Fees',       color:'#43e97b' },
                      { to:`/parent/student/${ward.id}/reports`,    icon:FaChartLine,      label:'Reports',    color:'#f093fb' },
                    ].map(item => (
                      <SubLink key={item.to} to={item.to} onClick={handleNavClick} $active={isActive(item.to)}>
                        <item.icon size={13} color={item.color} style={{ flexShrink:0 }} />
                        <span>{item.label}</span>
                        {isActive(item.to) && <ActiveDot />}
                      </SubLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </DropDownPanel>
      </div>
    </>
  );

  /* ────────────────────────────
     ROLE LINKS
  ──────────────────────────── */
  const links = userRole === 'admin' ? AdminLinks : userRole === 'teacher' ? TeacherLinks : [];

  /* ────────────────────────────
     LAYOUT
  ──────────────────────────── */
  const sidebarVisible = isMobile ? isMenuOpen : true;

  return (
    <>
      {/* Hamburger */}
      {/* <button
        onClick={toggleMenu}
        aria-label="Toggle menu"
        style={{
          position:'fixed', top:14, left: isMobile ? 14 : (effectiveCollapsed ? 82 : 278),
          zIndex:1100,
          background: isMobile ? 'var(--sb-surface)' : 'transparent',
          border: isMobile ? '1px solid var(--sb-border)' : 'none',
          borderRadius: isMobile ? 10 : 0,
          color:'var(--sb-text)', cursor:'pointer', padding:'8px 10px',
          display:'flex', alignItems:'center', justifyContent:'center',
          transition:`left var(--sb-duration) var(--sb-ease)`,
          backdropFilter: isMobile ? 'blur(12px)' : 'none',
        }}
      >
        {isMobile && isMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
      </button> */}

      {isMobile && (
  <button
    onClick={toggleMenu}
    aria-label="Toggle menu"
    style={{
      position:'fixed',
      top:14,
      left:14,
      zIndex:1300,
      background:'var(--sb-surface)',
      border:'1px solid var(--sb-border)',
      borderRadius:10,
      color:'var(--sb-text)',
      cursor:'pointer',
      padding:'8px 10px',
      display:'flex',
      alignItems:'center',
      justifyContent:'center',
      backdropFilter:'blur(12px)',
      boxShadow:'0 6px 20px rgba(0,0,0,0.25)',
    }}
  >
    {isMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
  </button>
)}

      {/* Overlay (mobile) */}
      {isMobile && (
        <div
          onClick={toggleMenu}
          style={{
            position:'fixed', inset:0, zIndex:1000,
            background:'rgba(0,0,0,0.65)',
            backdropFilter:'blur(3px)',
            opacity: isMenuOpen ? 1 : 0,
            pointerEvents: isMenuOpen ? 'all' : 'none',
            transition:'opacity 0.3s ease',
          }}
        />
      )}

      {/* SIDEBAR */}
      <aside
        ref={sidebarRef}
        className="sb-scroll"
        style={{
          position:'fixed', top:0, left:0, height:'100vh', zIndex:1050,
          // width: isMobile ? 270 : (effectiveCollapsed ? 'var(--sb-collapsed)' : 'var(--sb-width)'),
          width: effectiveCollapsed
  ? 'var(--sb-collapsed)'
  : 'var(--sb-width)',
          background:'var(--sb-bg)',
          borderRight:'1px solid var(--sb-border)',
          display:'flex', flexDirection:'column',
          overflowY:'auto', overflowX:'hidden',
          transform: isMobile
            ? (isMenuOpen ? 'translateX(0)' : 'translateX(-100%)')
            : 'translateX(0)',
          transition:`width var(--sb-duration) var(--sb-ease), transform var(--sb-duration) var(--sb-ease)`,
          boxShadow: '4px 0 40px rgba(0,0,0,0.4)',
        }}
      >

        {/* Glowing top bar */}
        <div style={{
          height:3, width:'100%', flexShrink:0,
          background:'linear-gradient(90deg, var(--sb-primary), var(--sb-primary2), var(--sb-accent))',
          backgroundSize:'200% 100%',
          animation:'sb-shimmer 3s linear infinite',
        }} />

        {/* Logo */}
        <div style={{
          padding: effectiveCollapsed ? '20px 0' : '22px 20px 18px',
          display:'flex', alignItems:'center', gap:12,
          justifyContent: effectiveCollapsed ? 'center' : 'flex-start',
          borderBottom:'1px solid var(--sb-border)',
          flexShrink:0,
        }}>
          <div style={{
            width:40, height:40, borderRadius:12, flexShrink:0,
            background:'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 4px 20px rgba(0,229,160,0.35)',
          }}>
            <FaGraduationCap size={20} color="#0a1628" />
          </div>
          {!effectiveCollapsed && (
            <div style={{ overflow:'hidden' }}>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:'#fff', whiteSpace:'nowrap' }}>
                School Dashboard
              </div>
              <div style={{ fontSize:10, color:'var(--sb-muted)', fontFamily:"'JetBrains Mono',monospace", letterSpacing:'0.08em', textTransform:'uppercase', marginTop:2 }}>
                {userRole} portal
              </div>
            </div>
          )}
        </div>

        {/* Desktop collapse toggle */}
        {!isMobile && (
          <button
            onClick={() => setIsCollapsed(p => !p)}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            style={{
              position:'absolute', top:76, right:-14,
              width:28, height:28, borderRadius:'50%',
              background:'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
              border:'2px solid var(--sb-bg)',
              color:'#0a1628', cursor:'pointer', zIndex:1200,
              display:'flex', alignItems:'center', justifyContent:'center',
              boxShadow:'0 2px 12px rgba(0,229,160,0.4)',
              transition:'transform 0.3s var(--sb-ease)',
              transform: isCollapsed ? 'rotate(0deg)' : 'rotate(180deg)',
            }}
          >
            <FaChevronRight size={11} />
          </button>
        )}

        {/* Role badge */}
        {!effectiveCollapsed && (
          <div style={{
            margin:'14px 16px 4px',
            padding:'4px 10px',
            borderRadius:6,
            background:'var(--sb-active-bg)',
            border:'1px solid rgba(0,229,160,0.15)',
            display:'inline-flex', alignItems:'center', gap:6, alignSelf:'flex-start',
          }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--sb-primary)', animation:'sb-pulse-dot 2s infinite' }} />
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:'var(--sb-primary)', textTransform:'uppercase', letterSpacing:'0.1em', fontWeight:600 }}>
              {userRole}
            </span>
          </div>
        )}

        {/* Nav */}
        <nav style={{ flex:1, padding:'10px 8px 16px', display:'flex', flexDirection:'column', gap:2 }}>
          {userRole === 'parent'
            ? renderParentSidebar()
            : links.map(link => <NavItem key={link.label} link={link} />)
          }
        </nav>

        {/* Footer */}
        {!effectiveCollapsed && (
          <div style={{
            borderTop:'1px solid var(--sb-border)',
            padding:'14px 16px',
            display:'flex', alignItems:'center', gap:10,
            flexShrink:0,
          }}>
            <div style={{
              width:34, height:34, borderRadius:'50%',
              background:'linear-gradient(135deg,var(--sb-primary),var(--sb-primary2))',
              display:'flex', alignItems:'center', justifyContent:'center',
              flexShrink:0,
            }}>
              <FaGraduationCap size={16} color="#0a1628" />
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontFamily:"'Sora',sans-serif", fontWeight:600, fontSize:12.5, color:'var(--sb-text)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                My Account
              </div>
              <div style={{ fontSize:11, color:'var(--sb-muted)', marginTop:1 }}>
                Manage settings
              </div>
            </div>
            <FaCog size={15} color="var(--sb-muted)" style={{ flexShrink:0, cursor:'pointer' }} />
          </div>
        )}
      </aside>
    </>
  );
};

/* ─────────────────────────────────────────────────────────
   INLINE STYLED HELPERS (plain CSS-in-JS objects / React)
───────────────────────────────────────────────────────── */

function NavButton({ as: Tag = 'div', to, onClick, $active, $collapsed, title, children, style }) {
  const base = {
    display:'flex', alignItems:'center', justifyContent:'space-between',
    padding: $collapsed ? '8px 18px' : '8px 12px',
    borderRadius:12,
    cursor:'pointer',
    textDecoration:'none',
    border:'none',
    background: $active ? 'var(--sb-active-bg)' : 'transparent',
    outline:'none',
    position:'relative',
    transition:'background 0.2s, transform 0.15s',
    userSelect:'none',
    WebkitTapHighlightColor:'transparent',
    ...style,
  };

  const props = { style:base, onClick, title };
  if (to) props.to = to;

  return (
    <Tag
      {...props}
      onMouseEnter={e => { e.currentTarget.style.background = $active ? 'var(--sb-active-bg)' : 'var(--sb-hover)'; e.currentTarget.style.transform = 'translateX(2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = $active ? 'var(--sb-active-bg)' : 'transparent'; e.currentTarget.style.transform = 'translateX(0)'; }}
      onMouseDown={e => { e.currentTarget.style.transform = 'scale(0.97)'; }}
      onMouseUp={e => { e.currentTarget.style.transform = 'translateX(2px)'; }}
    >
      {children}
    </Tag>
  );
}

function DropDownPanel({ $open, $collapsed, children }) {
  return (
    <div style={{
      overflow:'hidden',
      maxHeight: $open ? 600 : 0,
      opacity: $open ? 1 : 0,
      transition:'max-height 0.35s var(--sb-ease), opacity 0.25s ease',
      paddingLeft: $collapsed ? 4 : 12,
      borderLeft: $open ? '1px solid rgba(0,229,160,0.15)' : '1px solid transparent',
      marginLeft: $collapsed ? 0 : 24,
      marginTop: $open ? 2 : 0,
      marginBottom: $open ? 4 : 0,
    }}>
      {children}
    </div>
  );
}

function SubLink({ to, onClick, $active, children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      style={{
        display:'flex', alignItems:'center', gap:9,
        padding:'8px 12px',
        borderRadius:9,
        fontSize:12.5,
        fontFamily:"'Sora',sans-serif",
        fontWeight: $active ? 600 : 400,
        color: $active ? 'var(--sb-primary)' : 'var(--sb-muted)',
        textDecoration:'none',
        background: $active ? 'var(--sb-active-bg)' : 'transparent',
        transition:'all 0.2s',
        position:'relative',
        WebkitTapHighlightColor:'transparent',
      }}
      onMouseEnter={e => { if (!$active) { e.currentTarget.style.color = 'var(--sb-text)'; e.currentTarget.style.background = 'var(--sb-hover)'; }}}
      onMouseLeave={e => { if (!$active) { e.currentTarget.style.color = 'var(--sb-muted)'; e.currentTarget.style.background = 'transparent'; }}}
    >
      {children}
    </Link>
  );
}

function ChevronIcon({ $open, size = 11 }) {
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', justifyContent:'center',
      width:20, height:20, borderRadius:6,
      background:'rgba(255,255,255,0.04)',
      transition:'transform 0.3s var(--sb-ease)',
      transform: $open ? 'rotate(90deg)' : 'rotate(0deg)',
      flexShrink:0,
    }}>
      <FaChevronRight size={size} color="var(--sb-muted)" />
    </span>
  );
}

function Avatar({ children }) {
  return (
    <div style={{
      width:34, height:34, borderRadius:'50%', flexShrink:0,
      background:'linear-gradient(135deg,#00e5a0,#00c4ff)',
      color:'#0a1628', fontWeight:700, fontSize:14,
      fontFamily:"'Sora',sans-serif",
      display:'flex', alignItems:'center', justifyContent:'center',
      boxShadow:'0 2px 8px rgba(0,229,160,0.3)',
    }}>
      {children}
    </div>
  );
}

function ChildRow({ onClick, $open, children }) {
  return (
    <div
      onClick={onClick}
      style={{
        display:'flex', alignItems:'center', gap:10,
        padding:'9px 12px',
        borderRadius:10,
        cursor:'pointer',
        background: $open ? 'rgba(0,229,160,0.08)' : 'transparent',
        margin:'2px 0',
        transition:'all 0.2s',
        WebkitTapHighlightColor:'transparent',
      }}
      onMouseEnter={e => { if (!$open) e.currentTarget.style.background = 'var(--sb-hover)'; }}
      onMouseLeave={e => { if (!$open) e.currentTarget.style.background = 'transparent'; }}
    >
      {children}
    </div>
  );
}

function ActiveDot() {
  return (
    <span style={{
      position:'absolute', right:10, top:'50%', transform:'translateY(-50%)',
      width:6, height:6, borderRadius:'50%',
      background:'var(--sb-primary)',
      animation:'sb-pulse-dot 2s infinite',
    }} />
  );
}

export default Sidebar;







