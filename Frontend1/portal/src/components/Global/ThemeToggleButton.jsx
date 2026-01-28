import React, { useContext } from 'react';
import styled from 'styled-components';
import { FaSun, FaMoon } from 'react-icons/fa';
import { ThemeContext } from '../../context/ThemeContext';

const ToggleButton = styled.button`
  background: ${({ theme }) => theme.cardBackground};
  color: ${({ theme }) => theme.text};
  border: 2px solid ${({ theme }) => theme.borderColor};
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  margin-left: 15px;
  
  &:hover {
    box-shadow: 0 0 5px ${({ theme }) => theme.primary};
  }
`;

const ThemeToggleButton = () => {
  const { themeMode, toggleTheme } = useContext(ThemeContext);

  return (
    <ToggleButton onClick={toggleTheme}>
      {themeMode === 'light' ? <FaMoon size={20} /> : <FaSun size={20} color='yellow' />}
    </ToggleButton>
  );
};

export default ThemeToggleButton;