// import React, { useState } from 'react';
// import styled from 'styled-components';
// import Sidebar from './Sidebar';
// import Topbar from './Topbar';
// import { useLocation } from 'react-router-dom';

// const MainContent = styled.main`
//   margin-left: 250px; // Default sidebar width
//   padding: 20px;
//   transition: margin-left 0.3s ease;
  
//   @media (max-width: 992px) {
//     margin-left: 0; // Full width on mobile
//     padding-top: 70px; // Space for the fixed hamburger/topbar
//   }
// `;

// const Layout = ({ userRole, children }) => {
//   const location = useLocation();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
  
//   const toggleMenu = () => {
//     // Only toggle on small screens
//     if (window.innerWidth <= 992) {
//       setIsMenuOpen(!isMenuOpen);
//     }
//   };
  
//   return (
//     <>
//       <Sidebar 
//         userRole={userRole} 
//         isMenuOpen={isMenuOpen} 
//         toggleMenu={toggleMenu} 
//         currentPage={location.pathname}
//       />
//       <Topbar userRole={userRole} />
      
//       <MainContent>
//         {children}
//       </MainContent>
//     </>
//   );
// };

// export default Layout;



// // src/components/Layout/Layout.jsx
// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import Sidebar from './Sidebar';
// import Topbar from './Topbar';

// const Shell = styled.div`
//   display: flex;
//   min-height: 100vh;
//   background: ${({ theme }) => theme.background};
//   transition: background 0.35s cubic-bezier(.4,0,.2,1);
// `;

// const MainColumn = styled.div`
//   flex: 1;
//   display: flex;
//   flex-direction: column;
//   min-height: 100vh;
//   min-width: 0;
//   width: 100%;
//   margin-left: var(--sb-width, 270px);
//   transition: margin-left var(--sb-duration, 0.32s) var(--sb-ease, cubic-bezier(.4,0,.2,1));

//   &.sb-collapsed {
//     margin-left: var(--sb-collapsed, 72px);
//   }

//   @media (max-width: 992px) {
//     margin-left: 0 !important;
//   }
// `;

// const PageArea = styled.main`
//   flex: 1;
//   padding: 24px 28px;
//   background: ${({ theme }) => theme.background};
//   color: ${({ theme }) => theme.text};
//   transition: background 0.35s cubic-bezier(.4,0,.2,1), color 0.35s;
//   min-width: 0;

//   @media (max-width: 768px) { padding: 16px; }
//   @media (max-width: 480px) { padding: 12px; }
// `;

// const Layout = ({ userRole, children }) => {
//   const [isMenuOpen,  setIsMenuOpen]  = useState(false);
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   const toggleMenu = () => setIsMenuOpen(p => !p);

//   // Close mobile menu on resize to desktop
//   useEffect(() => {
//     const onResize = () => {
//       if (window.innerWidth > 992) setIsMenuOpen(false);
//     };
//     window.addEventListener('resize', onResize);
//     return () => window.removeEventListener('resize', onResize);
//   }, []);

//   return (
//     <Shell>
//       <Sidebar
//         userRole={userRole}
//         isMenuOpen={isMenuOpen}
//         toggleMenu={toggleMenu}
//         isCollapsed={isCollapsed}
//         setIsCollapsed={setIsCollapsed}
//       />

//       <MainColumn
//         id="main-content"
//         className={isCollapsed ? 'sb-collapsed' : ''}
//       >
//         <Topbar userRole={userRole} />
//         <PageArea>
//           {children}
//         </PageArea>
//       </MainColumn>
//     </Shell>
//   );
// };

// export default Layout;




// src/components/Layout/Layout.jsx

// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import Sidebar from './Sidebar';
// import Topbar from './Topbar';

// const LayoutWrapper = styled.div`
//   --sidebar-width: ${({ $collapsed }) =>
//     $collapsed ? '72px' : '270px'};

//   display: flex;
//   min-height: 100vh;
//   width: 100%;
//   background: ${({ theme }) => theme.background};

//   @media (max-width: 992px) {
//     --sidebar-width: 0px;
//   }
// `;

// const MainWrapper = styled.div`
//   flex: 1;
//   min-width: 0;
//   width: calc(100% - var(--sidebar-width));
//   margin-left: var(--sidebar-width);

//   display: flex;
//   flex-direction: column;

//   transition:
//     margin-left 0.3s ease,
//     width 0.3s ease;

//   @media (max-width: 992px) {
//     margin-left: 0;
//     width: 100%;
//   }
// `;

// const Content = styled.main`
//   flex: 1;
//   width: 100%;
//   min-width: 0;

//   padding: 24px;
//   overflow-x: hidden;

//   background: ${({ theme }) => theme.background};
//   color: ${({ theme }) => theme.text};

//   transition:
//     background 0.3s ease,
//     color 0.3s ease;

//   @media (max-width: 768px) {
//     padding: 16px;
//   }

//   @media (max-width: 480px) {
//     padding: 12px;
//   }
// `;


// const Layout = ({ userRole, children }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   const toggleMenu = () => setIsMenuOpen((prev) => !prev);

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth > 992) setIsMenuOpen(false);
//     };

//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (
//     <LayoutWrapper $collapsed={isCollapsed}>
//       <Sidebar
//         userRole={userRole}
//         isMenuOpen={isMenuOpen}
//         toggleMenu={toggleMenu}
//         isCollapsed={isCollapsed}
//         setIsCollapsed={setIsCollapsed}
//       />

//       <MainWrapper>
//         <Topbar userRole={userRole} toggleMenu={toggleMenu} />

//         <Content>{children}</Content>
//       </MainWrapper>
//     </LayoutWrapper>
//   );
// };

// export default Layout;



// src/components/Layout/Layout.jsx

import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

/* ══════════════════════════════════════════
   LAYOUT WRAPPER
══════════════════════════════════════════ */

const LayoutWrapper = styled.div`
  --sidebar-width: ${({ $collapsed }) =>
    $collapsed ? "72px" : "270px"};

  display: flex;
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;

  background: ${({ theme }) => theme.background};

  @media (max-width: 992px) {
    --sidebar-width: 0px;
  }
`;

/* ══════════════════════════════════════════
   MAIN WRAPPER
══════════════════════════════════════════ */

const MainWrapper = styled.div`
  flex: 1;
  min-width: 0;

  display: flex;
  flex-direction: column;

  /*
    IMPORTANT FIX:
    Removed:
      width: calc(100% - var(--sidebar-width));

    because flexbox already handles width automatically.
  */

  margin-left: var(--sidebar-width);

  transition: margin-left 0.3s ease;

  @media (max-width: 992px) {
    margin-left: 0;
  }
`;

/* ══════════════════════════════════════════
   CONTENT
══════════════════════════════════════════ */

const Content = styled.main`
  flex: 1;
  width: 100%;
  min-width: 0;

  padding: 24px;

  overflow-x: hidden;

  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};

  transition:
    background 0.3s ease,
    color 0.3s ease;

  @media (max-width: 768px) {
    padding: 16px;
  }

  @media (max-width: 480px) {
    padding: 12px;
  }
`;

/* ══════════════════════════════════════════
   COMPONENT
══════════════════════════════════════════ */

const Layout = ({ userRole, children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <LayoutWrapper $collapsed={isCollapsed}>
      <Sidebar
        userRole={userRole}
        isMenuOpen={isMenuOpen}
        toggleMenu={toggleMenu}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      <MainWrapper>
        <Topbar
          userRole={userRole}
          toggleMenu={toggleMenu}
        />

        <Content>{children}</Content>
      </MainWrapper>
    </LayoutWrapper>
  );
};

export default Layout;