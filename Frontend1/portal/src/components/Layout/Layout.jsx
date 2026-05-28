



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