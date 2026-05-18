// import React, { useContext } from 'react';
// import styled from 'styled-components';
// import { FaSun, FaMoon } from 'react-icons/fa';
// import { ThemeContext } from '../../context/ThemeContext';

// const ToggleButton = styled.button`
//   background: ${({ theme }) => theme.cardBackground};
//   color: ${({ theme }) => theme.text};
//   border: 2px solid ${({ theme }) => theme.borderColor};
//   border-radius: 50%;
//   width: 40px;
//   height: 40px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   cursor: pointer;
//   padding: 0;
//   margin-left: 15px;
  
//   &:hover {
//     box-shadow: 0 0 5px ${({ theme }) => theme.primary};
//   }
// `;

// const ThemeToggleButton = () => {
//   const { themeMode, toggleTheme } = useContext(ThemeContext);

//   return (
//     <ToggleButton onClick={toggleTheme}>
//       {themeMode === 'light' ? <FaMoon size={20} /> : <FaSun size={20} color='yellow' />}
//     </ToggleButton>
//   );
// };

// export default ThemeToggleButton;



// src/components/Global/ThemeToggleButton.jsx
import React, { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext'; // adjust path as needed
import { FaSun, FaMoon } from 'react-icons/fa';

const ThemeToggleButton = () => {
  const { themeMode, toggleTheme } = useContext(ThemeContext);
  const isDark = themeMode === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      style={{
        position: 'relative',
        width: 52,
        height: 28,
        borderRadius: 999,
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        background: isDark
          ? 'linear-gradient(135deg, #1a3050, #0f2040)'
          : 'linear-gradient(135deg, #e0eaff, #c8d8ff)',
        boxShadow: isDark
          ? 'inset 0 1px 3px rgba(0,0,0,0.4), 0 0 12px rgba(0,229,160,0.2)'
          : 'inset 0 1px 3px rgba(0,0,0,0.1)',
        transition: 'background 0.4s ease, box-shadow 0.4s ease',
        flexShrink: 0,
        outline: 'none',
      }}
    >
      {/* Track icons */}
      <span style={{
        position: 'absolute', left: 5, top: '50%', transform: 'translateY(-50%)',
        opacity: isDark ? 0.8 : 0, transition: 'opacity 0.3s',
        display: 'flex', alignItems: 'center',
      }}>
        <FaMoon size={10} color="#00e5a0" />
      </span>
      <span style={{
        position: 'absolute', right: 5, top: '50%', transform: 'translateY(-50%)',
        opacity: isDark ? 0 : 0.8, transition: 'opacity 0.3s',
        display: 'flex', alignItems: 'center',
      }}>
        <FaSun size={10} color="#f59e0b" />
      </span>

      {/* Knob */}
      <span style={{
        position: 'absolute',
        top: 3, left: isDark ? 'calc(100% - 25px)' : 3,
        width: 22, height: 22, borderRadius: '50%',
        background: isDark
          ? 'linear-gradient(135deg, #00e5a0, #00c4ff)'
          : 'linear-gradient(135deg, #ffffff, #e8f0ff)',
        boxShadow: isDark
          ? '0 2px 8px rgba(0,229,160,0.5)'
          : '0 2px 6px rgba(0,0,0,0.15)',
        transition: 'left 0.35s cubic-bezier(.4,0,.2,1), background 0.4s, box-shadow 0.4s',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {isDark
          ? <FaMoon size={10} color="#0a1628" />
          : <FaSun size={10} color="#f59e0b" />
        }
      </span>
    </button>
  );
};

export default ThemeToggleButton;