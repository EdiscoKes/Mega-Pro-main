import React, { useState } from 'react';
import styled from 'styled-components';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useLocation } from 'react-router-dom';

const MainContent = styled.main`
  margin-left: 250px; // Default sidebar width
  padding: 20px;
  transition: margin-left 0.3s ease;
  
  @media (max-width: 992px) {
    margin-left: 0; // Full width on mobile
    padding-top: 70px; // Space for the fixed hamburger/topbar
  }
`;

const Layout = ({ userRole, children }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    // Only toggle on small screens
    if (window.innerWidth <= 992) {
      setIsMenuOpen(!isMenuOpen);
    }
  };
  
  return (
    <>
      <Sidebar 
        userRole={userRole} 
        isMenuOpen={isMenuOpen} 
        toggleMenu={toggleMenu} 
        currentPage={location.pathname}
      />
      <Topbar userRole={userRole} />
      
      <MainContent>
        {children}
      </MainContent>
    </>
  );
};

export default Layout;