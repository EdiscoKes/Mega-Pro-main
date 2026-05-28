



// src/components/Global/ThemeToggleButton.jsx
import React, { useContext } from 'react';
import styled from 'styled-components';
import { ThemeContext } from '../../context/ThemeContext.jsx';
import { FaSun, FaMoon } from 'react-icons/fa';

const ThemeToggleButton = () => {
  const { themeMode, toggleTheme } = useContext(ThemeContext);
  const isDark = themeMode === 'dark';

  return (
    <ToggleButton
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      $isDark={isDark}
    >
      {/* LEFT = Sun (light mode indicator) */}
      <IconLeft $active={!isDark}>
        <FaSun size={10} />
      </IconLeft>

      {/* RIGHT = Moon (dark mode indicator) */}
      <IconRight $active={isDark}>
        <FaMoon size={10} />
      </IconRight>

      {/* KNOB */}
      <Knob $isDark={isDark}>
        {isDark ? <FaMoon size={10} /> : <FaSun size={10} />}
      </Knob>
    </ToggleButton>
  );
};

export default ThemeToggleButton;

/* ================= STYLES ================= */

const ToggleButton = styled.button`
  position: relative;
  width: 52px;
  height: 28px;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;

  background: ${({ $isDark }) =>
    $isDark
      ? 'linear-gradient(135deg, #1a3050, #0f2040)'
      : 'linear-gradient(135deg, #e0eaff, #c8d8ff)'};

  box-shadow: ${({ $isDark }) =>
    $isDark
      ? 'inset 0 1px 3px rgba(0,0,0,0.4), 0 0 12px rgba(0,229,160,0.2)'
      : 'inset 0 1px 3px rgba(0,0,0,0.1)'};

  transition: all 0.35s ease;
`;




const IconLeft = styled.span`
  position: absolute;
  left: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;

  color: #facc15;
  filter: ${({ $active }) =>
    $active ? 'drop-shadow(0 0 6px #facc15)' : 'drop-shadow(0 0 3px #facc15)'};

  opacity: 1;
`;


const IconRight = styled.span`
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;

  opacity: ${({ $active }) => ($active ? 0.9 : 0.25)};
  color: #00e5a0; /* moon/green theme */
  transition: opacity 0.3s;
`;

const Knob = styled.span`
  position: absolute;
  top: 3px;
  left: ${({ $isDark }) => ($isDark ? 'calc(100% - 25px)' : '3px')};

  width: 22px;
  height: 22px;
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  background: ${({ $isDark }) =>
    $isDark
      ? 'linear-gradient(135deg, #00e5a0, #00c4ff)'
      : 'linear-gradient(135deg, #ffffff, #e8f0ff)'};

  box-shadow: ${({ $isDark }) =>
    $isDark
      ? '0 2px 8px rgba(0,229,160,0.5)'
      : '0 2px 6px rgba(0,0,0,0.15)'};

  transition: left 0.35s cubic-bezier(.4,0,.2,1), background 0.3s, box-shadow 0.3s;
`;